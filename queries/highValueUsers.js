const pool = require('../db');


async function getHighValueUsersWithTopProduct(minTotalSpent = 1000, limit = 50) {
  const client = await pool.connect();
  try {
    const query = `
      SELECT u.id AS user_id,
             u.name AS user_name,
             SUM(o.quantity * p.price) AS total_spent,
             top_products.product_id,
             top_products.product_name,
             top_products.total_quantity
      FROM users u
      JOIN orders o ON u.id = o.user_id
      JOIN products p ON o.product_id = p.id
      JOIN (
          SELECT user_id, product_id, product_name, total_quantity
          FROM (
              SELECT o.user_id,
                     o.product_id,
                     p.name AS product_name,
                     SUM(o.quantity) AS total_quantity,
                     ROW_NUMBER() OVER (PARTITION BY o.user_id ORDER BY SUM(o.quantity) DESC) AS rn
              FROM orders o
              JOIN products p ON o.product_id = p.id
              GROUP BY o.user_id, o.product_id, p.name
          ) ranked
          WHERE rn = 1
      ) top_products ON u.id = top_products.user_id
      GROUP BY u.id, u.name, top_products.product_id, top_products.product_name, top_products.total_quantity
      HAVING SUM(o.quantity * p.price) >= $1
      ORDER BY total_spent DESC
      LIMIT $2;
    `;
    
    const result = await client.query(query, [minTotalSpent, limit]);

    // Map to nested product object
    const data = result.rows.map(row => ({
      user_id: row.user_id,
      user_name: row.user_name,
      total_spent: row.total_spent,
      product: {
        id: row.product_id,
        name: row.product_name,
        total_quantity: row.total_quantity
      }
    }));

    return data;

  } catch (err) {
    console.error('Error fetching high-value users with top product:', err);
    return [];
  } finally {
    client.release();
  }
}

module.exports = {
  getHighValueUsersWithTopProduct
};

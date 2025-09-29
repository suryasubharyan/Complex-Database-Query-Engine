const pool = require('../db');

// Function to get all possible recommendations (all users × products) with total count
async function getUserProductRecommendations(limit = 50, offset = 0) {
  const client = await pool.connect();
  try {
    // 1️⃣ Get paginated data
    const dataQuery = `
      SELECT u.id AS user_id, u.name AS user_name,
             p.id AS product_id, p.name AS product_name, p.price
      FROM users u
      CROSS JOIN products p
      WHERE NOT EXISTS (
        SELECT 1 FROM orders o
        WHERE o.user_id = u.id AND o.product_id = p.id
      )
      ORDER BY u.id, p.id
      LIMIT $1 OFFSET $2;
    `;
    const dataResult = await client.query(dataQuery, [limit, offset]);

    // Map rows to nested product object
    const data = dataResult.rows.map(row => ({
      user_id: row.user_id,
      user_name: row.user_name,
      product: {
        id: row.product_id,
        name: row.product_name,
        price: row.price
      }
    }));

    // 2️⃣ Get total count
    const countQuery = `
      SELECT COUNT(*) AS total
      FROM users u
      CROSS JOIN products p
      WHERE NOT EXISTS (
        SELECT 1 FROM orders o
        WHERE o.user_id = u.id AND o.product_id = p.id
      );
    `;
    const countResult = await client.query(countQuery);

    return {
      total: parseInt(countResult.rows[0].total, 10),
      limit,
      offset,
      data
    };
  } finally {
    client.release();
  }
}

// Function to get recommendations for a specific user
async function getUserRecommendationsById(userId, limit = 50, offset = 0) {
  const client = await pool.connect();
  try {
    // 1️⃣ Paginated data for specific user
    const dataQuery = `
      SELECT u.id AS user_id, u.name AS user_name,
             p.id AS product_id, p.name AS product_name, p.price
      FROM users u
      CROSS JOIN products p
      WHERE u.id = $1
        AND NOT EXISTS (
          SELECT 1 FROM orders o
          WHERE o.user_id = u.id AND o.product_id = p.id
        )
      ORDER BY p.id
      LIMIT $2 OFFSET $3;
    `;
    const dataResult = await client.query(dataQuery, [userId, limit, offset]);

    // Map rows to nested product object
    const data = dataResult.rows.map(row => ({
      user_id: row.user_id,
      user_name: row.user_name,
      product: {
        id: row.product_id,
        name: row.product_name,
        price: row.price
      }
    }));

    // 2️⃣ Total products for this user
    const countQuery = `
      SELECT COUNT(*) AS total
      FROM products p
      WHERE NOT EXISTS (
        SELECT 1 FROM orders o
        WHERE o.user_id = $1 AND o.product_id = p.id
      );
    `;
    const countResult = await client.query(countQuery, [userId]);

    return {
      total: parseInt(countResult.rows[0].total, 10),
      limit,
      offset,
      data
    };
  } finally {
    client.release();
  }
}

module.exports = {
  getUserProductRecommendations,
  getUserRecommendationsById
};

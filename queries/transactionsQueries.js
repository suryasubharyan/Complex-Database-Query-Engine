const pool = require('../db');

// place order with transaction

async function placeOrder(userId, productId, quantity) {
  const client = await pool.connect();
  try {
    await client.query('BEGIN');

    // 1. Check stock
    const stockResult = await client.query(
      'SELECT stock FROM products WHERE id = $1 FOR UPDATE',
      [productId]
    );
    
    if (stockResult.rows.length === 0) {
      throw new Error('Product not found');
    }

    const currentStock = stockResult.rows[0].stock;
    if (currentStock < quantity) {
      throw new Error('Insufficient stock');
    }

  // Force an error for rollback test
    //  throw new Error('Simulated error before inserting order');

    // 2. Insert into orders
    await client.query(
       `INSERT INTO orders (user_id, product_id, quantity) VALUES ($1, $2, $3)`,
       [userId, productId, quantity]
    );

    // 3. Update stock 
    await client.query(
      'UPDATE products SET stock = stock - $1 WHERE id = $2',
      [quantity, productId]
    );
    await client.query('COMMIT');
    return { success: true, message: 'Order placed successfully' };
  } catch (err) {
    await client.query('ROLLBACK');
    console.error('Transaction failed:', err.message);
    return { success: false, message: err.message };
  } finally {
    client.release();
    }
}

module.exports = { placeOrder };
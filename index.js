const express = require('express');
const pool = require('./db');
const crossJoinRoutes = require('./routes/crossJoinRoutes');

const highValueUsersRoutes = require('./routes/high-value-users');
const transactionRoutes = require('./routes/transactionRoutes');

const app = express();
app.use(express.json());

app.use('/api', crossJoinRoutes);

app.use('/api', highValueUsersRoutes);
app.use('/api', transactionRoutes);
// Test server
app.get('/', (req, res) => {
    res.send('Assignment 3 DB Engine is running...');
});

// Test DB connection
app.get('/users', async (req, res) => {
    try {
        const result = await pool.query('SELECT * FROM users');
        res.json(result.rows);
    } catch (err) {
        console.error(err);
        res.status(500).send('Server error');
    }
});
// Get all products
app.get('/products', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM products');
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).send('Server Error');
  }
});
// Get all orders
app.get('/orders', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM orders');
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).send('Server Error');
  }
});



const PORT = 3000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
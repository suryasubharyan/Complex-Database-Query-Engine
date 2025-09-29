const { Pool } = require('pg');
require('dotenv').config();
// Create a connection pool
const pool = new Pool({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    port: process.env.DB_PORT,
});
// log when connected
pool.on('connect', () => console.log('Connected to PostgreSQL'));
// Handle errors
pool.on('error', (err) => {
    console.error('Database error:', err);
    process.exit(-1);
});

module.exports = pool;
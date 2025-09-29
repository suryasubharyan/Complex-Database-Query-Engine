# Assignment 3: Complex Database Query Engine

## 📌 Overview
This project is a **Node.js + Express application** that connects to a **PostgreSQL database** to demonstrate advanced SQL operations:
- Cross joins with filtering
- Complex queries using GROUP BY, HAVING, JOINs, and subqueries
- Transactions with rollback
- Query optimization
- Pagination and CSV export

It uses the following schema:

- **Users** (`id`, `name`, `email`)  
- **Products** (`id`, `name`, `price`, `stock`)  
- **Orders** (`id`, `user_id`, `product_id`, `quantity`)  

---

## 🚀 Features Implemented

1. **Database Setup**
   - Created tables: `users`, `products`, `orders`
   - Inserted sample data for testing

2. **Cross Join Operations**
   - Generated Cartesian product of `users × products`
   - Filtered results using `WHERE NOT EXISTS` to exclude already ordered items

3. **Complex Queries**
   - **Users with total order value > $1000** (using `GROUP BY` + `HAVING`)
   - **Top-selling products per user** (JOIN with subqueries + `SUM/MAX`)

4. **Prepared Statements**
   - Used parameterized queries (`$1, $2, $3`) to prevent SQL injection

5. **Transactions**
   - Wrapped multiple operations (`INSERT order`, `UPDATE stock`) with `BEGIN/COMMIT/ROLLBACK`
   - Rollback tested by simulating errors

6. **Optimizations**
   - Added indexes on `users.id`, `products.id`, `orders.user_id`, `orders.product_id`
   - Applied `LIMIT/OFFSET` for large joins
   - Profiled slow queries

7. **Pagination**
   - Implemented pagination with `LIMIT` and `OFFSET` in queries

8. **CSV Export**
   - Used Node.js `fs` to export query results to CSV

---

## 🛠️ Tech Stack
- **Node.js** (Express for APIs, CLI for testing)
- **PostgreSQL** (via `pg` library)
- **SQL** (joins, subqueries, aggregations, transactions)
- **fs** (for CSV export)

---

## ⚙️ Setup Instructions

### 1. Clone Repository
```bash
git clone <your-repo-url>
cd assignment3-db-engine
2. Install Dependencies
bash
Copy code
npm install
3. Configure Database
Edit db.js with your PostgreSQL credentials:

js
Copy code
const { Pool } = require('pg');

const pool = new Pool({
  user: 'postgres',
  host: 'localhost',
  database: 'assignment3',
  password: 'your_password',
  port: 5432,
});

module.exports = pool;
4. Create Tables & Insert Data
Run inside psql:

sql
Copy code
CREATE TABLE users (
  id SERIAL PRIMARY KEY,
  name VARCHAR(100),
  email VARCHAR(100)
);

CREATE TABLE products (
  id SERIAL PRIMARY KEY,
  name VARCHAR(100),
  price NUMERIC(10,2),
  stock INT
);

CREATE TABLE orders (
  id SERIAL PRIMARY KEY,
  user_id INT REFERENCES users(id),
  product_id INT REFERENCES products(id),
  quantity INT
);

-- Insert some sample data into users, products, and orders
5. Start the Server
bash
Copy code
npm start
📡 API Endpoints
Place Order (Transaction)
POST /place-order

json
Copy code
{
  "userId": 1,
  "productId": 2,
  "quantity": 3
}
Rolls back if stock is insufficient

Cross Join Recommendations
GET /api/recommendations/

Cross Join Recommendations per user
GET /api/recommendations/2?limit=5&offset=0

Users with high-Order Value and Top-Selling Products per User > based on user input(ex:- >1000)
GET /api/high-value-users-top-product?minSpent=2000&limit=50


Pagination Example
GET /api/recommendations/?limit=10&offset=1000&l

Export to CSV
GET /api/recommendations/csv/
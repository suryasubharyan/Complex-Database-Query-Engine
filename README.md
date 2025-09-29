# 🗃️ Complex Database Query Engine

A **Node.js + Express** application demonstrating advanced SQL interactions with a **PostgreSQL** backend. This project covers:

- Cross joins with filtering
- Aggregation, grouping, joins, and subqueries
- Transactional integrity (commit, rollback)
- Query optimization strategies
- Pagination and CSV export capabilities

---

## 📚 Database Schema

- **Users** (`id`, `name`, `email`)
- **Products** (`id`, `name`, `price`, `stock`)
- **Orders** (`id`, `user_id`, `product_id`, `quantity`)

---

## 🚀 Features

1. **Database Setup**
   - Table creation: `users`, `products`, `orders`
   - Sample data insertion for demonstration

2. **Cross Join Operations**
   - Cartesian product (`users × products`) to suggest products not yet ordered by a user
   - Filtering with `WHERE NOT EXISTS` to exclude ordered items

3. **Complex Queries**
   - Identify users with total order value exceeding a threshold (uses `GROUP BY`, `HAVING`)
   - Retrieve top-selling products per user (joins, subqueries, aggregation)

4. **Prepared Statements**
   - All queries use parameterized inputs (`$1`, `$2`, etc.) to prevent SQL injection

5. **Transactional Operations**
   - Multi-step operations (`INSERT` order, `UPDATE` stock) wrapped in `BEGIN/COMMIT/ROLLBACK`
   - Automatic rollback on error (e.g., insufficient stock)

6. **Query Optimization**
   - Indexes on key columns for performance (`users.id`, `products.id`, `orders.user_id`, `orders.product_id`)
   - Efficient pagination (`LIMIT`, `OFFSET`)
   - Query profiling for bottleneck identification

7. **Pagination**
   - All relevant endpoints support `limit` and `offset` for scalable data retrieval

8. **CSV Export**
   - Query results can be exported as CSV via Express endpoints (uses Node.js `fs`)

---

## 🛠️ Tech Stack

- **Node.js** (Express for REST API, CLI for scripts)
- **PostgreSQL** (via `pg` library)
- **SQL** (joins, subqueries, transactions)
- **Node.js fs** (for CSV exports)

---

## ⚙️ Setup Guide

### 1. Clone the Repository

```bash
git clone https://github.com/suryasubharyan/Complex-Database-Query-Engine.git

```

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure PostgreSQL Connection

Edit `db.js` or create .env file with your PostgreSQL credentials:

```js
const { Pool } = require('pg');
const pool = new Pool({
  user: 'postgres',
  host: 'localhost',
  database: 'assignment3',
  password: 'your_password',
  port: 5432,
});
module.exports = pool;
```

### 4. Create Database Tables & Seed Data

Connect to PostgreSQL and run:

```sql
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

-- Insert sample data into users, products, orders
```

### 5. Start the Server

```bash
npm start
```

---

## 📡 API Endpoints

### 1. Place Order (Transactional)

- **POST** `/place-order`
- **Body:**  
  ```json
  {
    "userId": 1,
    "productId": 2,
    "quantity": 3
  }
  ```
- Atomically inserts an order and updates stock, rolls back if stock is insufficient.

---

### 2. Get Product Recommendations via Cross Join

- **GET** `/api/recommendations/`
  - Returns products not yet ordered by any user.

- **GET** `/api/recommendations/:userId?limit=5&offset=0`
  - Returns products not yet ordered by a specific user with pagination.

---

### 3. Users with High Order Value & Top Products

- **GET** `/api/high-value-users-top-product?minSpent=2000&limit=50`
  - Returns users whose total order value exceeds `minSpent`
  - Includes their top-selling product

---

### 4. Pagination Example

- **GET** `/api/recommendations/?limit=10&offset=1000`
  - Returns paginated recommendations

---

### 5. Export Recommendations to CSV

- **GET** `/api/recommendations/csv/`
  - Exports current recommendations data as a CSV file

---

## 🧩 Example Usage

- **Place an order:**  
  `POST /place-order` with body as above

- **See cross-join product recommendations for user 2:**  
  `GET /api/recommendations/2?limit=5&offset=0`

- **Get users spending over $2000 and their top product:**  
  `GET /api/high-value-users-top-product?minSpent=2000&limit=50`

- **Export recommendations to CSV:**  
  `GET /api/recommendations/csv/`

---

## 📝 Notes

- All endpoints support pagination via `limit` and `offset`.
- Transactional integrity is enforced for order placement.
- CSV export is available for recommendation queries.

---





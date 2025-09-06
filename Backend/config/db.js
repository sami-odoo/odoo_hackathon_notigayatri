// src/config/db.js
const { Pool } = require("pg");
const dotenv = require("dotenv");

dotenv.config();

// Create a connection pool
const pool = new Pool({
  host: process.env.DB_HOST,      // e.g., your-db-hostname (can be remote)
  port: process.env.DB_PORT,      // usually 5432
  user: process.env.DB_USER,      // username given for DB
  password: process.env.DB_PASSWORD,  // password
  database: process.env.DB_NAME,  // database name
  ssl: process.env.NODE_ENV === "production" ? { rejectUnauthorized: false } : false, // Use SSL in production if needed
});

// Utility function for querying
const query = async (text, params) => {
  const start = Date.now();
  const res = await pool.query(text, params);
  const duration = Date.now() - start;
  console.log("Executed query", { text, duration, rows: res.rowCount });
  return res;
};

module.exports = {
  query,
  pool,
};

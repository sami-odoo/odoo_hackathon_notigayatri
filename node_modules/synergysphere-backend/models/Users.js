// src/models/User.js
const { query } = require("../config/db.js");

class User {
  /**
   * Create a new user
   */
  static async create({ first_name, last_name, email, password }) {
    const result = await query(
      `INSERT INTO users (first_name, last_name, email, password) 
       VALUES ($1, $2, $3, $4) 
       RETURNING id, first_name, last_name, email, created_at`,
      [first_name, last_name, email, password]
    );
    return result.rows[0];
  }

  /**
   * Find user by email
   */
  static async findByEmail(email) {
    const result = await query(
      `SELECT id, first_name, last_name, email, password 
       FROM users WHERE email = $1`,
      [email]
    );
    return result.rows[0] || null;
  }

  /**
   * Find user by ID
   */
  static async findById(id) {
    const result = await query(
      `SELECT id, first_name, last_name, email, created_at 
       FROM users WHERE id = $1`,
      [id]
    );
    return result.rows[0] || null;
  }

  /**
   * Get all users
   */
  static async getAll() {
    const result = await query(
      `SELECT id, first_name, last_name, email, created_at 
       FROM users ORDER BY created_at DESC`
    );
    return result.rows;
  }
}

module.exports = User;

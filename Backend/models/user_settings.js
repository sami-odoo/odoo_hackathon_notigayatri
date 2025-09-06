const pool = require('../config/db');

const UserSettings = {
  // Get settings for a user
  async get(userId) {
    const query = `
      SELECT username, email, notification
      FROM user_settings
      WHERE user_id = $1
    `;
    const { rows } = await pool.query(query, [userId]);
    return rows[0] || null;
  },

  // Update settings for a user
  async update(userId, { username, email, notification }) {
    const query = `
      UPDATE user_settings
      SET 
        username = COALESCE($1, username),
        email = COALESCE($2, email),
        notification = COALESCE($3, notification)
      WHERE user_id = $4
      RETURNING *;
    `;
    const values = [username, email, notification, userId];
    const { rows } = await pool.query(query, values);
    return rows[0];
  },

  // Create default settings for a new user
  async create({ user_id, username, email, notification = true }) {
    const query = `
      INSERT INTO user_settings (user_id, username, email, notification)
      VALUES ($1, $2, $3, $4)
      RETURNING *;
    `;
    const values = [user_id, username, email, notification];
    const { rows } = await pool.query(query, values);
    return rows[0];
  }
};

module.exports = UserSettings;

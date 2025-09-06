const pool = require('../config/db');

const Notification = {
  // Create a new notification
  async create({
    type,
    title,
    message,
    user_id,
    related_task_id = null,
    related_project_id = null,
    related_comment_id = null,
    created_by = null
  }) {
    const query = `
      INSERT INTO notifications
        (type, title, message, user_id, related_task_id, related_project_id, related_comment_id, created_by)
      VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
      RETURNING *;
    `;
    const values = [
      type,
      title,
      message,
      user_id,
      related_task_id,
      related_project_id,
      related_comment_id,
      created_by
    ];

    const { rows } = await pool.query(query, values);
    return rows[0];
  },

  // Get all notifications for a user
  async getByUser(userId) {
    const query = `
      SELECT * 
      FROM notifications
      WHERE user_id = $1
      ORDER BY created_at DESC;
    `;
    const { rows } = await pool.query(query, [userId]);
    return rows;
  },

  // Mark notification as read
  async markAsRead(notificationId) {
    const query = `
      UPDATE notifications
      SET is_read = TRUE
      WHERE id = $1
      RETURNING *;
    `;
    const { rows } = await pool.query(query, [notificationId]);
    return rows[0];
  },

  // Archive a notification
  async archive(notificationId) {
    const query = `
      UPDATE notifications
      SET is_archived = TRUE
      WHERE id = $1
      RETURNING *;
    `;
    const { rows } = await pool.query(query, [notificationId]);
    return rows[0];
  },

  // Delete a notification
  async delete(notificationId) {
    const query = `
      DELETE FROM notifications
      WHERE id = $1
      RETURNING *;
    `;
    const { rows } = await pool.query(query, [notificationId]);
    return rows[0];
  }
};

module.exports = Notification;

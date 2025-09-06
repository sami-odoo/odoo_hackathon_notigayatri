const pool = require('../config/db');

const Chat = {
  // Send a message (optionally as a reply to a parent message)
  async create({ project_id, sender_id, message, attachment = null, parent_message_id = null }) {
    const query = `
      INSERT INTO chats (project_id, sender_id, message, attachment, parent_message_id, created_at)
      VALUES ($1, $2, $3, $4, $5, NOW())
      RETURNING *;
    `;
    const values = [project_id, sender_id, message, attachment, parent_message_id];

    const { rows } = await pool.query(query, values);
    return rows[0];
  },

  // Get all messages in a project (threads included)
  async getByProject(projectId) {
    const query = `
      SELECT c.*, u.first_name, u.last_name 
      FROM chats c
      JOIN users u ON c.sender_id = u.id
      WHERE project_id = $1
      ORDER BY parent_message_id NULLS FIRST, created_at ASC;
    `;
    const { rows } = await pool.query(query, [projectId]);
    return rows;
  },

  // Get messages for a specific user in a project
  async getByUser(projectId, userId) {
    const query = `
      SELECT * 
      FROM chats 
      WHERE project_id = $1 AND sender_id = $2
      ORDER BY created_at ASC;
    `;
    const { rows } = await pool.query(query, [projectId, userId]);
    return rows;
  },

  // Get replies to a specific message (threaded conversation)
  async getReplies(parentMessageId) {
    const query = `
      SELECT c.*, u.first_name, u.last_name 
      FROM chats c
      JOIN users u ON c.sender_id = u.id
      WHERE parent_message_id = $1
      ORDER BY created_at ASC;
    `;
    const { rows } = await pool.query(query, [parentMessageId]);
    return rows;
  },

  // Delete a message (optional: also delete replies)
  async delete(messageId) {
    const query = `DELETE FROM chats WHERE id = $1 RETURNING *;`;
    const { rows } = await pool.query(query, [messageId]);
    return rows[0];
  }
};

module.exports = Chat;

const pool = require('../config/db');

const ActivityLog = {
  // Add a new activity log entry
  async create({
    action_type,
    entity_type,
    entity_id = null,
    description,
    old_values = null,
    new_values = null,
    user_id,
    project_id = null,
    task_id = null
  }) {
    const query = `
      INSERT INTO activity_log
        (action_type, entity_type, entity_id, description, old_values, new_values, user_id, project_id, task_id)
      VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
      RETURNING *;
    `;
    const values = [
      action_type,
      entity_type,
      entity_id,
      description,
      old_values,
      new_values,
      user_id,
      project_id,
      task_id
    ];

    const { rows } = await pool.query(query, values);
    return rows[0];
  },

  // Get all logs for a user
  async getByUser(userId, limit = 50) {
    const query = `
      SELECT * 
      FROM activity_log
      WHERE user_id = $1
      ORDER BY created_at DESC
      LIMIT $2;
    `;
    const { rows } = await pool.query(query, [userId, limit]);
    return rows;
  },

  // Get all logs for a project
  async getByProject(projectId, limit = 50) {
    const query = `
      SELECT * 
      FROM activity_log
      WHERE project_id = $1
      ORDER BY created_at DESC
      LIMIT $2;
    `;
    const { rows } = await pool.query(query, [projectId, limit]);
    return rows;
  },

  // Get all logs for a task
  async getByTask(taskId, limit = 50) {
    const query = `
      SELECT * 
      FROM activity_log
      WHERE task_id = $1
      ORDER BY created_at DESC
      LIMIT $2;
    `;
    const { rows } = await pool.query(query, [taskId, limit]);
    return rows;
  }
};

module.exports = ActivityLog;

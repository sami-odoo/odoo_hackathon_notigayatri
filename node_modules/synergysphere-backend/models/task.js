const pool = require('../config/db');

const Task = {
  // Create a new task
  async create({ name, assignee, project, tags, deadline, image, description, status }) {
    const query = `
      INSERT INTO tasks (name, assignee, project, tags, deadline, image, description, status)
      VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
      RETURNING *;
    `;
    const values = [name, assignee, project, tags, deadline, image, description, status];

    const { rows } = await pool.query(query, values);
    return rows[0];
  },

  // Get task by ID
  async getById(taskId) {
    const query = `SELECT * FROM tasks WHERE id = $1;`;
    const { rows } = await pool.query(query, [taskId]);
    return rows[0];
  },

  // Get all tasks for a project, sorted by deadline
  async getByProject(projectId) {
    const query = `SELECT * FROM tasks WHERE project = $1 ORDER BY deadline ASC;`;
    const { rows } = await pool.query(query, [projectId]);
    return rows;
  },

  // Update a task
  async update(taskId, { name, assignee, tags, deadline, image, description, status }) {
    const query = `
      UPDATE tasks
      SET 
        name = COALESCE($1, name),
        assignee = COALESCE($2, assignee),
        tags = COALESCE($3, tags),
        deadline = COALESCE($4, deadline),
        image = COALESCE($5, image),
        description = COALESCE($6, description),
        status = COALESCE($7, status)
      WHERE id = $8
      RETURNING *;
    `;
    const values = [name, assignee, tags, deadline, image, description, status, taskId];

    const { rows } = await pool.query(query, values);
    return rows[0];
  },

  // Delete a task
  async delete(taskId) {
    const query = `DELETE FROM tasks WHERE id = $1 RETURNING *;`;
    const { rows } = await pool.query(query, [taskId]);
    return rows[0];
  }
};

module.exports = Task;

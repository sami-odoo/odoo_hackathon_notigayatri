const pool = require('../config/db');

const ProjectTag = {
  // Get all tags
  async getAll() {
    const { rows } = await pool.query('SELECT * FROM project_tags ORDER BY name ASC;');
    return rows;
  },

  // Get tag by ID
  async getById(id) {
    const { rows } = await pool.query('SELECT * FROM project_tags WHERE id = $1;', [id]);
    return rows[0];
  },

  // Create a new tag
  async create({ name, color }) {
    const { rows } = await pool.query(
      'INSERT INTO project_tags (name, color) VALUES ($1, $2) RETURNING *;',
      [name, color]
    );
    return rows[0];
  },

  // Delete a tag
  async delete(id) {
    const { rows } = await pool.query('DELETE FROM project_tags WHERE id = $1 RETURNING *;', [id]);
    return rows[0];
  }
};

module.exports = ProjectTag;

const pool = require('../config/db');

/**
 * Get user details by ID
 * Useful for showing assignee info or member details
 */
exports.getUserById = async (req, res) => {
  const { id } = req.params;
  try {
    const { rows } = await pool.query(
      'SELECT id, first_name, last_name, email FROM users WHERE id = $1',
      [id]
    );
    if (!rows[0]) return res.status(404).json({ message: 'User not found' });
    res.json(rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

/**
 * Search users by name or email
 * Useful for adding members to a project or assigning a task
 */
exports.searchUsers = async (req, res) => {
  const { query } = req.query; // ?query=some_name_or_email
  try {
    const { rows } = await pool.query(
      `SELECT id, first_name, last_name, email
       FROM users
       WHERE first_name ILIKE $1 OR last_name ILIKE $1 OR email ILIKE $1
       LIMIT 20`,
      [`%${query}%`]
    );
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

/**
 * Optional: Get all project members
 * Can be used to populate assignee dropdown in a task
 */
exports.getProjectMembers = async (req, res) => {
  const { projectId } = req.params;
  try {
    const { rows } = await pool.query(
      `SELECT u.id, u.first_name, u.last_name, u.email, pm.role
       FROM users u
       JOIN project_members pm ON u.id = pm.user_id
       WHERE pm.project_id = $1`,
      [projectId]
    );
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// src/models/Project.js
import { query } from "../config/db.js";

export default class Project {
  /**
   * Create a new project
   * @param {Object} projectData
   * @param {string} projectData.name
   * @param {string} projectData.tags
   * @param {number} projectData.manager_id - user who manages the project
   * @param {string} projectData.deadline - project deadline (YYYY-MM-DD)
   * @param {string} projectData.priority - one of ['low', 'medium', 'high']
   * @param {string} projectData.image - image URL or path
   * @param {string} projectData.description
   * @returns {Object} created project row
   */
  static async create({ name, tags, manager_id, deadline, priority, image, description }) {
    const result = await query(
      `INSERT INTO projects 
        (name, tags, manager_id, deadline, priority, image, description) 
       VALUES ($1, $2, $3, $4, $5, $6, $7) 
       RETURNING id, name, tags, manager_id, deadline, priority, image, description, created_at`,
      [name, tags, manager_id, deadline, priority, image, description]
    );
    return result.rows[0];
  }

  /**
   * Get all projects a user is part of
   * @param {number} userId
   * @returns {Array} list of projects
   */
  static async getByUser(userId) {
    const result = await query(
      `SELECT p.id, p.name, p.tags, p.manager_id, p.deadline, p.priority, p.image, p.description, p.created_at
       FROM projects p
       JOIN project_members pm ON p.id = pm.project_id
       WHERE pm.user_id = $1
       ORDER BY p.created_at DESC`,
      [userId]
    );
    return result.rows;
  }

  /**
   * Get project by ID
   * @param {number} id
   * @returns {Object|null} project row
   */
  static async findById(id) {
    const result = await query(
      `SELECT id, name, tags, manager_id, deadline, priority, image, description, created_at
       FROM projects WHERE id = $1`,
      [id]
    );
    return result.rows[0] || null;
  }

  /**
   * Add a user to project members
   * @param {number} projectId
   * @param {number} userId
   * @param {string} role - role in the project
   * @returns {Object} added member row
   */
  static async addMember(projectId, userId, role) {
    const result = await query(
      `INSERT INTO project_members (project_id, user_id, role) 
       VALUES ($1, $2, $3) 
       RETURNING project_id, user_id, role, joined_at`,
      [projectId, userId, role]
    );
    return result.rows[0];
  }

  /**
   * Get all members of a project
   * @param {number} projectId
   * @returns {Array} list of members
   */
  static async getMembers(projectId) {
    const result = await query(
      `SELECT u.id, u.first_name, u.last_name, u.email, pm.role, pm.joined_at
       FROM users u
       JOIN project_members pm ON u.id = pm.user_id
       WHERE pm.project_id = $1`,
      [projectId]
    );
    return result.rows;
  }
}

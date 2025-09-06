const express = require('express');
const router = express.Router();
const projectController = require('../controllers/projectController.js');

// Create a new project
router.post('/', projectController.createProject);

// Get all projects for a specific user
router.get('/user/:userId', projectController.getProjectsByUser);

// Get project details by ID
router.get('/:id', projectController.getProjectById);

// Update a project
router.put('/:id', projectController.updateProject);

// Delete a project
router.delete('/:id', projectController.deleteProject);

// Add a member to a project
router.post('/:id/members', projectController.addProjectMember);

// Remove a member from a project
router.delete('/:id/members/:userId', projectController.removeProjectMember);

// Get all members of a project
router.get('/:id/members', projectController.getProjectMembers);

module.exports = router;

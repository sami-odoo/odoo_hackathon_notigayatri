const express = require('express');
const router = express.Router();
const projectController = require('../controllers/projectController.js');

// Create a new project
router.post('/project', projectController.createProject);

// Get all projects for a specific user
router.get('/project/user/:userId', projectController.getProjectsByUser);

// Get project details by ID
router.get('/project/:id', projectController.getProjectById);

// Update a project
router.put('/project/:id', projectController.updateProject);

// Delete a project
router.delete('/project/:id', projectController.deleteProject);

// Add a member to a project
router.post('/project/:id/members', projectController.addProjectMember);

// Remove a member from a project
router.delete('/project/:id/members/:userId', projectController.removeProjectMember);

// Get all members of a project
router.get('/project/:id/members', projectController.getProjectMembers);

module.exports = router;

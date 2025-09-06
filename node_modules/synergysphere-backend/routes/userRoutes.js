const express = require('express');
const router = express.Router();
const userController = require('../controllers/usercontroller.js');

// Get user by ID (for showing assignee or member info)
router.get('/:id', userController.getUserById);

// Search users by name or email (for adding members or assigning tasks)
router.get('/search', userController.searchUsers);

// Get all members of a specific project (for assignee dropdowns)
router.get('/project/:projectId/members', userController.getProjectMembers);

module.exports = router;

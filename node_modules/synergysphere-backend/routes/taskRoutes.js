const express = require('express');
const router = express.Router();
const taskController = require('../controllers/taskController.js');

// Create a new task
router.post('/', taskController.createTask);

// Get all tasks for a specific project
router.get('/project/:projectId', taskController.getTasksByProject);

// Get task details by ID
router.get('/:id', taskController.getTaskById);

// Update a task (including status, assignee, description, etc.)
router.put('/:id', taskController.updateTask);

// Delete a task
router.delete('/:id', taskController.deleteTask);

module.exports = router;

const express = require('express');
const router = express.Router();
const projectTagController = require('../controllers/projectTagController.js');

// Get all tags
router.get('/', projectTagController.getAllTags);

// Get tag by ID
router.get('/:id', projectTagController.getTagById);

// Create a new tag
router.post('/', projectTagController.createTag);

// Delete a tag
router.delete('/:id', projectTagController.deleteTag);

module.exports = router;

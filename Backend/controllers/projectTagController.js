const ProjectTag = require('../models/projectTag.js');

// Get all tags
exports.getAllTags = async (req, res) => {
  try {
    const tags = await ProjectTag.getAll();
    res.json(tags);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch tags' });
  }
};

// Get tag by ID
exports.getTagById = async (req, res) => {
  const { id } = req.params;
  try {
    const tag = await ProjectTag.getById(id);
    if (!tag) return res.status(404).json({ error: 'Tag not found' });
    res.json(tag);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch tag' });
  }
};

// Create a new tag
exports.createTag = async (req, res) => {
  const { name, color } = req.body;
  if (!name) return res.status(400).json({ error: 'Tag name is required' });

  try {
    const tag = await ProjectTag.create({ name, color });
    res.status(201).json(tag);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to create tag' });
  }
};

// Delete a tag
exports.deleteTag = async (req, res) => {
  const { id } = req.params;
  try {
    const tag = await ProjectTag.delete(id);
    if (!tag) return res.status(404).json({ error: 'Tag not found' });
    res.json({ message: 'Tag deleted successfully', tag });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to delete tag' });
  }
};

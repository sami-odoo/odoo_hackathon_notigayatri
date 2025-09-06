const Task = require('../models/task.js');
const ActivityLog = require('../models/activityLog.js');

// Create a new task
exports.createTask = async (req, res) => {
  const { title, description, status, assignee_id, project_id, due_date, priority } = req.body;
  try {
    const task = await Task.create({ title, description, status, assignee_id, project_id, due_date, priority });

    // Log activity
    await ActivityLog.create({
      action_type: 'task_create',
      entity_type: 'task',
      entity_id: task.id,
      description: `Task ${task.title} created`,
      user_id: assignee_id,
      project_id: project_id
    });

    res.status(201).json(task);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Get all tasks for a specific project
exports.getTasksByProject = async (req, res) => {
  const { projectId } = req.params;
  try {
    const tasks = await Task.getByProject(projectId);
    res.json(tasks);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Get task details by ID
exports.getTaskById = async (req, res) => {
  const { id } = req.params;
  try {
    const task = await Task.findById(id);
    res.json(task);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Update a task
exports.updateTask = async (req, res) => {
  const { id } = req.params;
  const { title, description, status, assignee_id, due_date, priority } = req.body;
  try {
    const updatedTask = await Task.update(id, { title, description, status, assignee_id, due_date, priority });
    if (!updatedTask) {
      return res.status(404).json({ error: "Task not found" });
    }
    res.json(updatedTask);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Delete a task
exports.deleteTask = async (req, res) => {
  const { id } = req.params;
  try {
    const deleted = await Task.delete(id);
    if (!deleted) {
      return res.status(404).json({ error: "Task not found" });
    }
    res.json({ message: "Task deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message});
  }
};
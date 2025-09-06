const Project = require('../models/Projects.js');
const Task = require('../models/task.js');
const ActivityLog = require('../models/activityLog.js');

exports.createProject = async (req, res) => {
  const { name, tags, manager_id, deadline, image, description } = req.body;
  try {
    const project = await Project.create({ name, tags, manager_id, deadline, image, description });

    // Log activity
    await ActivityLog.create({
      action_type: 'project_create',
      entity_type: 'project',
      entity_id: project.id,
      description: `Project ${project.name} created`,
      user_id: manager_id,
      project_id: project.id
    });

    res.json(project);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getProjectById = async (req, res) => {
  const { id } = req.params;
  try {
    const project = await Project.findById(id);
    const members = await Project.getMembers(id);
    res.json({ ...project, members });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getProjectsByUser = async (req, res) => {
  const { userId } = req.params;
  try {
    const projects = await Project.getByUser(userId);
    res.json(projects);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};


exports.updateProject = async (req, res) => {
  const { id } = req.params;
  const { name, tags, manager_id, deadline, image, description, priority } = req.body;
  try {
    // Update the project in the database
    const result = await Project.update(id, { name, tags, manager_id, deadline, image, description, priority });
    if (!result) {
      return res.status(404).json({ error: "Project not found" });
    }
    res.json(result);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};



exports.deleteProject = async (req, res) => {
  const { id } = req.params;
  try {
    const result = await Project.delete(id);
    if (!result) {
      return res.status(404).json({ error: "Project not found" });
    }
    res.json({ message: "Project deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.addProjectMember = async (req, res) => {
  const { id } = req.params;
  const { userId } = req.body;
  try {
    await Project.addMember(id, userId);
    res.status(200).json({ message: "Member added successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.removeProjectMember = async (req, res) => {
  const { id } = req.params;
  const { userId } = req.body;
  try {
    await Project.removeMember(id, userId);
    res.status(200).json({ message: "Member removed successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getProjectMembers = async (req, res) => {
  const { id } = req.params;
  try {
    const members = await Project.getMembers(id);
    res.json(members);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
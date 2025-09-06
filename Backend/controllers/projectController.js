const Project = require('../models/Projects.js');
const Task = require('../models/task.js');
const ActivityLog = require('../models/activityLogModel.js');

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

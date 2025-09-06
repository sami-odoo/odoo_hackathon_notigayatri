const ActivityLog = require('../models/activityLogModel.js');

exports.getLogsByUser = async (req, res) => {
  const { userId } = req.params;
  try {
    const logs = await ActivityLog.getByUser(userId);
    res.json(logs);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getLogsByProject = async (req, res) => {
  const { projectId } = req.params;
  try {
    const logs = await ActivityLog.getByProject(projectId);
    res.json(logs);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getLogsByTask = async (req, res) => {
  const { taskId } = req.params;
  try {
    const logs = await ActivityLog.getByTask(taskId);
    res.json(logs);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

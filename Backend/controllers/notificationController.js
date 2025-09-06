const Notification = require('../models/notifications.js');

exports.getNotifications = async (req, res) => {
  const { userId } = req.params;
  try {
    const notifications = await Notification.getByUser(userId);
    res.json(notifications);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.markAsRead = async (req, res) => {
  const { id } = req.params;
  try {
    const notification = await Notification.markAsRead(id);
    res.json(notification);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.archiveNotification = async (req, res) => {
  const { id } = req.params;
  try {
    const notification = await Notification.archive(id);
    res.json(notification);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.markAsArchived = (req, res) => {
  res.json({ message: "Notification marked as archived (placeholder)" });
};
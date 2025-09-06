const express = require('express');
const router = express.Router();
const notificationController = require('../controllers/notificationController.js');

// Get all notifications for a user
router.get('/', (req, res) => {
  res.json({ message: "Notifications route working!" });
});
// Mark a notification as read
router.put('/:id/read', notificationController.markAsRead);

// Mark a notification as archived
router.put('/:id/archive', notificationController.markAsArchived);

module.exports = router;

const express = require('express');
const router = express.Router();
const chatController = require('../controllers/chatController.js');
const multer = require('multer');
const path = require('path');

// Configure Multer for file uploads
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, 'uploads/'); // folder to store uploaded files
  },
  filename: function (req, file, cb) {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, uniqueSuffix + path.extname(file.originalname));
  }
});
const upload = multer({ storage });

// Send a message (optional attachment, optional parent message ID)
router.post('/', upload.single('attachment'), chatController.sendMessage);

// Get all messages in a project
router.get('/project/:projectId', chatController.getMessagesByProject);

// Get replies to a specific message
router.get('/replies/:parentMessageId', chatController.getReplies);

// Delete a message
router.delete('/:messageId', chatController.deleteMessage);

module.exports = router;

const Chat = require('../models/ChatModel.js');
const ActivityLog = require('../models/activityLogModel.js');
const path = require('path');
const fs = require('fs');

/**
 * Send a message
 * Can include an optional attachment and/or be a reply to another message
 */
exports.sendMessage = async (req, res) => {
  const { project_id, sender_id, message, parent_message_id } = req.body;
  let attachment = null;

  // Handle file upload if exists
  if (req.file) {
    // req.file should come from multer middleware
    attachment = `/uploads/${req.file.filename}`; // URL to serve file
  }

  try {
    const chatMessage = await Chat.create({ project_id, sender_id, message, attachment, parent_message_id });

    // Log activity
    await ActivityLog.create({
      action_type: 'comment_create',
      entity_type: parent_message_id ? 'comment' : 'project',
      entity_id: parent_message_id || project_id,
      description: `Message sent by user ${sender_id}`,
      user_id: sender_id,
      project_id: project_id,
      task_id: null
    });

    res.json(chatMessage);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

/**
 * Get all messages in a project
 * Includes top-level messages and attachments
 */
exports.getMessagesByProject = async (req, res) => {
  const { projectId } = req.params;

  try {
    const messages = await Chat.getByProject(projectId);
    res.json(messages);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

/**
 * Get replies for a specific message (threaded conversation)
 */
exports.getReplies = async (req, res) => {
  const { parentMessageId } = req.params;

  try {
    const replies = await Chat.getReplies(parentMessageId);
    res.json(replies);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

/**
 * Optional: mark a message as deleted
 */
exports.deleteMessage = async (req, res) => {
  const { messageId } = req.params;

  try {
    const message = await Chat.delete(messageId);
    res.json(message);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const UserSettings = require('../models/user_settings.js');

exports.getUserSettings = async (req, res) => {
  const { userId } = req.params;
  try {
    const settings = await UserSettings.get(userId);
    res.json(settings);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.updateUserSettings = async (req, res) => {
  const { userId } = req.params;
  try {
    const settings = await UserSettings.update(userId, req.body);
    res.json(settings);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

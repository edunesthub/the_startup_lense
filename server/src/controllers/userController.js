const userService = require('../services/UserService');

exports.getFeaturedBuilders = async (req, res) => {
  try {
    const builders = await userService.getFeaturedBuilders();
    res.json({ success: true, count: builders.length, data: builders });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};

exports.getAllBuilders = async (req, res) => {
  try {
    const builders = await userService.getAllBuilders(req.query);
    res.json({ success: true, count: builders.length, data: builders });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};

exports.getBuilderByUsername = async (req, res) => {
  try {
    const builder = await userService.getBuilderByUsername(req.params.username);
    if (!builder) {
      return res.status(404).json({ success: false, error: 'Builder not found' });
    }
    res.json({ success: true, data: builder });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};

exports.getBuilderTimeline = async (req, res) => {
  try {
    const timeline = await userService.getBuilderTimeline(req.params.builderId);
    res.json({ success: true, count: timeline.length, data: timeline });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};

exports.getUnderratedBuilders = async (req, res) => {
  try {
    const builders = await userService.getUnderratedBuilders();
    res.json({ success: true, count: builders.length, data: builders });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};

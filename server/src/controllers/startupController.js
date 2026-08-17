const startupService = require('../services/StartupService');

exports.getFeaturedStartups = async (req, res) => {
  try {
    const startups = await startupService.getFeaturedStartups();
    res.json({ success: true, count: startups.length, data: startups });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};

exports.getAllStartups = async (req, res) => {
  try {
    const startups = await startupService.getAllStartups(req.query);
    res.json({ success: true, count: startups.length, data: startups });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};

exports.getStartupBySlug = async (req, res) => {
  try {
    const startup = await startupService.getStartupBySlug(req.params.slug);
    if (!startup) {
      return res.status(404).json({ success: false, error: 'Startup not found' });
    }
    res.json({ success: true, data: startup });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};

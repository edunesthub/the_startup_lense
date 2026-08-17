const feedService = require('../services/FeedService');

exports.getFeaturedStories = async (req, res) => {
  try {
    const stories = await feedService.getFeaturedStories();
    res.json({ success: true, count: stories.length, data: stories });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};

exports.getFounderDrops = async (req, res) => {
  try {
    const drops = await feedService.getFounderDrops();
    res.json({ success: true, count: drops.length, data: drops });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};

exports.getUnifiedDiscoveryFeed = async (req, res) => {
  try {
    const feed = await feedService.getUnifiedDiscoveryFeed();
    res.json({ success: true, data: feed });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};

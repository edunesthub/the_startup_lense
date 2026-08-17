const Story = require('../models/Story');
const FounderDrop = require('../models/FounderDrop');
const TimelineEntry = require('../models/TimelineEntry');
const Startup = require('../models/Startup');

/**
 * FeedService - Aggregates stories, founder drops, and discovery feed streams
 */
class FeedService {
  async getFeaturedStories() {
    return await Story.find({ featured: true }).sort({ publishedAt: -1 });
  }

  async getAllStories(category) {
    const query = {};
    if (category && category !== 'All') {
      query.category = category;
    }
    return await Story.find(query).sort({ publishedAt: -1 });
  }

  async getStoryBySlug(slug) {
    return await Story.findOne({ slug });
  }

  async getFounderDrops() {
    return await FounderDrop.find().sort({ createdAt: -1 }).limit(30);
  }

  async createFounderDrop(dropData) {
    const drop = new FounderDrop(dropData);
    return await drop.save();
  }

  async getUnifiedDiscoveryFeed() {
    const [stories, drops, timelineEntries, startups] = await Promise.all([
      Story.find().sort({ publishedAt: -1 }).limit(10),
      FounderDrop.find().sort({ createdAt: -1 }).limit(10),
      TimelineEntry.find().sort({ createdAt: -1 }).limit(10),
      Startup.find().sort({ upvotesCount: -1 }).limit(10)
    ]);

    return {
      stories,
      founderDrops: drops,
      timelineEntries,
      startups
    };
  }
}

module.exports = new FeedService();

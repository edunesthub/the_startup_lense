const User = require('../models/User');
const TimelineEntry = require('../models/TimelineEntry');
const FounderDrop = require('../models/FounderDrop');

/**
 * UserService - Handles builder profile management, journey timeline, and endorsements
 */
class UserService {
  async getFeaturedBuilders() {
    return await User.find({ featured: true }).select('-passwordHash').sort({ lensScore: -1 });
  }

  async getAllBuilders(filters = {}) {
    const query = {};

    if (filters.country && filters.country !== 'All') {
      query['location.country'] = { $regex: new RegExp(filters.country, 'i') };
    }
    if (filters.stage && filters.stage !== 'All') {
      query.stage = filters.stage;
    }
    if (filters.search) {
      query.$text = { $search: filters.search };
    }

    return await User.find(query).select('-passwordHash').sort({ lensScore: -1 }).limit(50);
  }

  async getBuilderByUsername(username) {
    return await User.findOne({ username: username.toLowerCase() }).select('-passwordHash');
  }

  async getBuilderTimeline(builderId) {
    return await TimelineEntry.find({ builderId }).sort({ date: -1 });
  }

  async addTimelineEntry(builderId, entryData) {
    const entry = new TimelineEntry({ ...entryData, builderId });
    return await entry.save();
  }

  async getBuilderFounderDrops(builderId) {
    return await FounderDrop.find({ builderId }).sort({ createdAt: -1 });
  }

  async getUnderratedBuilders() {
    // Ranks by Lens Score and activity consistency
    return await User.find().select('-passwordHash').sort({ lensScore: -1, followersCount: 1 }).limit(10);
  }

  async endorseBuilder(builderId) {
    return await User.findByIdAndUpdate(builderId, { $inc: { endorsementsCount: 1 } }, { new: true }).select('-passwordHash');
  }
}

module.exports = new UserService();

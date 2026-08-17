const Startup = require('../models/Startup');

/**
 * StartupService - Handles startup registration, stage tracking, upvoting, and changelogs
 */
class StartupService {
  async getFeaturedStartups() {
    return await Startup.find({ featured: true }).sort({ upvotesCount: -1 });
  }

  async getAllStartups(filters = {}) {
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

    return await Startup.find(query).sort({ upvotesCount: -1 }).limit(50);
  }

  async getStartupBySlug(slug) {
    return await Startup.findOne({ slug: slug.toLowerCase() }).populate('founderIds', 'name avatar username headline');
  }

  async createStartup(startupData) {
    const startup = new Startup(startupData);
    return await startup.save();
  }

  async addStartupUpdate(startupId, updateData) {
    return await Startup.findByIdAndUpdate(
      startupId,
      { $push: { updates: { $each: [updateData], $position: 0 } } },
      { new: true }
    );
  }

  async upvoteStartup(startupId) {
    return await Startup.findByIdAndUpdate(startupId, { $inc: { upvotesCount: 1 } }, { new: true });
  }
}

module.exports = new StartupService();

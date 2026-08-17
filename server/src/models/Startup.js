const mongoose = require('mongoose');

const startupUpdateSchema = new mongoose.Schema({
  authorId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  authorName: { type: String, required: true },
  authorAvatar: { type: String },
  date: { type: String, required: true },
  title: { type: String, required: true },
  content: { type: String, required: true },
  category: { type: String, enum: ['MVP Launch', 'First Customer', 'New Feature', 'Funding', 'Partnership', 'Milestone'] },
  metrics: [{ label: String, value: String }],
  reactionsCount: { type: Number, default: 0 }
}, { timestamps: true });

const startupSchema = new mongoose.Schema(
  {
    slug: { type: String, required: true, unique: true, index: true, lowercase: true },
    name: { type: String, required: true },
    logo: { type: String },
    tagline: { type: String, required: true },
    description: { type: String, required: true },
    problem: { type: String, required: true },
    solution: { type: String, required: true },
    stage: { type: String, enum: ['Idea', 'MVP', 'Launched'], required: true, index: true },
    location: {
      city: { type: String, required: true },
      country: { type: String, required: true, index: true },
      countryCode: { type: String, required: true }
    },
    industry: [{ type: String }],
    techStack: [{ type: String }],
    website: { type: String },
    lensScore: { type: Number, default: 88, index: true },
    followersCount: { type: Number, default: 0 },
    upvotesCount: { type: Number, default: 0 },
    founderIds: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
    launchDate: { type: String },
    featured: { type: Boolean, default: false },
    updates: [startupUpdateSchema]
  },
  { timestamps: true }
);

startupSchema.index({ name: 'text', tagline: 'text', description: 'text', industry: 'text' });

module.exports = mongoose.model('Startup', startupSchema);

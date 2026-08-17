const mongoose = require('mongoose');

const userSchema = new mongoose.Schema(
  {
    username: { type: String, required: true, unique: true, index: true, lowercase: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    passwordHash: { type: String },
    name: { type: String, required: true },
    avatar: { type: String },
    headline: { type: String },
    bio: { type: String },
    location: {
      city: { type: String, required: true },
      country: { type: String, required: true },
      countryCode: { type: String, required: true }
    },
    skills: [{ type: String }],
    currentStartupId: { type: mongoose.Schema.Types.ObjectId, ref: 'Startup' },
    currentStartupName: { type: String },
    currentStartupRole: { type: String },
    stage: { type: String, enum: ['Idea', 'MVP', 'Launched'], default: 'MVP' },
    lensScore: { type: Number, default: 85, index: true },
    followersCount: { type: Number, default: 0 },
    followingCount: { type: Number, default: 0 },
    endorsementsCount: { type: Number, default: 0 },
    isVerified: { type: Boolean, default: false },
    socials: {
      twitter: String,
      linkedin: String,
      github: String,
      website: String
    },
    buildInPublicActive: { type: Boolean, default: true },
    featured: { type: Boolean, default: false }
  },
  { timestamps: true }
);

userSchema.index({ name: 'text', headline: 'text', bio: 'text', skills: 'text' });
userSchema.index({ 'location.country': 1, stage: 1, lensScore: -1 });

module.exports = mongoose.model('User', userSchema);

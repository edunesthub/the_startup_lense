const mongoose = require('mongoose');

const storySchema = new mongoose.Schema(
  {
    slug: { type: String, required: true, unique: true, index: true },
    title: { type: String, required: true },
    subtitle: { type: String, required: true },
    coverImage: { type: String, required: true },
    authorId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    authorName: { type: String, required: true },
    authorAvatar: { type: String },
    authorRole: { type: String, required: true },
    publishedAt: { type: String, required: true },
    readTime: { type: String, required: true },
    category: { type: String, enum: ['Founder Story', 'Ecosystem Deep Dive', 'Podcast', 'Case Study'], required: true },
    content: { type: String, required: true },
    tldr: [{ type: String }],
    tags: [{ type: String }],
    reactionsCount: { type: Number, default: 0 },
    commentsCount: { type: Number, default: 0 },
    featured: { type: Boolean, default: false }
  },
  { timestamps: true }
);

storySchema.index({ title: 'text', subtitle: 'text', tags: 'text' });

module.exports = mongoose.model('Story', storySchema);

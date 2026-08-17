const mongoose = require('mongoose');

const timelineEntrySchema = new mongoose.Schema(
  {
    builderId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    startupId: { type: mongoose.Schema.Types.ObjectId, ref: 'Startup' },
    date: { type: String, required: true },
    timestamp: { type: String, required: true },
    title: { type: String, required: true },
    description: { type: String, required: true },
    category: {
      type: String,
      enum: ['Idea', 'Prototype', 'MVP', 'User Growth', 'Funding', 'Product Update', 'Milestone'],
      required: true
    },
    mediaUrl: { type: String },
    mediaType: { type: String, enum: ['image', 'video'] },
    metrics: [{ label: String, value: String }],
    reactionsCount: { type: Number, default: 0 },
    commentsCount: { type: Number, default: 0 }
  },
  { timestamps: true }
);

timelineEntrySchema.index({ builderId: 1, date: -1 });

module.exports = mongoose.model('TimelineEntry', timelineEntrySchema);

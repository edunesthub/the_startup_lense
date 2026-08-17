const mongoose = require('mongoose');

const founderDropSchema = new mongoose.Schema(
  {
    builderId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    builderName: { type: String, required: true },
    builderUsername: { type: String, required: true },
    builderAvatar: { type: String },
    builderRole: { type: String, required: true },
    startupName: { type: String },
    content: { type: String, required: true },
    category: { type: String, enum: ['Lesson', 'Progress', 'Challenge', 'Insight'], required: true },
    date: { type: String, required: true },
    mediaUrl: { type: String },
    reactionsCount: { type: Number, default: 0 },
    commentsCount: { type: Number, default: 0 }
  },
  { timestamps: true }
);

module.exports = mongoose.model('FounderDrop', founderDropSchema);

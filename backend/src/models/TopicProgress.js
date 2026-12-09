const mongoose = require('mongoose');

const topicProgressSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    subjectId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Subject',
      required: true,
      index: true,
    },
    topicId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Topic',
      required: true,
      index: true,
    },
    subtopicId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Subtopic',
      required: true,
      index: true,
    },
    status: {
      type: String,
      enum: ['not_started', 'in_progress', 'completed'],
      default: 'in_progress',
    },
    notesRead: {
      type: Boolean,
      default: false,
    },
    questionsAttempted: {
      type: Number,
      default: 0,
    },
    questionsSolved: {
      type: Number,
      default: 0,
    },
    lastAccessedAt: {
      type: Date,
      default: Date.now,
    },
  },
  {
    timestamps: true,
    collection: 'TopicProgress',
  }
);

topicProgressSchema.index({ userId: 1, subtopicId: 1 }, { unique: true });
topicProgressSchema.index({ userId: 1, lastAccessedAt: -1 });

module.exports = mongoose.model('TopicProgress', topicProgressSchema);

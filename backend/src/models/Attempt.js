const mongoose = require('mongoose');

const attemptSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    questionId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Question',
      required: true,
      index: true,
    },
    subtopicId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Subtopic',
      required: true,
      index: true,
    },
    selectedAnswer: {
      type: mongoose.Schema.Types.Mixed,
      required: true,
    },
    isCorrect: {
      type: Boolean,
      required: true,
    },
    attemptCount: {
      type: Number,
      default: 1,
    },
    timeTakenSeconds: {
      type: Number,
      default: 0,
    },
    needsRevision: {
      type: Boolean,
      default: false,
    },
    attemptedAt: {
      type: Date,
      default: Date.now,
    },
  },
  {
    timestamps: true,
    collection: 'Attempts',
  }
);

attemptSchema.index({ userId: 1, questionId: 1 });
attemptSchema.index({ userId: 1, attemptedAt: -1 });

module.exports = mongoose.model('Attempt', attemptSchema);

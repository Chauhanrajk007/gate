const mongoose = require('mongoose');

const subtopicSchema = new mongoose.Schema(
  {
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
    name: {
      type: String,
      required: true,
      trim: true,
    },
    slug: {
      type: String,
      required: true,
    },
    summary: {
      type: String,
      default: '',
    },
    order: {
      type: Number,
      required: true,
    },
  },
  {
    timestamps: true,
    collection: 'Subtopics',
  }
);

subtopicSchema.index({ topicId: 1, slug: 1 }, { unique: true });

module.exports = mongoose.model('Subtopic', subtopicSchema);

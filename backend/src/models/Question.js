const mongoose = require('mongoose');

const questionSchema = new mongoose.Schema(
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
    subtopicId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Subtopic',
      required: true,
      index: true,
    },
    year: {
      type: Number,
      required: true,
      index: true,
    },
    session: {
      type: String,
      required: true,
      default: 'Single',
    },
    marks: {
      type: Number,
      required: true,
      enum: [1, 2],
    },
    type: {
      type: String,
      required: true,
      enum: ['MCQ', 'MSQ', 'NAT'],
    },
    questionText: {
      type: String,
      required: true,
    },
    codeSnippet: {
      type: String,
      default: '',
    },
    options: [
      {
        label: { type: String, required: true },
        text: { type: String, required: true },
        _id: false,
      },
    ],
    correctAnswer: {
      type: mongoose.Schema.Types.Mixed,
      required: true,
    },
    stepByStepExplanation: {
      type: String,
      required: true,
    },
    underlyingConcept: {
      type: String,
      required: true,
    },
    source: {
      type: String,
      required: true,
    },
    verified: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
    collection: 'Questions',
  }
);

questionSchema.index({ subtopicId: 1, year: -1 });
questionSchema.index({ year: -1, subjectId: 1 });

module.exports = mongoose.model('Question', questionSchema);

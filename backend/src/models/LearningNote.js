const mongoose = require('mongoose');

const conceptSchema = new mongoose.Schema(
  {
    id: { type: String, required: true },
    title: { type: String, required: true },
    shortExplanation: { type: String, required: true },
    deepExplanation: {
      reasoning: { type: String, default: '' },
      stepByStepExamples: [{ type: String }],
      derivations: { type: String, default: '' },
      edgeCases: [{ type: String }],
      relatedConcepts: [{ type: String }],
    },
  },
  { _id: false }
);

const learningNoteSchema = new mongoose.Schema(
  {
    subtopicId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Subtopic',
      required: true,
      unique: true,
      index: true,
    },
    title: {
      type: String,
      required: true,
    },
    overview: {
      type: String,
      required: true,
    },
    definitions: [
      {
        term: { type: String, required: true },
        definition: { type: String, required: true },
        _id: false,
      },
    ],
    formulasAndRules: [{ type: String }],
    properties: [{ type: String }],
    examples: [
      {
        title: { type: String, required: true },
        content: { type: String, required: true },
        _id: false,
      },
    ],
    gatePatterns: [{ type: String }],
    keyTakeaways: [{ type: String }],
    concepts: [conceptSchema],
    generatedBy: {
      type: String,
      enum: ['curated', 'gemini'],
      default: 'curated',
    },
  },
  {
    timestamps: true,
    collection: 'LearningNotes',
  }
);

module.exports = mongoose.model('LearningNote', learningNoteSchema);

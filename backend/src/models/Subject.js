const mongoose = require('mongoose');

const subjectSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    slug: {
      type: String,
      required: true,
      unique: true,
      index: true,
    },
    description: {
      type: String,
      default: '',
    },
    order: {
      type: Number,
      required: true,
      index: true,
    },
    icon: {
      type: String,
      default: 'BookOpen',
    },
    isPopulated: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
    collection: 'Subjects',
  }
);

module.exports = mongoose.model('Subject', subjectSchema);

const mongoose = require('mongoose');

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
      maxlength: 80,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
      index: true,
    },
    passwordHash: {
      type: String,
      required: true,
    },
    preferences: {
      theme: {
        type: String,
        enum: ['light', 'dark', 'system'],
        default: 'light',
      },
    },
    lastStudiedSubtopicId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Subtopic',
      default: null,
    },
    lastStudiedAt: {
      type: Date,
      default: null,
    },
  },
  {
    timestamps: true,
    collection: 'Users',
  }
);

module.exports = mongoose.model('User', userSchema);

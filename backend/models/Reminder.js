const mongoose = require('mongoose');

const reminderSchema = new mongoose.Schema({
  cropName: {
    type: String,
    required: true,
    trim: true
  },
  reminderType: {
    type: String,
    enum: ['irrigation', 'fertilizer', 'pesticide', 'other'],
    required: true
  },
  date: {
    type: Date,
    required: true
  },
  notes: {
    type: String,
    default: '',
    trim: true
  },
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  completed: {
    type: Boolean,
    default: false
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Reminder', reminderSchema);

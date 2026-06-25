const mongoose = require('mongoose');

const cropSchema = new mongoose.Schema({
  cropName: {
    type: String,
    required: true,
    trim: true
  },
  area: {
    type: Number,
    required: true,
    description: 'Area in square meters or acres'
  },
  plantingDate: {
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
  imageUrl: {
    type: String,
    default: null
  },
  diseaseStatus: {
    type: String,
    enum: ['healthy', 'diseased', 'unknown'],
    default: 'healthy'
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

module.exports = mongoose.model('Crop', cropSchema);

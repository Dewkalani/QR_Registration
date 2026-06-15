const mongoose = require('mongoose');

const feedbackSchema = new mongoose.Schema({
  vehicleRegNo: {
    type: String,
    required: [true, 'Vehicle Registration Number is required for accountability'],
    trim: true
  },
  stationName: {
    type: String,
    required: [true, 'Fuel Station name is required'],
    trim: true
  },
  rating: {
    type: Number,
    required: [true, 'Rating (1-5) is required'],
    min: 1,
    max: 5
  },
  comments: {
    type: String,
    required: [true, 'Comments cannot be empty'],
    trim: true
  },
  resolved: {
    type: Boolean,
    default: false
  }
}, { timestamps: true });

module.exports = mongoose.model('Feedback', feedbackSchema);

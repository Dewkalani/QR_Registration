const mongoose = require('mongoose');

const queueSchema = new mongoose.Schema({
  stationName: {
    type: String,
    required: [true, 'Station name is required'],
    trim: true
  },
  vehicleRegNo: {
    type: String,
    required: [true, 'Vehicle Registration Number is required'],
    trim: true
  },
  status: {
    type: String,
    enum: ['Waiting', 'Pumped', 'Left'],
    default: 'Waiting'
  },
  joinedAt: {
    type: Date,
    default: Date.now
  }
}, { timestamps: true });

module.exports = mongoose.model('Queue', queueSchema);

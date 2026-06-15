const mongoose = require('mongoose');

const quotaSchema = new mongoose.Schema({
  vehicleRegNo: {
    type: String,
    required: [true, 'Vehicle Registration Number is required'],
    unique: true,
    trim: true
  },
  weeklyMaxLiters: {
    type: Number,
    required: true,
    default: 20 // Default weekly quota limit in liters
  },
  remainingLiters: {
    type: Number,
    required: true,
    default: 20 // Starts equal to weeklyMaxLiters
  },
  lastResetDate: {
    type: Date,
    default: Date.now
  }
}, { timestamps: true });

module.exports = mongoose.model('FuelQuota', quotaSchema);

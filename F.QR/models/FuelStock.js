const mongoose = require('mongoose');

const fuelStockSchema = new mongoose.Schema({
  stationName: {
    type: String,
    required: true,
    unique: true,
    trim: true
  },
  petrolBalanceLiters: {
    type: Number,
    required: true,
    default: 0
  },
  dieselBalanceLiters: {
    type: Number,
    required: true,
    default: 0
  },
  lastRestockedDate: {
    type: Date,
    default: Date.now
  }
}, { timestamps: true });

module.exports = mongoose.model('FuelStock', fuelStockSchema);

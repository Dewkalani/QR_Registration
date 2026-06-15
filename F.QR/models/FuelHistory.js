const mongoose = require('mongoose');

const historySchema = new mongoose.Schema({
  VehicleRegNo: { 
      type: String, 
      required: true 
  },
  StationName: { 
      type: String, 
      required: true 
  },
  FuelAmountLiters: { 
      type: Number, 
      required: true 
  },
  PumpedByAdmin: {
      type: String,
      required: true
  },
  Date: { 
      type: String, 
      required: true 
  },
  Time: { 
      type: String, 
      required: true 
  }
}, { timestamps: true });

module.exports = mongoose.model('FuelHistory', historySchema);

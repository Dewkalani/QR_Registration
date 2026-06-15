const mongoose = require('mongoose');
const Schema = mongoose.Schema;

// Define the Vehicle Schema
const vehicleSchema = new Schema({
  RegNo: {
    type: String,
    required: [true, 'Vehicle Registration Number is required'],
    unique: true,
    trim: true
  },
  FirstName: {
    type: String,
    required: [true, 'First Name is required'],
    trim: true
  },
  LastName: {
    type: String,
    required: [true, 'Last Name is required'],
    trim: true
  },
  Email: {
    type: String,
    required: [true, 'Email is required'],
    trim: true,
    lowercase: true,
    match: [/^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/, 'Please provide a valid email address']
  },
  "Nearest Station": {
    type: String,
    required: [true, 'Nearest Station is required'],
    trim: true
  },
  FuelType: {
    type: String,
    required: [true, 'Fuel Type is required'],
    enum: ['Petrol', 'Diesel', 'Hybrid', 'Electric'], // Added Electric per your instructions
    trim: true
  },
  OwnerNIC: {
    type: String,
    required: [true, 'Owner NIC is required'],
    unique: true,
    trim: true
  },
  VehicleModel: {
    type: String,
    required: [true, 'Vehicle Model is required'],
    trim: true
  },
  QRCodeData: {
    type: String,
    // Will hold the auto-generated Base64 image string
  }
}, {
  timestamps: true 
});

// Compile and export the model
const Vehicle = mongoose.model('Vehicle', vehicleSchema);

module.exports = Vehicle;

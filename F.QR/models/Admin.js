const mongoose = require('mongoose');

const adminSchema = new mongoose.Schema({
  Username: { 
      type: String, 
      required: true, 
      unique: true,
      trim: true 
  },
  Password: { 
      type: String, 
      required: true 
  },
  AssignedStation: { 
      type: String, 
      required: true,
      trim: true
  }
}, { timestamps: true });

module.exports = mongoose.model('Admin', adminSchema);

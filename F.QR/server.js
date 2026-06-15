const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/fuel_qr_system';

mongoose.connect(MONGODB_URI)
  .then(() => console.log('✅ MongoDB connection established successfully'))
  .catch((err) => console.error('❌ MongoDB connection error:', err.message));

// Import routes
const vehicleRoutes = require('./routes/vehicleRoutes');
const adminRoutes = require('./routes/adminRoutes');
const historyRoutes = require('./routes/historyRoutes');
const stationRoutes = require('./routes/stationRoutes');
const feedbackRoutes = require('./routes/feedbackRoutes');
const quotaRoutes = require('./routes/quotaRoutes');
const queueRoutes = require('./routes/queueRoutes');
const announcementRoutes = require('./routes/announcementRoutes');
const fuelStockRoutes = require('./routes/fuelStockRoutes');

// Mount routes
app.use('/api/vehicles', vehicleRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/history', historyRoutes);
app.use('/api/stations', stationRoutes);
app.use('/api/feedback', feedbackRoutes);
app.use('/api/quota', quotaRoutes);
app.use('/api/queue', queueRoutes);
app.use('/api/announcements', announcementRoutes);
app.use('/api/stock', fuelStockRoutes);

app.get('/', (req, res) => {
  res.status(200).json({ message: 'Fuel QR Registration API is running.' });
});

app.listen(PORT, () => {
  console.log(`🚀 Server is listening on port: ${PORT}`);
});

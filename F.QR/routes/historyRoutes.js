const express = require('express');
const router = express.Router();
const FuelHistory = require('../models/FuelHistory');
const Vehicle = require('../models/Vehicle');

// 1. Log a Fuel Pump Transaction
router.post('/pump', async (req, res) => {
    try {
        const { VehicleRegNo, StationName, FuelAmountLiters, PumpedByAdmin } = req.body;

        // Verify vehicle exists
        const vehicle = await Vehicle.findOne({ RegNo: VehicleRegNo });
        if (!vehicle) return res.status(404).json({ message: 'Vehicle not found in system' });

        const now = new Date();
        const DateStr = now.toLocaleDateString('en-GB'); // DD/MM/YYYY format
        const TimeStr = now.toLocaleTimeString();

        const historyRecord = new FuelHistory({
            VehicleRegNo,
            StationName,
            FuelAmountLiters,
            PumpedByAdmin,
            Date: DateStr,
            Time: TimeStr
        });

        await historyRecord.save();
        res.status(201).json({ message: 'Fuel transaction logged successfully', record: historyRecord });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// 2. Get history by Vehicle RegNo
router.get('/:RegNo', async (req, res) => {
    try {
        const history = await FuelHistory.find({ VehicleRegNo: req.params.RegNo }).sort({ createdAt: -1 });
        res.status(200).json(history);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// 3. Get all history (Admin view)
router.get('/', async (req, res) => {
    try {
        const history = await FuelHistory.find().sort({ createdAt: -1 });
        res.status(200).json(history);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

module.exports = router;

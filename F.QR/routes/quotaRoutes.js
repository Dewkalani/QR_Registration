const express = require('express');
const router = express.Router();
const FuelQuota = require('../models/FuelQuota');

// 1. Initialize quota for a vehicle (POST /api/quota/initialize)
router.post('/initialize', async (req, res) => {
    try {
        const { vehicleRegNo, weeklyMaxLiters } = req.body;

        // If quota already exists, just return the existing one
        const existing = await FuelQuota.findOne({ vehicleRegNo });
        if (existing) {
            return res.status(200).json({ message: 'Quota already exists', quota: existing });
        }

        const newQuota = new FuelQuota({
            vehicleRegNo,
            weeklyMaxLiters,
            remainingLiters: weeklyMaxLiters
        });
        const savedQuota = await newQuota.save();
        res.status(201).json({ message: 'Quota initialized successfully', quota: savedQuota });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// 2. Deduct/Use fuel from quota (POST /api/quota/deduct)
router.post('/deduct', async (req, res) => {
    try {
        const { vehicleRegNo, litersDeducted } = req.body;
        const quota = await FuelQuota.findOne({ vehicleRegNo });
        if (!quota) return res.status(404).json({ message: 'Vehicle quota record not found.' });

        if (quota.remainingLiters < litersDeducted) {
            return res.status(400).json({ 
                message: 'Insufficient quota remaining', 
                remaining: quota.remainingLiters,
                requested: litersDeducted 
            });
        }

        quota.remainingLiters -= litersDeducted;
        await quota.save();
        res.status(200).json({ message: 'Quota deducted successfully', quota });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// 3. Check remaining quota (GET /api/quota/:RegNo) — MUST be AFTER named routes
router.get('/:RegNo', async (req, res) => {
    try {
        const quota = await FuelQuota.findOne({ vehicleRegNo: req.params.RegNo });
        if (!quota) return res.status(404).json({ message: 'No quota record found for this vehicle.' });
        res.status(200).json(quota);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

module.exports = router;

const express = require('express');
const router = express.Router();
const FuelStock = require('../models/FuelStock');
const Announcement = require('../models/Announcement');

// 1. Get ALL stock records (GET /api/stock) — MUST be before /:stationName
router.get('/', async (req, res) => {
    try {
        const stocks = await FuelStock.find().sort({ lastRestockedDate: -1 });
        res.status(200).json(stocks);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// 2. Initialize or Restock a station (POST /api/stock/restock)
router.post('/restock', async (req, res) => {
    try {
        const { stationName, petrolAddedLiters, dieselAddedLiters } = req.body;

        let stock = await FuelStock.findOne({ stationName });
        if (!stock) {
            stock = new FuelStock({
                stationName,
                petrolBalanceLiters: petrolAddedLiters || 0,
                dieselBalanceLiters: dieselAddedLiters || 0
            });
        } else {
            stock.petrolBalanceLiters += (petrolAddedLiters || 0);
            stock.dieselBalanceLiters += (dieselAddedLiters || 0);
            stock.lastRestockedDate = new Date();
        }

        await stock.save();

        // Auto-create announcement so the notification bar updates
        const parts = [];
        if (petrolAddedLiters > 0) parts.push(`Petrol +${petrolAddedLiters}L`);
        if (dieselAddedLiters > 0) parts.push(`Diesel +${dieselAddedLiters}L`);
        if (parts.length > 0) {
            await Announcement.create({
                title: `STOCK UPDATE: ${stationName}`,
                content: `${parts.join(', ')} added. Current stock — Petrol: ${stock.petrolBalanceLiters}L, Diesel: ${stock.dieselBalanceLiters}L.`,
                isActive: true
            });
        }

        res.status(200).json({ message: 'Stock updated successfully', stock });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// 3. Get stock for a specific station (GET /api/stock/:stationName)
router.get('/:stationName', async (req, res) => {
    try {
        const stock = await FuelStock.findOne({ stationName: req.params.stationName });
        if (!stock) return res.status(404).json({ message: 'Fuel stock record not found for this station.' });
        res.status(200).json(stock);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

module.exports = router;


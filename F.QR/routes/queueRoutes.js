const express = require('express');
const router = express.Router();
const Queue = require('../models/Queue');

// 1. Join a queue (POST)
router.post('/join', async (req, res) => {
    try {
        const { stationName, vehicleRegNo } = req.body;
        // Verify if vehicle is already waiting in some queue
        const activeWaiting = await Queue.findOne({ vehicleRegNo, status: 'Waiting' });
        if (activeWaiting) {
            return res.status(400).json({ message: 'Vehicle is already waiting in a queue.' });
        }
        
        const newQueueEntry = new Queue({ stationName, vehicleRegNo });
        await newQueueEntry.save();
        res.status(201).json(newQueueEntry);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// 2. Get active queue for a station (GET)
router.get('/station/:stationName', async (req, res) => {
    try {
        const queue = await Queue.find({ 
            stationName: req.params.stationName, 
            status: 'Waiting' 
        }).sort({ joinedAt: 1 });
        res.status(200).json(queue);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// 3. Update status (e.g. Pumped, Left) (PATCH)
router.patch('/:id/status', async (req, res) => {
    try {
        const { status } = req.body;
        const entry = await Queue.findByIdAndUpdate(
            req.params.id,
            { status },
            { new: true }
        );
        if (!entry) return res.status(404).json({ message: 'Queue entry not found' });
        res.status(200).json(entry);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

module.exports = router;

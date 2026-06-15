const express = require('express');
const router = express.Router();
const Station = require('../models/Station');

// 1. Create a new Station (POST)
router.post('/', async (req, res) => {
    try {
        const newStation = new Station(req.body);
        const savedStation = await newStation.save();
        res.status(201).json(savedStation);
    } catch (err) {
        if (err.code === 11000) {
            return res.status(400).json({ message: 'Station name already exists.' });
        }
        res.status(400).json({ message: err.message });
    }
});

// 2. Get all Stations (GET)
router.get('/', async (req, res) => {
    try {
        const stations = await Station.find().sort({ name: 1 });
        res.status(200).json(stations);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// 3. Update Station by ID (PUT)
router.put('/:id', async (req, res) => {
    try {
        const updatedStation = await Station.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );
        if (!updatedStation) return res.status(404).json({ message: 'Station not found' });
        res.status(200).json(updatedStation);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

// 4. Delete Station by ID (DELETE)
router.delete('/:id', async (req, res) => {
    try {
        const deletedStation = await Station.findByIdAndDelete(req.params.id);
        if (!deletedStation) return res.status(404).json({ message: 'Station not found' });
        res.status(200).json({ message: 'Station deleted successfully', deletedStation });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

module.exports = router;

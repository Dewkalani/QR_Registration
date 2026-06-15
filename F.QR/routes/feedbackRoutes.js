const express = require('express');
const router = express.Router();
const Feedback = require('../models/Feedback');

// 1. Submit Feedback (POST)
router.post('/', async (req, res) => {
    try {
        const newFeedback = new Feedback(req.body);
        const savedFeedback = await newFeedback.save();
        res.status(201).json({ message: 'Feedback submitted successfully', feedback: savedFeedback });
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

// 2. Get All Feedback (GET) - Admin view
router.get('/', async (req, res) => {
    try {
        const list = await Feedback.find().sort({ createdAt: -1 });
        res.status(200).json(list);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// 3. Mark Feedback as Resolved (PATCH)
router.patch('/:id/resolve', async (req, res) => {
    try {
        const feedback = await Feedback.findByIdAndUpdate(
            req.params.id, 
            { resolved: true }, 
            { new: true }
        );
        if (!feedback) return res.status(404).json({ message: 'Feedback record not found' });
        res.status(200).json({ message: 'Feedback status updated to resolved', feedback });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

module.exports = router;

const express = require('express');
const router = express.Router();
const Announcement = require('../models/Announcement');

// 1. Post an announcement (POST)
router.post('/', async (req, res) => {
    try {
        const newAnnouncement = new Announcement(req.body);
        const savedAnnouncement = await newAnnouncement.save();
        res.status(201).json(savedAnnouncement);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

// 2. Get active announcements (GET)
router.get('/', async (req, res) => {
    try {
        const now = new Date();
        // Return announcements that are either not expired or expire in the future
        const list = await Announcement.find({
            $or: [
                { expiresAt: { $exists: false } },
                { expiresAt: { $gt: now } }
            ]
        }).sort({ createdAt: -1 });
        res.status(200).json(list);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

module.exports = router;

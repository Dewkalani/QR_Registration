const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const Admin = require('../models/Admin');
const Vehicle = require('../models/Vehicle');

const JWT_SECRET = process.env.JWT_SECRET || 'supersecretkey123';

// 1. Register a new Admin
router.post('/register', async (req, res) => {
    try {
        const { Username, Password, AssignedStation } = req.body;
        
        const existingAdmin = await Admin.findOne({ Username });
        if (existingAdmin) return res.status(400).json({ message: 'Admin Username already exists' });

        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(Password, salt);

        const newAdmin = new Admin({
            Username,
            Password: hashedPassword,
            AssignedStation
        });

        await newAdmin.save();
        res.status(201).json({ message: 'Admin registered successfully' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// 2. Admin Login
router.post('/login', async (req, res) => {
    try {
        const { Username, Password } = req.body;
        
        const admin = await Admin.findOne({ Username });
        if (!admin) return res.status(404).json({ message: 'Admin not found' });

        const isMatch = await bcrypt.compare(Password, admin.Password);
        if (!isMatch) return res.status(400).json({ message: 'Invalid credentials' });

        const payload = {
            id: admin._id,
            Username: admin.Username,
            AssignedStation: admin.AssignedStation
        };

        const token = jwt.sign(payload, JWT_SECRET, { expiresIn: '1d' });
        
        res.status(200).json({ 
            message: 'Login successful',
            token,
            admin: {
                Username: admin.Username,
                AssignedStation: admin.AssignedStation
            }
        });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// 3. Get Vehicle QR Code for Admins (Requires Auth Header)
router.get('/qr/:RegNo', async (req, res) => {
    try {
        // Basic check for token presence
        const authHeader = req.headers.authorization;
        if (!authHeader || !authHeader.startsWith('Bearer ')) {
            return res.status(401).json({ message: 'Unauthorized. Admin token missing.' });
        }

        const token = authHeader.split(' ')[1];
        jwt.verify(token, JWT_SECRET); // Throws error if invalid

        const vehicle = await Vehicle.findOne({ RegNo: req.params.RegNo });
        if (!vehicle) return res.status(404).json({ message: 'Vehicle not found' });
        
        res.status(200).json({ QRCodeData: vehicle.QRCodeData });
    } catch (err) {
        res.status(401).json({ message: 'Authentication failed', error: err.message });
    }
});

module.exports = router;

const express = require('express');
const router = express.Router();
const QRCode = require('qrcode');
const Vehicle = require('../models/Vehicle');

// 1. Register a Vehicle (POST)
router.post('/', async (req, res) => {
    try {
        const qrContent = req.body.RegNo;
        const qrImage = await QRCode.toDataURL(qrContent, {
            color: { dark: '#000000', light: '#ffffff' },
            width: 300
        });

        const newVehicle = new Vehicle({
            ...req.body,
            QRCodeData: qrImage
        });
        
        const savedVehicle = await newVehicle.save();
        res.status(201).json(savedVehicle);
    } catch (err) {
        if (err.code === 11000) {
            const field = Object.keys(err.keyPattern)[0];
            return res.status(400).json({ message: `${field} already exists. Cannot register duplicate.` });
        }
        res.status(400).json({ message: err.message });
    }
});

// 2. Verify and Recover QR Code (Secure POST)
router.post('/verify-qr', async (req, res) => {
    try {
        const { RegNo, OwnerNIC, Email } = req.body;
        // Search matching RegNo, NIC and Email (case insensitive where applicable)
        const vehicle = await Vehicle.findOne({ 
            RegNo: RegNo, 
            OwnerNIC: { $regex: new RegExp(`^${OwnerNIC}$`, 'i') }, 
            Email: { $regex: new RegExp(`^${Email}$`, 'i') } 
        });

        if (!vehicle) {
            return res.status(401).json({ message: 'Verification failed. Invalid NIC or Email.' });
        }

        res.status(200).json({ QRCodeData: vehicle.QRCodeData });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// 3. Show all Registered Vehicles (GET)
// Note: We use .select('-QRCodeData') to prevent the heavy and secure QR string from being leaked in public APIs.
router.get('/', async (req, res) => {
    try {
        const vehicles = await Vehicle.find().sort({ createdAt: -1 }).select('-QRCodeData');
        res.status(200).json(vehicles);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// 4. Find a Vehicle by Registration Number (GET)
router.get('/reg/:RegNo', async (req, res) => {
    try {
        const vehicle = await Vehicle.findOne({ RegNo: req.params.RegNo }).select('-QRCodeData');
        if (!vehicle) return res.status(404).json({ message: 'Vehicle not found' });
        res.status(200).json(vehicle);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// 5. Find Vehicles by Owner's First Name (GET)
router.get('/firstname/:FirstName', async (req, res) => {
    try {
        const vehicles = await Vehicle.find({ FirstName: { $regex: new RegExp(`^${req.params.FirstName}$`, 'i') } }).select('-QRCodeData');
        res.status(200).json(vehicles);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// 6. Find Vehicles by Owner's Last Name (GET)
router.get('/lastname/:LastName', async (req, res) => {
    try {
        const vehicles = await Vehicle.find({ LastName: { $regex: new RegExp(`^${req.params.LastName}$`, 'i') } }).select('-QRCodeData');
        res.status(200).json(vehicles);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// 7. Find Vehicles by Owner's Email (GET)
router.get('/email/:Email', async (req, res) => {
    try {
        const vehicles = await Vehicle.find({ Email: req.params.Email.toLowerCase() }).select('-QRCodeData');
        res.status(200).json(vehicles);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// 8. Find Vehicles by Nearest Fuel Station (GET)
router.get('/station/:Station', async (req, res) => {
    try {
        const vehicles = await Vehicle.find({ "Nearest Station": { $regex: new RegExp(req.params.Station, 'i') } }).select('-QRCodeData');
        res.status(200).json(vehicles);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// 9. Find Vehicles by Fuel Type (GET)
router.get('/fueltype/:FuelType', async (req, res) => {
    try {
        const vehicles = await Vehicle.find({ FuelType: { $regex: new RegExp(`^${req.params.FuelType}$`, 'i') } }).select('-QRCodeData');
        res.status(200).json(vehicles);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// 10. Find Vehicles by Owner's NIC (GET)
router.get('/nic/:OwnerNIC', async (req, res) => {
    try {
        const vehicles = await Vehicle.find({ OwnerNIC: req.params.OwnerNIC }).select('-QRCodeData');
        res.status(200).json(vehicles);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// 11. Update Vehicle by Registration Number (PUT)
router.put('/reg/:RegNo', async (req, res) => {
    try {
        const updatedVehicle = await Vehicle.findOneAndUpdate(
            { RegNo: req.params.RegNo },
            req.body,
            { new: true, runValidators: true }
        ).select('-QRCodeData');
        if (!updatedVehicle) return res.status(404).json({ message: 'Vehicle not found' });
        res.status(200).json(updatedVehicle);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

// 12. Delete Vehicle by Registration Number (DELETE)
router.delete('/reg/:RegNo', async (req, res) => {
    try {
        const deletedVehicle = await Vehicle.findOneAndDelete({ RegNo: req.params.RegNo });
        if (!deletedVehicle) return res.status(404).json({ message: 'Vehicle not found' });
        res.status(200).json({ message: 'Vehicle deleted successfully', deletedVehicle });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

module.exports = router;

const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const Admin = require('./models/Admin');
require('dotenv').config();

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/fuel_qr_system';

async function createInitialAdmin() {
    try {
        await mongoose.connect(MONGODB_URI);
        console.log('Connected to DB');

        const existingAdmin = await Admin.findOne({ Username: 'admin' });
        if (existingAdmin) {
            console.log('Admin already exists! Username: admin');
            process.exit(0);
        }

        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash('1234', salt);

        const newAdmin = new Admin({
            Username: 'admin',
            Password: hashedPassword,
            AssignedStation: 'Main Branch Colombo'
        });

        await newAdmin.save();
        console.log('✅ Initial Admin created successfully!');
        console.log('👉 Username: admin');
        console.log('👉 Password: 1234');
        process.exit(0);
    } catch (err) {
        console.error(err);
        process.exit(1);
    }
}

createInitialAdmin();

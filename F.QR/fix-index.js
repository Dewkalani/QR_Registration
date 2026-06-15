const mongoose = require('mongoose');
const Vehicle = require('./models/Vehicle');
require('dotenv').config();

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/fuel_qr_system';

async function fix() {
    try {
        await mongoose.connect(MONGODB_URI);
        console.log('Connected to DB');
        
        // Mongoose doesn't auto-drop old indexes. Since we removed 'QRCode' and replaced it with 'QRCodeData',
        // the old unique index on 'QRCode' might still be hanging around in MongoDB causing "duplicate null" errors.
        await Vehicle.collection.dropIndex('QRCode_1');
        console.log('✅ Dropped old QRCode index successfully');
        
        process.exit(0);
    } catch(err) {
        if (err.code === 27) {
            console.log('✅ Index not found, ignoring');
            process.exit(0);
        }
        console.error('Error:', err);
        process.exit(1);
    }
}
fix();

const mongoose = require('mongoose');
const fs = require('fs');
const path = require('path');
const yaml = require('js-yaml');
const config = yaml.load(fs.readFileSync(path.join(__dirname, 'config.yml'), 'utf8'));

async function connectDB() {
    try {
     const mongoURI = process.env.MONGO_URL || config.mongoURI;
     await mongoose.connect(mongoURI);
        console.log('[INFO] Connected to MongoDB.');
    } catch (error) {
        console.error('[ERROR] Failed to connect to MongoDB:', error.message);
        process.exit(1);
    }
}

module.exports = connectDB;

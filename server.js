const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const fs = require('fs');
const path = require('path');
const mongoose = require('mongoose');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(express.static(path.join(__dirname)));

// --- DATABASE CONFIGURATION ---
// If MONGODB_URI is present (e.g. on Vercel), use MongoDB.
// Otherwise, use local file system (donors.json).
const MONGODB_URI = process.env.MONGODB_URI;
let useMongoDB = !!MONGODB_URI;

// Define Schema (only used if MongoDB is active)
let Donor;
if (useMongoDB) {
    mongoose.connect(MONGODB_URI)
        .then(() => console.log('Connected to MongoDB'))
        .catch(err => console.error('Could not connect to MongoDB', err));

    const donorSchema = new mongoose.Schema({
        fullname: String,
        email: String,
        bloodgroup: String,
        age: Number,
        date: { type: Date, default: Date.now }
    });
    Donor = mongoose.model('Donor', donorSchema);
} else {
    console.log('Running in Local Mode (using donors.json)');
}

// Data file path for local mode
const DATA_FILE = path.join(__dirname, 'donors.json');
if (!useMongoDB && !fs.existsSync(DATA_FILE)) {
    fs.writeFileSync(DATA_FILE, JSON.stringify([], null, 2));
}

// --- ROUTES ---

// Register
app.post('/api/register', async (req, res) => {
    const newDonor = req.body;
    newDonor.date = new Date().toISOString();

    if (useMongoDB) {
        try {
            const donor = new Donor(newDonor);
            await donor.save();
            res.status(200).json({ message: 'Registration successful' });
        } catch (err) {
            console.error(err);
            res.status(500).json({ message: 'Error saving data' });
        }
    } else {
        // Local File System Mode
        fs.readFile(DATA_FILE, 'utf8', (err, data) => {
            if (err) return res.status(500).json({ message: 'Error reading data' });
            
            const donors = JSON.parse(data);
            donors.push(newDonor);

            fs.writeFile(DATA_FILE, JSON.stringify(donors, null, 2), (err) => {
                if (err) return res.status(500).json({ message: 'Error saving data' });
                res.status(200).json({ message: 'Registration successful' });
            });
        });
    }
});

// Get Donors
app.get('/api/donors', async (req, res) => {
    if (useMongoDB) {
        try {
            const donors = await Donor.find();
            res.json(donors);
        } catch (err) {
            console.error(err);
            res.status(500).json({ message: 'Error reading data' });
        }
    } else {
        // Local File System Mode
        fs.readFile(DATA_FILE, 'utf8', (err, data) => {
            if (err) return res.status(500).json({ message: 'Error reading data' });
            res.json(JSON.parse(data));
        });
    }
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
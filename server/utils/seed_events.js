const mongoose = require('mongoose');
const Event = require('../models/Event');
require('dotenv').config();

const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/gfg-hub';

const eventsToSeed = [
    {
        title: "Web Mastery Workshop",
        description: "Master the art of web development with industry experts.",
        date: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 7 days from now
        location: "Green Building"
    },
    {
        title: "AI/ML Summit",
        description: "Explore the frontiers of artificial intelligence and machine learning.",
        date: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000), // 14 days from now
        location: "Steve Jobs Hall"
    },
    {
        title: "GfG Annual Hackathon",
        description: "Compete against the best minds in the campus.",
        date: new Date(Date.now() + 21 * 24 * 60 * 60 * 1000), // 21 days from now
        location: "Auditorium"
    }
];

async function seedEvents() {
    try {
        await mongoose.connect(MONGO_URI);
        console.log('Connected to MongoDB for seeding');

        // Clear existing events (optional, but requested to have these specific ones)
        await Event.deleteMany({});
        console.log('Cleared existing events');

        await Event.insertMany(eventsToSeed);
        console.log('Seeded events with correct locations');

        process.exit(0);
    } catch (err) {
        console.error('Seeding failed:', err);
        process.exit(1);
    }
}

seedEvents();

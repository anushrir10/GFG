const mongoose = require('mongoose');
const TeamPost = require('../models/TeamPost');
const User = require('../models/User');
require('dotenv').config();

const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/gfg-hub';

async function seedTeamPosts() {
    try {
        await mongoose.connect(MONGO_URI);
        console.log('Connected to MongoDB for Team Finder seeding');

        // Get some users to be authors
        const users = await User.find().limit(3);
        if (users.length === 0) {
            console.log('No users found in database. Please run avatar seed first.');
            process.exit(1);
        }

        const posts = [
            {
                teamName: "Code Ninjas",
                hackathonName: "Global AI Hack 2024",
                rolesNeeded: ["Frontend Developer", "UI/UX Designer"],
                experienceLevel: "intermediate",
                description: "We are building an AI-powered study buddy. We have the backend and ML ready, need someone for the frontend.",
                contactInfo: "alex@example.com",
                author: users[0]._id
            },
            {
                teamName: "Data Miners",
                hackathonName: "Campus FinTech Weekend",
                rolesNeeded: ["Backend Developer", "Data Scientist"],
                experienceLevel: "beginner",
                description: "Looking for people strong in Python and databases to build a personal finance tracker.",
                contactInfo: "maria@example.com",
                author: users[1]._id
            },
            {
                teamName: "Web Wizards",
                hackathonName: "Hack the Campus",
                rolesNeeded: ["Fullstack Developer"],
                experienceLevel: "advanced",
                description: "Developing a decentralized voting system for campus elections.",
                contactInfo: "dev@example.com",
                author: users[users.length - 1]._id
            }
        ];

        await TeamPost.deleteMany({}); // Clear existing to prevent duplicates during seeding
        console.log('Cleared existing team posts');

        await TeamPost.insertMany(posts);
        console.log('Seeded 3 team posts');

        process.exit(0);
    } catch (err) {
        console.error('Team seeding failed:', err);
        process.exit(1);
    }
}

seedTeamPosts();

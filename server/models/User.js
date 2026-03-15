const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    bio: { type: String, default: '' },
    skills: { type: [String], default: [] },
    github: { type: String, default: '' },
    problemsSolved: { type: Number, default: 0 },
    codingStreak: { type: Number, default: 0 },
    longestStreak: { type: Number, default: 0 },
    activityLog: [{
        date: { type: Date, default: Date.now },
        type: { type: String, enum: ['challenge', 'event', 'post'] }
    }],
    badges: { type: [String], default: [] },
    points: { type: Number, default: 0 },
    role: { type: String, enum: ['student', 'admin'], default: 'student' },
    avatarConfig: { type: Object, default: {} },
    avatar: { type: String, default: '' }
}, { timestamps: true });

module.exports = mongoose.model('User', userSchema);

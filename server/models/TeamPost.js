const mongoose = require('mongoose');

const teamPostSchema = new mongoose.Schema({
    teamName: { type: String, required: true },
    hackathonName: { type: String, required: true },
    rolesNeeded: { type: [String], required: true },
    description: { type: String, required: true },
    experienceLevel: { type: String, enum: ['beginner', 'intermediate', 'advanced', 'professional'], default: 'beginner' },
    contactInfo: { type: String, required: true },
    author: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    requests: [{
        user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
        status: { type: String, enum: ['pending', 'accepted', 'rejected'], default: 'pending' }
    }]
}, { timestamps: true });

module.exports = mongoose.model('TeamPost', teamPostSchema);

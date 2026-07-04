const mongoose = require('mongoose');
const User = require('../models/User');
require('dotenv').config();

const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/gfg-hub';

async function seedAvatars() {
    try {
        await mongoose.connect(MONGO_URI);
        console.log('Connected to MongoDB for avatar seeding');

        const usersToUpdate = [
            { name: 'austin_gfg', email: 'austin@gfg.com', password: 'password123', avatar: 'https://api.dicebear.com/7.x/adventurer/svg?seed=austin_gfg' },
            { name: 'abina_codez', email: 'abina@gfg.com', password: 'password123', avatar: 'https://api.dicebear.com/7.x/adventurer/svg?seed=abina_codez' },
            { name: 'aswin_builds', email: 'aswin@gfg.com', password: 'password123', avatar: 'https://api.dicebear.com/7.x/adventurer/svg?seed=aswin_builds' }
        ];

        for (const userData of usersToUpdate) {
            const user = await User.findOneAndUpdate(
                { name: userData.name },
                { 
                    avatar: userData.avatar,
                    email: userData.email,
                    password: userData.password // Simplified for demo seeding
                },
                { new: true, upsert: true }
            );
            console.log(`Updated avatar for ${userData.name}: ${user.avatar}`);
        }

        console.log('Avatar seeding completed');
        process.exit(0);
    } catch (err) {
        console.error('Avatar seeding failed:', err);
        process.exit(1);
    }
}

seedAvatars();

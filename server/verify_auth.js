const mongoose = require('mongoose');
const User = require('./models/User');
const bcrypt = require('bcryptjs');
require('dotenv').config();

const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/gfg-hub';

async function verifyAuth() {
    try {
        await mongoose.connect(MONGO_URI);
        console.log('Connected to MongoDB');

        const email = 'verify@test.com';
        const password = 'password123';

        // Clean up
        await User.deleteOne({ email });
        console.log('Cleaned up existing test user');

        // Register
        const salt = await bcrypt.genSalt(10);
        const hashedRoundedPassword = await bcrypt.hash(password, salt);
        const user = new User({
            name: 'Verify User',
            email,
            password: hashedRoundedPassword
        });
        await user.save();
        console.log('Registered test user');

        // Verify Login logic (same as controller)
        const foundUser = await User.findOne({ email });
        if (!foundUser) {
            console.log('User not found!');
            return;
        }

        const isMatch = await bcrypt.compare(password, foundUser.password);
        console.log('Login match result:', isMatch);

        if (isMatch) {
            console.log('AUTH LOGIC VERIFIED: SUCCESS');
        } else {
            console.log('AUTH LOGIC VERIFIED: FAILED');
        }

        process.exit(0);
    } catch (err) {
        console.error(err);
        process.exit(1);
    }
}

verifyAuth();

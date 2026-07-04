const User = require('../models/User');

exports.updateProfile = async (req, res) => {
    try {
        const { bio, skills, github } = req.body;

        let user = await User.findById(req.user.id);
        if (!user) return res.status(404).json({ message: 'User not found' });

        if (bio !== undefined) user.bio = bio;
        if (skills !== undefined) user.skills = skills;
        if (github !== undefined) user.github = github;

        await user.save();
        res.json(user);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};

exports.getLeaderboard = async (req, res) => {
    try {
        // Points calculation: problemsSolved * 10 + codingStreak * 5 + events (eventually)
        // For simplicity, we assume points are pre-calculated or calculate on the fly when points field is updated
        // For this endpoint we sort by points and then problemsSolved
        const users = await User.find()
            .select('name skills problemsSolved codingStreak badges points github avatar')
            .sort({ points: -1, problemsSolved: -1 })
            .limit(50);
        res.json(users);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};

exports.getSkillNetwork = async (req, res) => {
    try {
        const users = await User.find().select('name skills');
        const nodes = users.map(user => ({ id: user._id, name: user.name, skills: user.skills }));

        const links = [];
        for (let i = 0; i < nodes.length; i++) {
            for (let j = i + 1; j < nodes.length; j++) {
                const sharedSkills = nodes[i].skills.filter(skill => nodes[j].skills.includes(skill));
                if (sharedSkills.length > 0) {
                    links.push({
                        source: nodes[i].id,
                        target: nodes[j].id,
                        value: sharedSkills.length,
                        skills: sharedSkills
                    });
                }
            }
        }

        res.json({ nodes, links });
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};

exports.getAllUsers = async (req, res) => {
    try {
        const users = await User.find().select('-password');
        res.json(users);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};

exports.updateAvatar = async (req, res) => {
    try {

        const user = await User.findById(req.user.id);

        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }

        user.avatar = req.body.avatar;

        await user.save();
        res.json({ 
            success: true, 
            message: "Avatar saved successfully",
            user: {
                ...user.toObject(),
                avatar: user.avatar
            }
        });
    } catch (err) {

        console.error("AVATAR_SAVE_ERROR", err);

        res.status(500).json({
            success: false,
            message: "Failed to save avatar"
        });

    }
};
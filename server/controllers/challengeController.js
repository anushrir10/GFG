const User = require('../models/User');
const Challenge = require('../models/Challenge');
const Submission = require('../models/Submission');
const { trackActivity } = require('../utils/activityTracker');

exports.createChallenge = async (req, res) => {
    try {
        if (req.user.role !== 'admin') return res.status(403).json({ message: 'Admin access required' });

        const { title, description, link } = req.body;
        const challenge = new Challenge({ title, description, link, createdBy: req.user.id });
        await challenge.save();

        res.status(201).json(challenge);
    } catch (err) {
        console.error(err);
        res.status(500).send('Server Error');
    }
};

exports.getChallenges = async (req, res) => {
    try {
        const challenges = await Challenge.find().sort({ datePosted: -1 });
        res.json(challenges);
    } catch (err) {
        console.error(err);
        res.status(500).send('Server Error');
    }
};

exports.submitChallenge = async (req, res) => {
    try {
        const { solutionLink } = req.body;
        const challengeId = req.params.id;

        const submission = new Submission({
            user: req.user.id,
            challenge: challengeId,
            solutionLink
        });

        await submission.save();
        
        // Use activity tracker for points and streaks
        await trackActivity(req.user.id, 'challenge', 50);

        // Increment user's problems solved and points
        await User.findByIdAndUpdate(req.user.id, { 
            $inc: { problemsSolved: 1, points: 10 }
        });

        res.status(201).json({ message: 'Submission successful', submission });
    } catch (err) {
        console.error(err);
        res.status(500).send('Server Error');
    }
};

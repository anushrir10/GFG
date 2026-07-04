const TeamPost = require('../models/TeamPost');
const { trackActivity } = require('../utils/activityTracker');

exports.createPost = async (req, res) => {
    try {
        const { teamName, hackathonName, rolesNeeded, description, contactInfo, experienceLevel } = req.body;
        const newPost = new TeamPost({
            teamName, hackathonName, rolesNeeded, description, contactInfo, experienceLevel, author: req.user.id
        });
        await newPost.save();
        
        // Track activity
        await trackActivity(req.user.id, 'post', 30);

        res.status(201).json(newPost);
    } catch (err) {
        console.error(err);
        res.status(500).send('Server Error');
    }
};

exports.getPosts = async (req, res) => {
    try {
        const { skill, hackathonName, experienceLevel } = req.query;
        let query = {};
        if (skill) query.rolesNeeded = { $in: [new RegExp(skill, 'i')] };
        if (hackathonName) query.hackathonName = new RegExp(hackathonName, 'i');
        if (experienceLevel) query.experienceLevel = experienceLevel;

        const posts = await TeamPost.find(query).populate('author', 'name skills').sort({ createdAt: -1 });
        res.json(posts);
    } catch (err) {
        console.error(err);
        res.status(500).send('Server Error');
    }
};

exports.requestToJoin = async (req, res) => {
    try {
        const postId = req.params.id;
        const post = await TeamPost.findById(postId);
        if (!post) return res.status(404).json({ message: 'Post not found' });

        const alreadyRequested = post.requests.find(r => r.user.toString() === req.user.id);
        if (alreadyRequested) return res.status(400).json({ message: 'Request already sent' });

        post.requests.push({ user: req.user.id });
        await post.save();

        res.json({ message: 'Requested to join successfully', post });
    } catch (err) {
        console.error(err);
        res.status(500).send('Server Error');
    }
};

exports.respondToJoinRequest = async (req, res) => {
    try {
        const { status } = req.body; // 'accepted' or 'rejected'
        if (!['accepted', 'rejected'].includes(status)) {
            return res.status(400).json({ message: 'Invalid status' });
        }

        const post = await TeamPost.findById(req.params.id);
        if (!post) return res.status(404).json({ message: 'Post not found' });
        if (post.author.toString() !== req.user.id) {
            return res.status(401).json({ message: 'Only author can respond to requests' });
        }

        const request = post.requests.find(r => r.user.toString() === req.params.requestId);
        if (!request) return res.status(404).json({ message: 'Request not found' });

        request.status = status;
        await post.save();
        res.json({ message: `Request ${status} successfully`, post });
    } catch (err) {
        console.error(err);
        res.status(500).send('Server Error');
    }
};

exports.getMyTeams = async (req, res) => {
    try {
        // Find posts authored by user or where user is an accepted team member
        const teams = await TeamPost.find({
            $or: [
                { author: req.user.id },
                { 'requests.user': req.user.id, 'requests.status': 'accepted' }
            ]
        }).populate('author', 'name email').populate('requests.user', 'name email');
        res.json(teams);
    } catch (err) {
        console.error(err);
        res.status(500).send('Server Error');
    }
};

exports.deletePost = async (req, res) => {
    try {
        const post = await TeamPost.findById(req.params.id);
        if (!post) {
            return res.status(404).json({ message: 'Post not found' });
        }

        // Check ownership
        if (post.author.toString() !== req.user.id) {
            return res.status(401).json({ message: 'User not authorized to delete this post' });
        }

        await TeamPost.findByIdAndDelete(req.params.id);
        res.json({ message: 'Post removed successfully' });
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};

const Event = require('../models/Event');
const User = require('../models/User');
const Registration = require('../models/Registration');
const { trackActivity } = require('../utils/activityTracker');
const QRCode = require('qrcode');
const crypto = require('crypto');

exports.createEvent = async (req, res) => {
    try {
        if (req.user.role !== 'admin') {
            return res.status(403).json({ message: 'Admin access required' });
        }
        const { title, description, date, location } = req.body;
        const newEvent = new Event({
            title, description, date, location, createdBy: req.user.id
        });
        await newEvent.save();
        res.status(201).json(newEvent);
    } catch (err) {
        console.error(err);
        res.status(500).send('Server Error');
    }
};

exports.getEvents = async (req, res) => {
    try {
        const events = await Event.find().sort({ date: 1 });
        res.json(events);
    } catch (err) {
        console.error(err);
        res.status(500).send('Server Error');
    }
};

exports.registerEvent = async (req, res) => {
    try {
        console.log("REGISTRATION_REQUEST:", req.body);

        // Step 1: Validate required fields before database insert
        const event_id = req.params.id || req.body.event_id;
        const { user_id, phone_number, year_of_study } = req.body;

        if (!user_id || !event_id || !year_of_study) {
            console.error('[FORM_VALIDATION_ERROR] Missing:', { user_id, event_id, year_of_study });
            return res.status(400).json({ 
                success: false, 
                message: 'Missing required registration data' 
            });
        }

        const event = await Event.findById(event_id);
        if (!event) {
             console.error('[FORM_VALIDATION_ERROR] Event not found:', event_id);
             return res.status(404).json({ 
                 success: false, 
                 message: 'Event not found' 
             });
        }

        const user = await User.findById(user_id);
        if (!user) {
             console.error('[FORM_VALIDATION_ERROR] User not found:', user_id);
             return res.status(404).json({ 
                 success: false, 
                 message: 'User not found' 
             });
        }

        // Check duplicate registration
        const existingRegistration = await Registration.findOne({ user_id: user._id, event_id: event._id });
        if (existingRegistration) {
            console.error('[DUPLICATE_REGISTRATION]', { user_id, event_id });
            return res.status(400).json({ 
                success: false, 
                message: 'You have already registered for this event.' 
            });
        }

        // Generate registration_id
        const registration_id = `REG-${crypto.randomBytes(4).toString('hex').toUpperCase()}`;

        // Step 2: Save registration in database
        console.log("DATABASE_INSERT_ATTEMPT");
        const newRegistration = new Registration({
            user_id: user._id,
            event_id: event._id,
            phone_number: phone_number || '',
            year_of_study,
            registration_id,
            qr_code_data: 'PENDING'
        });

        try {
            await newRegistration.save();
            console.log("DATABASE_INSERT_SUCCESS", registration_id);
            
            if (!event.registrations.includes(user_id)) {
                event.registrations.push(user_id);
                await event.save();
            }
            
            await trackActivity(user_id, 'event', 100);
        } catch (error) {
            console.error("REGISTER_EVENT_ERROR", error);
            return res.status(500).json({ 
                success: false, 
                message: 'Registration failed due to server error' 
            });
        }

        // Step 3: Generate QR code ticket (Local logic, no external API)
        try {
            const qrContent = `GFGHUB|${user._id}|${event._id}|${registration_id}`;
            const qr_code_data = await QRCode.toDataURL(qrContent);
            newRegistration.qr_code_data = qr_code_data;
            await newRegistration.save();
        } catch (qrErr) {
            console.error('QR_GENERATION_ERROR', qrErr);
            // Non-blocking failure as per requirements
        }

        // Step 4: Return success response to frontend
        return res.json({ 
            success: true,
            message: 'Registration successful', 
            registration_id: registration_id
        });

    } catch (err) {
        console.error('REGISTER_EVENT_ERROR', err);
        res.status(500).json({ 
            success: false, 
            message: 'Registration failed due to server error' 
        });
    }
};

exports.getRegistrationById = async (req, res) => {
    try {
        const { registration_id } = req.params;
        console.log('[SUCCESS_PAGE_FETCH]', registration_id);

        const registration = await Registration.findOne({ registration_id })
            .populate('event_id')
            .populate('user_id', 'name email');

        if (!registration) {
            console.error('[REGISTRATION_NOT_FOUND]', registration_id);
            return res.status(404).json({ message: 'Registration not found' });
        }

        res.json(registration);
    } catch (err) {
        console.error('[REGISTRATION_FETCH_ERROR]', err);
        res.status(500).json({ message: 'Server error while fetching registration data' });
    }
};

exports.getRecommendedEvents = async (req, res) => {
    try {
        const user = await User.findById(req.user.id);
        if (!user) return res.status(404).json({ message: 'User not found' });

        const events = await Event.find().sort({ date: 1 });
        
        const scoredEvents = events.map(event => {
            let score = 0;
            user.skills.forEach(skill => {
                if (event.title.toLowerCase().includes(skill.toLowerCase()) || 
                    event.description.toLowerCase().includes(skill.toLowerCase())) {
                    score += 10;
                }
            });
            return { ...event._doc, recommendationScore: score };
        });

        scoredEvents.sort((a, b) => b.recommendationScore - a.recommendationScore);
        res.json(scoredEvents.slice(0, 5));
    } catch (err) {
        console.error(err);
        res.status(500).send('Server Error');
    }
};

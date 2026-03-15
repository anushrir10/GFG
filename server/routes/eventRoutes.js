const express = require('express');
const router = express.Router();
const eventController = require('../controllers/eventController');
const authMiddleware = require('../middleware/authMiddleware');

router.post('/', authMiddleware, eventController.createEvent);
router.get('/', eventController.getEvents);
router.get('/recommended', authMiddleware, eventController.getRecommendedEvents);
router.post('/:id/register', authMiddleware, eventController.registerEvent);

router.get('/registrations/:registration_id', authMiddleware, eventController.getRegistrationById);

module.exports = router;

const express = require('express');
const router = express.Router();
const challengeController = require('../controllers/challengeController');
const authMiddleware = require('../middleware/authMiddleware');

router.post('/', authMiddleware, challengeController.createChallenge);
router.get('/', challengeController.getChallenges);
router.post('/:id/submit', authMiddleware, challengeController.submitChallenge);

module.exports = router;

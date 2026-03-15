const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');
const authMiddleware = require('../middleware/authMiddleware');

router.put('/profile', authMiddleware, userController.updateProfile);
router.get('/leaderboard', userController.getLeaderboard);
router.get('/network', userController.getSkillNetwork);
router.get('/all', userController.getAllUsers);
router.put('/avatar', authMiddleware, userController.updateAvatar);
router.put("/avatar", authMiddleware, updateAvatar);

module.exports = router;

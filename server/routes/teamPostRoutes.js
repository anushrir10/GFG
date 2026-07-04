const express = require('express');
const router = express.Router();
const teamPostController = require('../controllers/teamPostController');
const authMiddleware = require('../middleware/authMiddleware');

router.post('/', authMiddleware, teamPostController.createPost);
router.get('/', teamPostController.getPosts);
router.get('/my-teams', authMiddleware, teamPostController.getMyTeams);
router.post('/:id/request', authMiddleware, teamPostController.requestToJoin);
router.put('/:id/request/:requestId', authMiddleware, teamPostController.respondToJoinRequest);
router.delete('/:id', authMiddleware, teamPostController.deletePost);

module.exports = router;

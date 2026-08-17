const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');

router.get('/featured', userController.getFeaturedBuilders);
router.get('/underrated', userController.getUnderratedBuilders);
router.get('/', userController.getAllBuilders);
router.get('/:username', userController.getBuilderByUsername);
router.get('/:builderId/timeline', userController.getBuilderTimeline);

module.exports = router;

const express = require('express');
const router = express.Router();
const feedController = require('../controllers/feedController');

router.get('/featured-stories', feedController.getFeaturedStories);
router.get('/drops', feedController.getFounderDrops);
router.get('/discovery', feedController.getUnifiedDiscoveryFeed);

module.exports = router;

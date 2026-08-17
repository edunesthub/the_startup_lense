const express = require('express');
const router = express.Router();
const startupController = require('../controllers/startupController');

router.get('/featured', startupController.getFeaturedStartups);
router.get('/', startupController.getAllStartups);
router.get('/:slug', startupController.getStartupBySlug);

module.exports = router;

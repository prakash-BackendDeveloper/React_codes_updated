const express = require('express');
const router = express.Router();
const { getDashboard } = require('../controllers/analyticsController');

// GET /api/analytics/dashboard
router.get('/dashboard', getDashboard);

module.exports = router;
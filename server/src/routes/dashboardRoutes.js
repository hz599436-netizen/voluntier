const express = require('express');
const router = express.Router();
const controller = require('../controllers/dashboardController');
const authMiddleware = require('../middleware/authMiddleware');
const requireRole = require('../middleware/roleMiddleware');

router.get('/', authMiddleware, requireRole('admin', 'organization'), controller.getImpactStats);

module.exports = router;
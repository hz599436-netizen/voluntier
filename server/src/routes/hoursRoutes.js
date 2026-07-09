const express = require('express');
const router = express.Router();
const controller = require('../controllers/hoursController');
const authMiddleware = require('../middleware/authMiddleware');
const requireRole = require('../middleware/roleMiddleware');

router.post('/', authMiddleware, requireRole('volunteer'), controller.logHours);
router.put('/:id/verify', authMiddleware, requireRole('organization', 'admin'), controller.verifyHours);
router.get('/mine/total', authMiddleware, requireRole('volunteer'), controller.myTotalHours);
router.get('/pending', authMiddleware, requireRole('organization'), controller.pendingForOrg);

module.exports = router;
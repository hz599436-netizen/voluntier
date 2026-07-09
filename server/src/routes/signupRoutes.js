const express = require('express');
const router = express.Router();
const controller = require('../controllers/signupController');
const authMiddleware = require('../middleware/authMiddleware');
const requireRole = require('../middleware/roleMiddleware');

router.post('/', authMiddleware, requireRole('volunteer'), controller.createSignup);
router.put('/:id/cancel', authMiddleware, requireRole('volunteer'), controller.cancelSignup);
router.get('/mine', authMiddleware, requireRole('volunteer'), controller.myShifts);
router.get('/opportunity/:opportunityId', authMiddleware, requireRole('organization', 'admin'), controller.opportunitySignups);

module.exports = router;

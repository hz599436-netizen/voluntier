const express = require('express');
const router = express.Router();
const { body } = require('express-validator');
const controller = require('../controllers/opportunityController');
const authMiddleware = require('../middleware/authMiddleware');
const requireRole = require('../middleware/roleMiddleware');
const validate = require('../middleware/validate');

router.get('/', controller.listOpportunities);
router.get('/:id', controller.getOpportunity);

router.post(
  '/',
  authMiddleware,
  requireRole('organization'),
  [
    body('title').notEmpty(),
    body('description').notEmpty(),
    body('startTime').isISO8601().withMessage('startTime must be a valid date.'),
    body('endTime').isISO8601().withMessage('endTime must be a valid date.'),
    body('capacity').optional().isInt({ min: 1 }),
  ],
  validate,
  controller.createOpportunity
);

router.put('/:id', authMiddleware, requireRole('organization'), controller.updateOpportunity);
router.delete('/:id', authMiddleware, requireRole('organization'), controller.deleteOpportunity);

module.exports = router;
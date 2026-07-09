const express = require('express');
const router = express.Router();
const { body } = require('express-validator');
const authController = require('../controllers/authController');
const authMiddleware = require('../middleware/authMiddleware');
const validate = require('../middleware/validate');

router.post(
  '/register',
  [
    body('email').isEmail().withMessage('Must be a valid email.'),
    body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters.'),
    body('firstName').notEmpty().withMessage('First name is required.'),
    body('role').isIn(['admin', 'organization', 'volunteer']).withMessage('Invalid role.'),
  ],
  validate,
  authController.register
);

router.post(
  '/login',
  [
    body('email').isEmail().withMessage('Must be a valid email.'),
    body('password').notEmpty().withMessage('Password is required.'),
  ],
  validate,
  authController.login
);

router.get('/me', authMiddleware, authController.getMe);

module.exports = router;
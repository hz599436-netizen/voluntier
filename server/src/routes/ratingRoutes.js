const express = require('express');
const router = express.Router();
const controller = require('../controllers/ratingController');
const authMiddleware = require('../middleware/authMiddleware');

router.post('/', authMiddleware, controller.createRating);
router.get('/user/:uid', controller.getUserRating);

module.exports = router;
const ratingModel = require('../models/ratingModel');

async function createRating(req, res) {
  try {
    const { signupId, ratedUser, score, comment } = req.body;
    if (!signupId || !ratedUser || !score) {
      return res.status(400).json({ message: 'signupId, ratedUser, and score are required.' });
    }
    if (score < 1 || score > 5) {
      return res.status(400).json({ message: 'score must be between 1 and 5.' });
    }
    const rating = await ratingModel.createRating({
      signupId, ratedBy: req.user.uid, ratedUser, score, comment,
    });
    res.status(201).json(rating);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error creating rating.' });
  }
}

async function getUserRating(req, res) {
  try {
    const avg = await ratingModel.averageRatingForUser(req.params.uid);
    res.json(avg);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error.' });
  }
}

module.exports = { createRating, getUserRating };
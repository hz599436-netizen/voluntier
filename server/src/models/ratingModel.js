const pool = require('../config/db');

async function createRating({ signupId, ratedBy, ratedUser, score, comment }) {
  const result = await pool.query(
    `INSERT INTO ratings (signup_id, rated_by, rated_user, score, comment)
     VALUES ($1,$2,$3,$4,$5) RETURNING *`,
    [signupId, ratedBy, ratedUser, score, comment]
  );
  return result.rows[0];
}

async function averageRatingForUser(uid) {
  const result = await pool.query(
    `SELECT ROUND(AVG(score)::numeric, 2) AS average_score, COUNT(*) AS rating_count
     FROM ratings WHERE rated_user = $1`,
    [uid]
  );
  return result.rows[0];
}

module.exports = { createRating, averageRatingForUser };
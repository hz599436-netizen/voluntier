const pool = require('../config/db');

async function getImpactStats(req, res) {
  try {
    const totalHours = await pool.query(
      `SELECT COALESCE(SUM(hours_logged), 0) AS total_hours FROM hours_log WHERE verified = true`
    );

    const hoursByCategory = await pool.query(
      `SELECT o.category, COALESCE(SUM(h.hours_logged), 0) AS hours
       FROM hours_log h
       JOIN signups s ON h.signup_id = s.sid
       JOIN opportunities o ON s.opportunity_id = o.oid
       WHERE h.verified = true
       GROUP BY o.category
       ORDER BY hours DESC`
    );

    const monthlyTrend = await pool.query(
      `SELECT TO_CHAR(h.logged_at, 'YYYY-MM') AS month, COALESCE(SUM(h.hours_logged), 0) AS hours
       FROM hours_log h
       WHERE h.verified = true
       GROUP BY month
       ORDER BY month ASC`
    );

    const topVolunteers = await pool.query(
      `SELECT u.uid, u.first_name, u.last_name, COALESCE(SUM(h.hours_logged), 0) AS hours
       FROM hours_log h
       JOIN signups s ON h.signup_id = s.sid
       JOIN users u ON s.volunteer_id = u.uid
       WHERE h.verified = true
       GROUP BY u.uid, u.first_name, u.last_name
       ORDER BY hours DESC
       LIMIT 5`
    );

    const opportunityCount = await pool.query(`SELECT COUNT(*) AS total_opportunities FROM opportunities`);

    res.json({
      totalVerifiedHours: parseFloat(totalHours.rows[0].total_hours),
      hoursByCategory: hoursByCategory.rows,
      monthlyTrend: monthlyTrend.rows,
      topVolunteers: topVolunteers.rows,
      totalOpportunities: parseInt(opportunityCount.rows[0].total_opportunities, 10),
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error building dashboard.' });
  }
}

module.exports = { getImpactStats };
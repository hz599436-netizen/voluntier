const pool = require('../config/db');

async function logHours(signupId, hoursLogged) {
  const result = await pool.query(
    `INSERT INTO hours_log (signup_id, hours_logged) VALUES ($1, $2) RETURNING *`,
    [signupId, hoursLogged]
  );
  return result.rows[0];
}

async function verifyHours(hoursId, verifierUid) {
  const result = await pool.query(
    `UPDATE hours_log SET verified = true, verified_by = $1 WHERE hid = $2 RETURNING *`,
    [verifierUid, hoursId]
  );
  return result.rows[0];
}

async function totalVerifiedHoursForVolunteer(volunteerId) {
  const result = await pool.query(
    `SELECT COALESCE(SUM(h.hours_logged), 0) AS total_hours
     FROM hours_log h
     JOIN signups s ON h.signup_id = s.sid
     WHERE s.volunteer_id = $1 AND h.verified = true`,
    [volunteerId]
  );
  return parseFloat(result.rows[0].total_hours);
}

async function pendingVerificationForOrg(orgId) {
  const result = await pool.query(
    `SELECT h.*, u.first_name, u.last_name, o.title
     FROM hours_log h
     JOIN signups s ON h.signup_id = s.sid
     JOIN opportunities o ON s.opportunity_id = o.oid
     JOIN users u ON s.volunteer_id = u.uid
     WHERE o.org_id = $1 AND h.verified = false
     ORDER BY h.logged_at ASC`,
    [orgId]
  );
  return result.rows;
}

module.exports = { logHours, verifyHours, totalVerifiedHoursForVolunteer, pendingVerificationForOrg };
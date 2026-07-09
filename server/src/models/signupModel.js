const pool = require('../config/db');

async function signUp(opportunityId, volunteerId) {
  const client = await pool.connect();
  try {
    await client.query('BEGIN');

    const oppResult = await client.query(
      'SELECT capacity FROM opportunities WHERE oid = $1 FOR UPDATE',
      [opportunityId]
    );
    if (oppResult.rows.length === 0) {
      throw new Error('OPPORTUNITY_NOT_FOUND');
    }
    const capacity = oppResult.rows[0].capacity;

    const countResult = await client.query(
      `SELECT COUNT(*) FROM signups WHERE opportunity_id = $1 AND status = 'confirmed'`,
      [opportunityId]
    );
    const confirmedCount = parseInt(countResult.rows[0].count, 10);

    const status = confirmedCount < capacity ? 'confirmed' : 'waitlisted';

    const insertResult = await client.query(
      `INSERT INTO signups (opportunity_id, volunteer_id, status)
       VALUES ($1, $2, $3)
       RETURNING *`,
      [opportunityId, volunteerId, status]
    );

    await client.query('COMMIT');
    return insertResult.rows[0];
  } catch (err) {
    await client.query('ROLLBACK');
    throw err;
  } finally {
    client.release();
  }
}

async function cancelSignup(signupId, volunteerId) {
  const client = await pool.connect();
  try {
    await client.query('BEGIN');

    const cancelled = await client.query(
      `UPDATE signups SET status = 'cancelled' WHERE sid = $1 AND volunteer_id = $2 RETURNING *`,
      [signupId, volunteerId]
    );
    if (cancelled.rows.length === 0) {
      throw new Error('SIGNUP_NOT_FOUND');
    }

    const oppId = cancelled.rows[0].opportunity_id;
    await client.query(
      `UPDATE signups SET status = 'confirmed'
       WHERE sid = (
         SELECT sid FROM signups
         WHERE opportunity_id = $1 AND status = 'waitlisted'
         ORDER BY signed_up_at ASC
         LIMIT 1
       )`,
      [oppId]
    );

    await client.query('COMMIT');
    return cancelled.rows[0];
  } catch (err) {
    await client.query('ROLLBACK');
    throw err;
  } finally {
    client.release();
  }
}

async function findByVolunteer(volunteerId) {
  const result = await pool.query(
    `SELECT s.*, o.title, o.start_time, o.end_time, o.category
     FROM signups s
     JOIN opportunities o ON s.opportunity_id = o.oid
     WHERE s.volunteer_id = $1
     ORDER BY o.start_time DESC`,
    [volunteerId]
  );
  return result.rows;
}

async function findByOpportunity(opportunityId) {
  const result = await pool.query(
    `SELECT s.*, u.first_name, u.last_name, u.email
     FROM signups s
     JOIN users u ON s.volunteer_id = u.uid
     WHERE s.opportunity_id = $1
     ORDER BY s.signed_up_at ASC`,
    [opportunityId]
  );
  return result.rows;
}

module.exports = { signUp, cancelSignup, findByVolunteer, findByOpportunity };
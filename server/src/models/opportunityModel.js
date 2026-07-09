const pool = require('../config/db');

async function findAll({ category, postalCode, fromDate } = {}) {
  const conditions = [];
  const values = [];

  if (category) {
    values.push(category);
    conditions.push(`category = $${values.length}`);
  }
  if (postalCode) {
    values.push(postalCode);
    conditions.push(`postal_code = $${values.length}`);
  }
  if (fromDate) {
    values.push(fromDate);
    conditions.push(`start_time >= $${values.length}`);
  }

  const whereClause = conditions.length ? `WHERE ${conditions.join(' AND ')}` : '';

  const result = await pool.query(
    `SELECT o.*, u.first_name AS org_name,
            (SELECT COUNT(*) FROM signups s WHERE s.opportunity_id = o.oid AND s.status = 'confirmed') AS confirmed_count
     FROM opportunities o
     JOIN users u ON o.org_id = u.uid
     ${whereClause}
     ORDER BY o.start_time ASC`,
    values
  );
  return result.rows;
}

async function findById(oid) {
  const result = await pool.query(
    `SELECT o.*, u.first_name AS org_name
     FROM opportunities o
     JOIN users u ON o.org_id = u.uid
     WHERE o.oid = $1`,
    [oid]
  );
  return result.rows[0];
}

async function create({ orgId, title, description, address, postalCode, category, requiredSkills, capacity, startTime, endTime, isRecurring }) {
  const result = await pool.query(
    `INSERT INTO opportunities
       (org_id, title, description, address, postal_code, category, required_skills, capacity, start_time, end_time, is_recurring)
     VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11)
     RETURNING *`,
    [orgId, title, description, address, postalCode, category, requiredSkills, capacity, startTime, endTime, isRecurring || false]
  );
  return result.rows[0];
}

async function update(oid, orgId, fields) {
  const result = await pool.query(
    `UPDATE opportunities
     SET title = $1, description = $2, address = $3, postal_code = $4, category = $5,
         required_skills = $6, capacity = $7, start_time = $8, end_time = $9
     WHERE oid = $10 AND org_id = $11
     RETURNING *`,
    [fields.title, fields.description, fields.address, fields.postalCode, fields.category,
     fields.requiredSkills, fields.capacity, fields.startTime, fields.endTime, oid, orgId]
  );
  return result.rows[0];
}

async function remove(oid, orgId) {
  const result = await pool.query(
    'DELETE FROM opportunities WHERE oid = $1 AND org_id = $2 RETURNING *',
    [oid, orgId]
  );
  return result.rows[0];
}

module.exports = { findAll, findById, create, update, remove };
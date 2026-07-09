const pool = require('../config/db');

async function findByEmail(email) {
  const result = await pool.query('SELECT * FROM users WHERE email = $1', [email]);
  return result.rows[0];
}

async function findById(uid) {
  const result = await pool.query(
    'SELECT uid, first_name, last_name, email, role, postal_code, approved, created_at FROM users WHERE uid = $1',
    [uid]
  );
  return result.rows[0];
}

async function createUser({ firstName, lastName, email, hashedPassword, role, postalCode }) {
  const result = await pool.query(
    `INSERT INTO users (first_name, last_name, email, password, role, postal_code)
     VALUES ($1, $2, $3, $4, $5, $6)
     RETURNING uid, first_name, last_name, email, role, postal_code, approved, created_at`,
    [firstName, lastName, email, hashedPassword, role, postalCode]
  );
  return result.rows[0];
}

async function approveOrganization(uid) {
  const result = await pool.query(
    `UPDATE users SET approved = true WHERE uid = $1 AND role = 'organization' RETURNING *`,
    [uid]
  );
  return result.rows[0];
}

async function listByRole(role) {
  const result = await pool.query(
    'SELECT uid, first_name, last_name, email, postal_code, approved FROM users WHERE role = $1',
    [role]
  );
  return result.rows;
}

module.exports = { findByEmail, findById, createUser, approveOrganization, listByRole };
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const userModel = require('../models/userModel');

const SALT_ROUNDS = 10;

function signToken(user) {
  return jwt.sign(
    { uid: user.uid, role: user.role },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRES_IN || '2h' }
  );
}

async function register(req, res) {
  try {
    const { firstName, lastName, email, password, role, postalCode } = req.body;

    if (!firstName || !email || !password || !role) {
      return res.status(400).json({ message: 'firstName, email, password, and role are required.' });
    }
    if (!['admin', 'organization', 'volunteer'].includes(role)) {
      return res.status(400).json({ message: 'role must be admin, organization, or volunteer.' });
    }

    const existing = await userModel.findByEmail(email);
    if (existing) {
      return res.status(409).json({ message: 'An account with this email already exists.' });
    }

    const hashedPassword = await bcrypt.hash(password, SALT_ROUNDS);

    const newUser = await userModel.createUser({
      firstName, lastName, email, hashedPassword, role, postalCode,
    });

    const token = signToken(newUser);
    res.status(201).json({ message: 'Registered successfully', user: newUser, token });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error during registration.' });
  }
}

async function login(req, res) {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ message: 'email and password are required.' });
    }

    const user = await userModel.findByEmail(email);
    if (!user) {
      return res.status(401).json({ message: 'Invalid email or password.' });
    }

    const passwordMatches = await bcrypt.compare(password, user.password);
    if (!passwordMatches) {
      return res.status(401).json({ message: 'Invalid email or password.' });
    }

    if (user.role === 'organization' && !user.approved) {
      return res.status(403).json({ message: 'Your organization account is pending admin approval.' });
    }

    const token = signToken(user);
    delete user.password;
    res.json({ message: 'Login successful', user, token });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error during login.' });
  }
}

async function getMe(req, res) {
  try {
    const user = await userModel.findById(req.user.uid);
    if (!user) return res.status(404).json({ message: 'User not found.' });
    res.json(user);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error.' });
  }
}

module.exports = { register, login, getMe };
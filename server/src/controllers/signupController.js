const signupModel = require('../models/signupModel');

async function createSignup(req, res) {
  try {
    const { opportunityId } = req.body;
    if (!opportunityId) return res.status(400).json({ message: 'opportunityId is required.' });

    const signup = await signupModel.signUp(opportunityId, req.user.uid);
    res.status(201).json(signup);
  } catch (err) {
    if (err.message === 'OPPORTUNITY_NOT_FOUND') {
      return res.status(404).json({ message: 'Opportunity not found.' });
    }
    console.error(err);
    res.status(500).json({ message: 'Server error signing up.' });
  }
}

async function cancelSignup(req, res) {
  try {
    const result = await signupModel.cancelSignup(req.params.id, req.user.uid);
    res.json({ message: 'Signup cancelled', signup: result });
  } catch (err) {
    if (err.message === 'SIGNUP_NOT_FOUND') {
      return res.status(404).json({ message: 'Signup not found.' });
    }
    console.error(err);
    res.status(500).json({ message: 'Server error cancelling signup.' });
  }
}

async function myShifts(req, res) {
  try {
    const shifts = await signupModel.findByVolunteer(req.user.uid);
    res.json(shifts);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error.' });
  }
}

async function opportunitySignups(req, res) {
  try {
    const signups = await signupModel.findByOpportunity(req.params.opportunityId);
    res.json(signups);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error.' });
  }
}

module.exports = { createSignup, cancelSignup, myShifts, opportunitySignups };
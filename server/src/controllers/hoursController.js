const hoursModel = require('../models/hoursModel');

async function logHours(req, res) {
  try {
    const { signupId, hoursLogged } = req.body;
    if (!signupId || !hoursLogged) {
      return res.status(400).json({ message: 'signupId and hoursLogged are required.' });
    }
    const entry = await hoursModel.logHours(signupId, hoursLogged);
    res.status(201).json(entry);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error logging hours.' });
  }
}

async function verifyHours(req, res) {
  try {
    const entry = await hoursModel.verifyHours(req.params.id, req.user.uid);
    if (!entry) return res.status(404).json({ message: 'Hours entry not found.' });
    res.json(entry);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error verifying hours.' });
  }
}

async function myTotalHours(req, res) {
  try {
    const total = await hoursModel.totalVerifiedHoursForVolunteer(req.user.uid);
    res.json({ totalVerifiedHours: total });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error.' });
  }
}

async function pendingForOrg(req, res) {
  try {
    const pending = await hoursModel.pendingVerificationForOrg(req.user.uid);
    res.json(pending);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error.' });
  }
}

module.exports = { logHours, verifyHours, myTotalHours, pendingForOrg };
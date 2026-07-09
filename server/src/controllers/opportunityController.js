const opportunityModel = require('../models/opportunityModel');

async function listOpportunities(req, res) {
  try {
    const { category, postalCode, fromDate } = req.query;
    const opportunities = await opportunityModel.findAll({ category, postalCode, fromDate });
    res.json(opportunities);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error fetching opportunities.' });
  }
}

async function getOpportunity(req, res) {
  try {
    const opportunity = await opportunityModel.findById(req.params.id);
    if (!opportunity) return res.status(404).json({ message: 'Opportunity not found.' });
    res.json(opportunity);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error.' });
  }
}

async function createOpportunity(req, res) {
  try {
    const {
      title, description, address, postalCode, category,
      requiredSkills, capacity, startTime, endTime, isRecurring,
    } = req.body;

    if (!title || !description || !startTime || !endTime) {
      return res.status(400).json({ message: 'title, description, startTime, and endTime are required.' });
    }

    const opportunity = await opportunityModel.create({
      orgId: req.user.uid,
      title, description, address, postalCode, category,
      requiredSkills, capacity: capacity || 1, startTime, endTime, isRecurring,
    });
    res.status(201).json(opportunity);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error creating opportunity.' });
  }
}

async function updateOpportunity(req, res) {
  try {
    const updated = await opportunityModel.update(req.params.id, req.user.uid, req.body);
    if (!updated) {
      return res.status(404).json({ message: 'Opportunity not found or you do not own it.' });
    }
    res.json(updated);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error updating opportunity.' });
  }
}

async function deleteOpportunity(req, res) {
  try {
    const deleted = await opportunityModel.remove(req.params.id, req.user.uid);
    if (!deleted) {
      return res.status(404).json({ message: 'Opportunity not found or you do not own it.' });
    }
    res.json({ message: 'Deleted', opportunity: deleted });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error deleting opportunity.' });
  }
}

module.exports = { listOpportunities, getOpportunity, createOpportunity, updateOpportunity, deleteOpportunity };
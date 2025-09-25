const express = require('express');
const Complaint = require('../models/Complaint');
const { authenticate } = require('../middleware/auth');

const router = express.Router();

// Create complaint
router.post('/', authenticate, async (req, res, next) => {
  try {
    const { title, description, category, priority } = req.body;
    if (!title || !description || !category) return res.status(400).json({ error: 'Missing fields' });
    const complaint = await Complaint.create({
      title,
      description,
      category,
      priority: priority || 'Low',
      user: req.user.id,
    });
    res.status(201).json(complaint);
  } catch (err) {
    next(err);
  }
});

// Get current user's complaints
router.get('/mine', authenticate, async (req, res, next) => {
  try {
    const complaints = await Complaint.find({ user: req.user.id }).sort({ createdAt: -1 });
    res.json(complaints);
  } catch (err) {
    next(err);
  }
});

// Update a complaint (owner can update fields except status)
router.put('/:id', authenticate, async (req, res, next) => {
  try {
    const { id } = req.params;
    const { title, description, category, priority } = req.body;
    const complaint = await Complaint.findOneAndUpdate(
      { _id: id, user: req.user.id },
      { title, description, category, priority },
      { new: true }
    );
    if (!complaint) return res.status(404).json({ error: 'Complaint not found' });
    res.json(complaint);
  } catch (err) {
    next(err);
  }
});

// Delete a complaint (owner)
router.delete('/:id', authenticate, async (req, res, next) => {
  try {
    const { id } = req.params;
    const deleted = await Complaint.findOneAndDelete({ _id: id, user: req.user.id });
    if (!deleted) return res.status(404).json({ error: 'Complaint not found' });
    res.json({ success: true });
  } catch (err) {
    next(err);
  }
});

module.exports = router;



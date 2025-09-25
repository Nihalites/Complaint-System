const express = require('express');
const Complaint = require('../models/Complaint');
const { authenticate, requireAdmin } = require('../middleware/auth');

const router = express.Router();

// List all complaints
router.get('/complaints', authenticate, requireAdmin, async (req, res, next) => {
  try {
    const complaints = await Complaint.find({}).sort({ createdAt: -1 }).populate('user', 'name email');
    res.json(complaints);
  } catch (err) {
    next(err);
  }
});

// Update complaint status or assignment
router.put('/complaints/:id', authenticate, requireAdmin, async (req, res, next) => {
  try {
    const { id } = req.params;
    const { status, assignedTo } = req.body;
    const update = {};
    if (status) update.status = status;
    if (typeof assignedTo !== 'undefined') update.assignedTo = assignedTo;
    const complaint = await Complaint.findByIdAndUpdate(id, update, { new: true });
    if (!complaint) return res.status(404).json({ error: 'Complaint not found' });
    res.json(complaint);
  } catch (err) {
    next(err);
  }
});

// Dashboard counts
router.get('/dashboard', authenticate, requireAdmin, async (req, res, next) => {
  try {
    const [open, inProgress, resolved] = await Promise.all([
      Complaint.countDocuments({ status: 'Open' }),
      Complaint.countDocuments({ status: 'In Progress' }),
      Complaint.countDocuments({ status: 'Resolved' }),
    ]);
    res.json({ open, inProgress, resolved });
  } catch (err) {
    next(err);
  }
});

module.exports = router;



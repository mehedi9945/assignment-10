import express from 'express';
import TrainerApplication from '../models/TrainerApplication.js';
import User from '../models/User.js';
import Class from '../models/Class.js';
import Booking from '../models/Booking.js';
import { verifyToken, verifyRole, checkBlockedStatus } from '../middleware/auth.js';

const router = express.Router();

// User overview stats for Trainer Dashboard
router.get('/stats', verifyToken, verifyRole(['Trainer']), async (req, res) => {
  try {
    const totalClasses = await Class.countDocuments({ trainerId: req.user.id });
    const trainerClasses = await Class.find({ trainerId: req.user.id }).select('_id');
    const classIds = trainerClasses.map(c => c._id);
    const totalStudents = await Booking.countDocuments({ classId: { $in: classIds } });

    res.json({ totalClasses, totalStudents });
  } catch (error) {
    res.status(500).json({ message: 'Error fetching trainer stats', error: error.message });
  }
});

// User apply to become a trainer
router.post('/apply', verifyToken, checkBlockedStatus, async (req, res) => {
  try {
    const { experience, specialty, availableTime } = req.body;

    if (!experience || !specialty || !availableTime) {
      return res.status(400).json({ message: 'All fields are required' });
    }

    // Check if user already has pending application or is already trainer
    if (req.user.role === 'Trainer') {
      return res.status(400).json({ message: 'You are already an active Trainer' });
    }

    const existingApp = await TrainerApplication.findOne({ userId: req.user.id, status: 'Pending' });
    if (existingApp) {
      return res.status(400).json({ message: 'You already have a pending application' });
    }

    const application = await TrainerApplication.create({
      userId: req.user.id,
      userName: req.user.name,
      userEmail: req.user.email,
      userImage: req.user.image,
      experience: Number(experience),
      specialty,
      availableTime,
      status: 'Pending'
    });

    res.status(201).json({ message: 'Trainer application submitted successfully', application });
  } catch (error) {
    res.status(500).json({ message: 'Error submitting application', error: error.message });
  }
});

// Get user's own trainer application status & admin feedback
router.get('/application/my', verifyToken, async (req, res) => {
  try {
    const application = await TrainerApplication.findOne({ userId: req.user.id }).sort({ appliedAt: -1 });
    res.json(application || null);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching application', error: error.message });
  }
});

// Admin get all trainer applications (Pending ones first or all)
router.get('/applications', verifyToken, verifyRole(['Admin']), async (req, res) => {
  try {
    const applications = await TrainerApplication.find().sort({ appliedAt: -1 });
    res.json(applications);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching applications', error: error.message });
  }
});

// Admin approve or reject trainer application with feedback
router.patch('/applications/:id', verifyToken, verifyRole(['Admin']), async (req, res) => {
  try {
    const { status, adminFeedback } = req.body;
    if (!['Approved', 'Rejected'].includes(status)) {
      return res.status(400).json({ message: 'Invalid status' });
    }

    const application = await TrainerApplication.findById(req.params.id);
    if (!application) {
      return res.status(404).json({ message: 'Application not found' });
    }

    application.status = status;
    if (adminFeedback !== undefined) {
      application.adminFeedback = adminFeedback;
    }
    await application.save();

    // If approved, update user's role to Trainer
    if (status === 'Approved') {
      await User.findByIdAndUpdate(application.userId, { role: 'Trainer' });
    }

    res.json({ message: `Application ${status.toLowerCase()} successfully`, application });
  } catch (error) {
    res.status(500).json({ message: 'Error reviewing application', error: error.message });
  }
});

// Admin get active trainers list & demote functionality
router.get('/active', verifyToken, verifyRole(['Admin']), async (req, res) => {
  try {
    const trainers = await User.find({ role: 'Trainer' }).select('-passwordHash').sort({ createdAt: -1 });
    res.json(trainers);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching active trainers', error: error.message });
  }
});

export default router;

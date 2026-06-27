import express from 'express';
import Booking from '../models/Booking.js';
import Class from '../models/Class.js';
import { verifyToken, verifyRole, checkBlockedStatus } from '../middleware/auth.js';

const router = express.Router();

// Check if logged in user has already booked a specific class
router.get('/check/:classId', verifyToken, async (req, res) => {
  try {
    const existingBooking = await Booking.findOne({
      userId: req.user.id,
      classId: req.params.classId
    });

    res.json({ isBooked: !!existingBooking });
  } catch (error) {
    res.status(500).json({ message: 'Error checking booking status', error: error.message });
  }
});

// Confirm booking & payment
router.post('/confirm', verifyToken, checkBlockedStatus, async (req, res) => {
  try {
    const { classId, paymentIntentId } = req.body;

    if (!classId) {
      return res.status(400).json({ message: 'Class ID is required' });
    }

    const fitnessClass = await Class.findById(classId);
    if (!fitnessClass) {
      return res.status(404).json({ message: 'Class not found' });
    }

    // Double-check duplicate booking
    const existingBooking = await Booking.findOne({
      userId: req.user.id,
      classId
    });

    if (existingBooking) {
      return res.status(400).json({ message: 'You have already booked this class' });
    }

    const transactionId = paymentIntentId || `txn_mock_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`;

    const booking = await Booking.create({
      userId: req.user.id,
      userEmail: req.user.email,
      classId,
      classTitle: fitnessClass.title,
      trainerName: fitnessClass.trainerName,
      price: fitnessClass.price,
      transactionId
    });

    // Increment class booking count
    fitnessClass.bookingCount = (fitnessClass.bookingCount || 0) + 1;
    await fitnessClass.save();

    res.status(201).json({ message: 'Booking successful', booking });
  } catch (error) {
    res.status(500).json({ message: 'Error processing booking', error: error.message });
  }
});

// Get logged-in user's booked classes
router.get('/my', verifyToken, async (req, res) => {
  try {
    const bookings = await Booking.find({ userId: req.user.id })
      .populate('classId')
      .sort({ bookedAt: -1 });
    
    res.json(bookings);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching booked classes', error: error.message });
  }
});

// Trainer get attendee list for a class
router.get('/attendees/:classId', verifyToken, verifyRole(['Trainer', 'Admin']), async (req, res) => {
  try {
    const fitnessClass = await Class.findById(req.params.classId);
    if (!fitnessClass) {
      return res.status(404).json({ message: 'Class not found' });
    }

    if (req.user.role === 'Trainer' && fitnessClass.trainerId.toString() !== req.user.id) {
      return res.status(403).json({ message: 'Not authorized to view attendees for this class' });
    }

    const bookings = await Booking.find({ classId: req.params.classId }).populate('userId', 'name email image');
    res.json(bookings);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching attendees', error: error.message });
  }
});

// Admin get all payment transactions history
router.get('/transactions', verifyToken, verifyRole(['Admin']), async (req, res) => {
  try {
    const transactions = await Booking.find()
      .select('userEmail price bookedAt transactionId classTitle')
      .sort({ bookedAt: -1 });
    
    res.json(transactions);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching transactions', error: error.message });
  }
});

export default router;

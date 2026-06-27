import express from 'express';
import User from '../models/User.js';
import Class from '../models/Class.js';
import Booking from '../models/Booking.js';
import { verifyToken, verifyRole } from '../middleware/auth.js';

const router = express.Router();

// High level platform stats for Admin overview dashboard
router.get('/stats', verifyToken, verifyRole(['Admin']), async (req, res) => {
  try {
    const totalUsers = await User.countDocuments();
    const totalClasses = await Class.countDocuments();
    const totalBookings = await Booking.countDocuments();
    
    const userRoles = await User.aggregate([
      { $group: { _id: '$role', count: { $sum: 1 } } }
    ]);

    const bookings = await Booking.find().select('price bookedAt');
    const totalRevenue = bookings.reduce((sum, b) => sum + b.price, 0);

    res.json({
      totalUsers,
      totalClasses,
      totalBookings,
      totalRevenue,
      userRoles
    });
  } catch (error) {
    res.status(500).json({ message: 'Error fetching admin stats', error: error.message });
  }
});

// Admin get all registered users
router.get('/all', verifyToken, verifyRole(['Admin']), async (req, res) => {
  try {
    const users = await User.find().select('-passwordHash').sort({ createdAt: -1 });
    res.json(users);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching users', error: error.message });
  }
});

// Admin block or unblock user (Soft block toggle)
router.patch('/:id/status', verifyToken, verifyRole(['Admin']), async (req, res) => {
  try {
    const { status } = req.body;
    if (!['Active', 'Blocked'].includes(status)) {
      return res.status(400).json({ message: 'Invalid status value' });
    }

    const user = await User.findById(req.params.id);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    user.status = status;
    await user.save();

    res.json({ message: `User status updated to ${status}`, user });
  } catch (error) {
    res.status(500).json({ message: 'Error updating user status', error: error.message });
  }
});

// Admin make admin or change role
router.patch('/:id/role', verifyToken, verifyRole(['Admin']), async (req, res) => {
  try {
    const { role } = req.body;
    if (!['User', 'Trainer', 'Admin'].includes(role)) {
      return res.status(400).json({ message: 'Invalid role' });
    }

    const user = await User.findById(req.params.id);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    user.role = role;
    await user.save();

    res.json({ message: `User role updated to ${role}`, user });
  } catch (error) {
    res.status(500).json({ message: 'Error updating user role', error: error.message });
  }
});

export default router;

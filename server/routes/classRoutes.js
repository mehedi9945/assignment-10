import express from 'express';
import Class from '../models/Class.js';
import { verifyToken, verifyRole, checkBlockedStatus } from '../middleware/auth.js';

const router = express.Router();

// Get approved classes with search ($regex), category filter ($in), and pagination
router.get('/', async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 6;
    const search = req.query.search || '';
    const category = req.query.category || '';

    const query = { status: 'Approved' };

    // Search by class title using MongoDB $regex
    if (search.trim()) {
      query.title = { $regex: search.trim(), $options: 'i' };
    }

    // Filter by category using MongoDB $in
    if (category.trim() && category !== 'All') {
      const categoriesList = category.split(',').map(c => c.trim());
      query.category = { $in: categoriesList };
    }

    const totalClasses = await Class.countDocuments(query);
    const totalPages = Math.ceil(totalClasses / limit) || 1;

    const classes = await Class.find(query)
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(limit);

    res.json({
      classes,
      currentPage: page,
      totalPages,
      totalClasses
    });
  } catch (error) {
    res.status(500).json({ message: 'Error fetching classes', error: error.message });
  }
});

// Featured classes based on booking count (for homepage dynamic section 1)
router.get('/featured', async (req, res) => {
  try {
    const featuredClasses = await Class.find({ status: 'Approved' })
      .sort({ bookingCount: -1, createdAt: -1 })
      .limit(6);
    res.json(featuredClasses);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching featured classes', error: error.message });
  }
});

// Admin get all classes
router.get('/admin/all', verifyToken, verifyRole(['Admin']), async (req, res) => {
  try {
    const classes = await Class.find().sort({ createdAt: -1 });
    res.json(classes);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching all classes for admin', error: error.message });
  }
});

// Trainer get own created classes
router.get('/trainer/my', verifyToken, verifyRole(['Trainer']), async (req, res) => {
  try {
    const classes = await Class.find({ trainerId: req.user.id }).sort({ createdAt: -1 });
    res.json(classes);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching trainer classes', error: error.message });
  }
});

// Get single class details by ID
router.get('/:id', async (req, res) => {
  try {
    const fitnessClass = await Class.findById(req.params.id);
    if (!fitnessClass) {
      return res.status(404).json({ message: 'Class not found' });
    }
    res.json(fitnessClass);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching class details', error: error.message });
  }
});

// Trainer add new class (default status "Pending")
router.post('/', verifyToken, verifyRole(['Trainer']), checkBlockedStatus, async (req, res) => {
  try {
    const { title, image, category, difficulty, duration, schedule, price, description } = req.body;

    if (!title || !image || !category || !difficulty || !duration || !schedule || !price || !description) {
      return res.status(400).json({ message: 'All fields are required' });
    }

    const newClass = await Class.create({
      title,
      image,
      category,
      difficulty,
      duration,
      schedule,
      price: Number(price),
      description,
      trainerId: req.user.id,
      trainerName: req.user.name,
      status: 'Pending'
    });

    res.status(201).json({ message: 'Class created successfully and pending admin approval', fitnessClass: newClass });
  } catch (error) {
    res.status(500).json({ message: 'Error creating class', error: error.message });
  }
});

// Trainer update class
router.put('/:id', verifyToken, verifyRole(['Trainer']), checkBlockedStatus, async (req, res) => {
  try {
    const fitnessClass = await Class.findById(req.params.id);
    if (!fitnessClass) {
      return res.status(404).json({ message: 'Class not found' });
    }

    if (fitnessClass.trainerId.toString() !== req.user.id) {
      return res.status(403).json({ message: 'Not authorized to update this class' });
    }

    Object.assign(fitnessClass, req.body);
    await fitnessClass.save();

    res.json({ message: 'Class updated successfully', fitnessClass });
  } catch (error) {
    res.status(500).json({ message: 'Error updating class', error: error.message });
  }
});

// Trainer / Admin delete class
router.delete('/:id', verifyToken, verifyRole(['Trainer', 'Admin']), checkBlockedStatus, async (req, res) => {
  try {
    const fitnessClass = await Class.findById(req.params.id);
    if (!fitnessClass) {
      return res.status(404).json({ message: 'Class not found' });
    }

    if (req.user.role === 'Trainer' && fitnessClass.trainerId.toString() !== req.user.id) {
      return res.status(403).json({ message: 'Not authorized to delete this class' });
    }

    await Class.findByIdAndDelete(req.params.id);
    res.json({ message: 'Class deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Error deleting class', error: error.message });
  }
});

// Admin approve or reject class
router.patch('/:id/status', verifyToken, verifyRole(['Admin']), async (req, res) => {
  try {
    const { status } = req.body;
    if (!['Approved', 'Rejected'].includes(status)) {
      return res.status(400).json({ message: 'Invalid status' });
    }

    const fitnessClass = await Class.findById(req.params.id);
    if (!fitnessClass) {
      return res.status(404).json({ message: 'Class not found' });
    }

    fitnessClass.status = status;
    await fitnessClass.save();

    res.json({ message: `Class status updated to ${status}`, fitnessClass });
  } catch (error) {
    res.status(500).json({ message: 'Error updating class status', error: error.message });
  }
});

export default router;

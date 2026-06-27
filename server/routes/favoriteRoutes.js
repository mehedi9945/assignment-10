import express from 'express';
import Favorite from '../models/Favorite.js';
import { verifyToken } from '../middleware/auth.js';

const router = express.Router();

// Check if class is in user's favorites
router.get('/check/:classId', verifyToken, async (req, res) => {
  try {
    const favorite = await Favorite.findOne({
      userId: req.user.id,
      classId: req.params.classId
    });
    res.json({ isFavorite: !!favorite });
  } catch (error) {
    res.status(500).json({ message: 'Error checking favorite status', error: error.message });
  }
});

// Toggle favorite status (Add if not present, remove if present)
router.post('/toggle/:classId', verifyToken, async (req, res) => {
  try {
    const existing = await Favorite.findOne({
      userId: req.user.id,
      classId: req.params.classId
    });

    if (existing) {
      await Favorite.findByIdAndDelete(existing._id);
      return res.json({ isFavorite: false, message: 'Removed from favorites' });
    } else {
      await Favorite.create({
        userId: req.user.id,
        classId: req.params.classId
      });
      return res.json({ isFavorite: true, message: 'Successfully added to your favorites!' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Error toggling favorite', error: error.message });
  }
});

// Get user's favorite classes list
router.get('/my', verifyToken, async (req, res) => {
  try {
    const favorites = await Favorite.find({ userId: req.user.id })
      .populate('classId')
      .sort({ createdAt: -1 });
    
    // Filter out any null classId if class was deleted
    const validFavorites = favorites.filter(f => f.classId !== null);
    res.json(validFavorites);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching favorite classes', error: error.message });
  }
});

// Remove favorite class
router.delete('/:classId', verifyToken, async (req, res) => {
  try {
    await Favorite.findOneAndDelete({
      userId: req.user.id,
      classId: req.params.classId
    });
    res.json({ message: 'Removed from favorites successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Error removing favorite', error: error.message });
  }
});

export default router;

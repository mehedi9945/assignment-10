import express from 'express';
import ForumPost from '../models/ForumPost.js';
import { verifyToken, verifyRole, checkBlockedStatus } from '../middleware/auth.js';

const router = express.Router();

// Get forum posts with server-side pagination
router.get('/', async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 6;

    const totalPosts = await ForumPost.countDocuments();
    const totalPages = Math.ceil(totalPosts / limit) || 1;

    const posts = await ForumPost.find()
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(limit);

    res.json({
      posts,
      currentPage: page,
      totalPages,
      totalPosts
    });
  } catch (error) {
    res.status(500).json({ message: 'Error fetching forum posts', error: error.message });
  }
});

// Latest forum posts for Homepage Dynamic Section 2 (3-4 posts)
router.get('/latest', async (req, res) => {
  try {
    const latestPosts = await ForumPost.find()
      .sort({ createdAt: -1 })
      .limit(4);
    res.json(latestPosts);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching latest forum posts', error: error.message });
  }
});

// Trainer / Admin get own forum posts
router.get('/trainer/my', verifyToken, verifyRole(['Trainer', 'Admin']), async (req, res) => {
  try {
    const posts = await ForumPost.find({ authorId: req.user.id }).sort({ createdAt: -1 });
    res.json(posts);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching author posts', error: error.message });
  }
});

// Get post details by ID
router.get('/:id', async (req, res) => {
  try {
    const post = await ForumPost.findById(req.params.id);
    if (!post) {
      return res.status(404).json({ message: 'Forum post not found' });
    }
    res.json(post);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching forum post details', error: error.message });
  }
});

// Trainer / Admin create forum post
router.post('/', verifyToken, verifyRole(['Trainer', 'Admin']), checkBlockedStatus, async (req, res) => {
  try {
    const { title, image, description } = req.body;

    if (!title || !image || !description) {
      return res.status(400).json({ message: 'Title, image, and description are required' });
    }

    const post = await ForumPost.create({
      title,
      image,
      description,
      authorId: req.user.id,
      authorName: req.user.name,
      authorRole: req.user.role
    });

    res.status(201).json({ message: 'Forum post published successfully', post });
  } catch (error) {
    res.status(500).json({ message: 'Error creating forum post', error: error.message });
  }
});

// Admin / Author delete post
router.delete('/:id', verifyToken, verifyRole(['Trainer', 'Admin']), checkBlockedStatus, async (req, res) => {
  try {
    const post = await ForumPost.findById(req.params.id);
    if (!post) {
      return res.status(404).json({ message: 'Post not found' });
    }

    if (req.user.role !== 'Admin' && post.authorId.toString() !== req.user.id) {
      return res.status(403).json({ message: 'Not authorized to delete this post' });
    }

    await ForumPost.findByIdAndDelete(req.params.id);
    res.json({ message: 'Forum post deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Error deleting forum post', error: error.message });
  }
});

// Like / Dislike toggle for authenticated users
router.patch('/:id/vote', verifyToken, checkBlockedStatus, async (req, res) => {
  try {
    const { type } = req.body; // 'like' or 'dislike'
    if (!['like', 'dislike'].includes(type)) {
      return res.status(400).json({ message: 'Invalid vote type' });
    }

    const post = await ForumPost.findById(req.params.id);
    if (!post) {
      return res.status(404).json({ message: 'Post not found' });
    }

    const userId = req.user.id;
    const likedIndex = post.likes.indexOf(userId);
    const dislikedIndex = post.dislikes.indexOf(userId);

    if (type === 'like') {
      if (likedIndex > -1) {
        // Already liked -> toggle off
        post.likes.splice(likedIndex, 1);
      } else {
        // Add like and remove dislike if present
        post.likes.push(userId);
        if (dislikedIndex > -1) post.dislikes.splice(dislikedIndex, 1);
      }
    } else {
      if (dislikedIndex > -1) {
        // Already disliked -> toggle off
        post.dislikes.splice(dislikedIndex, 1);
      } else {
        // Add dislike and remove like if present
        post.dislikes.push(userId);
        if (likedIndex > -1) post.likes.splice(likedIndex, 1);
      }
    }

    await post.save();
    res.json({ message: 'Vote updated successfully', post });
  } catch (error) {
    res.status(500).json({ message: 'Error voting on post', error: error.message });
  }
});

// Add comment to forum post
router.post('/:id/comments', verifyToken, checkBlockedStatus, async (req, res) => {
  try {
    const { content } = req.body;
    if (!content || !content.trim()) {
      return res.status(400).json({ message: 'Comment content cannot be empty' });
    }

    const post = await ForumPost.findById(req.params.id);
    if (!post) {
      return res.status(404).json({ message: 'Post not found' });
    }

    const newComment = {
      userId: req.user.id,
      userName: req.user.name,
      userImage: req.user.image,
      content: content.trim(),
      createdAt: new Date()
    };

    post.comments.push(newComment);
    await post.save();

    res.status(201).json({ message: 'Comment added successfully', post });
  } catch (error) {
    res.status(500).json({ message: 'Error adding comment', error: error.message });
  }
});

// Delete comment (owner or admin)
router.delete('/:id/comments/:commentId', verifyToken, checkBlockedStatus, async (req, res) => {
  try {
    const post = await ForumPost.findById(req.params.id);
    if (!post) {
      return res.status(404).json({ message: 'Post not found' });
    }

    const comment = post.comments.id(req.params.commentId);
    if (!comment) {
      return res.status(404).json({ message: 'Comment not found' });
    }

    if (req.user.role !== 'Admin' && comment.userId.toString() !== req.user.id) {
      return res.status(403).json({ message: 'Not authorized to delete this comment' });
    }

    comment.deleteOne();
    await post.save();

    res.json({ message: 'Comment deleted successfully', post });
  } catch (error) {
    res.status(500).json({ message: 'Error deleting comment', error: error.message });
  }
});

export default router;

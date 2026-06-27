import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';
import cookieParser from 'cookie-parser';

import authRoutes from './routes/authRoutes.js';
import userRoutes from './routes/userRoutes.js';
import trainerRoutes from './routes/trainerRoutes.js';
import classRoutes from './routes/classRoutes.js';
import bookingRoutes from './routes/bookingRoutes.js';
import favoriteRoutes from './routes/favoriteRoutes.js';
import forumRoutes from './routes/forumRoutes.js';
import { seedDatabase } from './seed.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// CORS configuration supporting credentials & multiple origin origins
const allowedOrigins = [
  'http://localhost:5173',
  'http://localhost:3000',
  'https://b13-a10-frontend.vercel.app',
  process.env.CLIENT_URL
].filter(Boolean);

app.use(cors({
  origin: function (origin, callback) {
    if (!origin || allowedOrigins.includes(origin) || origin.endsWith('.vercel.app')) {
      callback(null, true);
    } else {
      callback(null, true); // Allow all in dev environment
    }
  },
  credentials: true
}));

app.use(express.json());
app.use(cookieParser());

// API Route Mounts
app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/trainers', trainerRoutes);
app.use('/api/classes', classRoutes);
app.use('/api/bookings', bookingRoutes);
app.use('/api/favorites', favoriteRoutes);
app.use('/api/forum', forumRoutes);

app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'IronPulse Gym API Server is running smoothly' });
});

// 404 handler for unknown routes
app.use((req, res) => {
  res.status(404).json({ message: 'API route not found' });
});

// Global error handler middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(err.status || 500).json({
    message: err.message || 'Internal Server Error',
    error: process.env.NODE_ENV === 'development' ? err : {}
  });
});

// Connect DB and start server
const startServer = async () => {
  let dbConnected = false;

  try {
    const mongoUri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/ironpulse_db';
    
    try {
      await mongoose.connect(mongoUri);
      dbConnected = true;
      console.log('MongoDB connected successfully');
    } catch (dbErr) {
      console.warn('Primary MongoDB connection failed, attempting local fallback connection:', dbErr.message);
      try {
        await mongoose.connect('mongodb://127.0.0.1:27017/ironpulse_db');
        dbConnected = true;
        console.log('Connected to local fallback MongoDB server');
      } catch (localErr) {
        console.warn('Local MongoDB fallback failed:', localErr.message);
      }
    }

    if (dbConnected) {
      await seedDatabase();
    } else {
      console.warn('No MongoDB connection available. Starting server without database support. API routes may fail until MongoDB becomes available.');
    }

    app.listen(PORT, () => {
      console.log(`IronPulse Server running on port ${PORT}`);
      if (!dbConnected) {
        console.warn('Warning: Database not connected. Some API functionality will be unavailable.');
      }
    });
  } catch (error) {
    console.error('Failed to start server:', error.message);
  }
};

startServer();

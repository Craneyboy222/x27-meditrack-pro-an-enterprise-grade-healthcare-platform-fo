import express from 'express';
import apiRoutes from './api';
import authRoutes from './auth';

const router = express.Router();

// Mounting the routes
router.use('/api', apiRoutes);
router.use('/auth', authRoutes);

export default router;
import express, { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import { body, validationResult } from 'express-validator';
import { PrismaClient } from '@prisma/client';
import { JWT_SECRET, JWT_EXPIRATION } from '../config';
import { logger } from '../middleware/logger';
import { authMiddleware } from '../middleware/auth';

const prisma = new PrismaClient();
const router = express.Router();

// User registration
router.post('/register', [
  body('email').isEmail(),
  body('password').isLength({ min: 8 }),
  body('role').isIn(['Doctor', 'Nurse', 'Admin', 'Patient'])
], async (req: Request, res: Response, next: NextFunction) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    logger.error('Validation error during registration', errors.array());
    return res.status(400).json({ errors: errors.array() });
  }
  try {
    const { email, password, role } = req.body;
    const hashedPassword = await bcrypt.hash(password, 12);
    const user = await prisma.user.create({
      data: {
        email,
        password: hashedPassword,
        role
      }
    });
    logger.info('User registered successfully', { userId: user.id });
    res.status(201).json({ message: 'User registered successfully' });
  } catch (error) {
    logger.error('Error during registration', error);
    next(error);
  }
});

// User login
router.post('/login', [
  body('email').isEmail(),
  body('password').exists()
], async (req: Request, res: Response, next: NextFunction) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    logger.error('Validation error during login', errors.array());
    return res.status(400).json({ errors: errors.array() });
  }
  try {
    const { email, password } = req.body;
    const user = await prisma.user.findUnique({ where: { email } });
    if (!user) {
      logger.warn('User not found during login', { email });
      return res.status(401).json({ message: 'Invalid email or password' });
    }
    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      logger.warn('Invalid password during login', { userId: user.id });
      return res.status(401).json({ message: 'Invalid email or password' });
    }
    const token = jwt.sign({ userId: user.id, role: user.role }, JWT_SECRET, { expiresIn: JWT_EXPIRATION });
    logger.info('User logged in successfully', { userId: user.id });
    res.status(200).json({ token });
  } catch (error) {
    logger.error('Error during login', error);
    next(error);
  }
});

// Token verification
router.get('/verify-token', authMiddleware, (req: Request, res: Response) => {
  logger.info('Token verified successfully', { userId: req.user.userId });
  res.status(200).json({ message: 'Token is valid', user: req.user });
});

// Middleware for error handling
router.use((err: any, req: Request, res: Response, next: NextFunction) => {
  logger.error('Unhandled error in auth routes', err);
  res.status(500).json({ message: 'Internal server error' });
});

export default router;

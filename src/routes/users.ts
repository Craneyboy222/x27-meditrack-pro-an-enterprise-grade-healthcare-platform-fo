import express, { Request, Response, NextFunction } from 'express';
import { body, validationResult } from 'express-validator';
import { PrismaClient } from '@prisma/client';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import { authenticateJWT, authorizeRoles } from '../middleware/auth';
import { logger } from '../middleware/logger';

type UserRole = 'Doctor' | 'Nurse' | 'Admin' | 'Patient';

const router = express.Router();
const prisma = new PrismaClient();

// Utility function for error handling
const handleErrors = (req: Request, res: Response, next: NextFunction) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  next();
};

// Create a new user
router.post(
  '/',
  authenticateJWT,
  authorizeRoles('Admin'),
  [
    body('email').isEmail(),
    body('password').isLength({ min: 6 }),
    body('role').isIn(['Doctor', 'Nurse', 'Admin', 'Patient']),
  ],
  handleErrors,
  async (req: Request, res: Response) => {
    try {
      const { email, password, role }: { email: string; password: string; role: UserRole } = req.body;
      const hashedPassword = await bcrypt.hash(password, 10);

      const user = await prisma.user.create({
        data: {
          email,
          password: hashedPassword,
          role,
        },
      });

      logger.info(`User created with ID: ${user.id}`);
      res.status(201).json({ message: 'User created successfully', user: { id: user.id, email: user.email, role: user.role } });
    } catch (error) {
      logger.error(`Error creating user: ${error}`);
      res.status(500).json({ error: 'Internal Server Error' });
    }
  },
);

// Get user by ID
router.get('/:id', authenticateJWT, authorizeRoles('Admin', 'Doctor', 'Nurse'), async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const user = await prisma.user.findUnique({
      where: { id: Number(id) },
      select: { id: true, email: true, role: true },
    });

    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    res.json(user);
  } catch (error) {
    logger.error(`Error fetching user: ${error}`);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

// Update user
router.put(
  '/:id',
  authenticateJWT,
  authorizeRoles('Admin'),
  [body('role').optional().isIn(['Doctor', 'Nurse', 'Admin', 'Patient'])],
  handleErrors,
  async (req: Request, res: Response) => {
    try {
      const { id } = req.params;
      const { role }: { role?: UserRole } = req.body;

      const user = await prisma.user.update({
        where: { id: Number(id) },
        data: { role },
      });

      res.json({ message: 'User updated successfully', user: { id: user.id, email: user.email, role: user.role } });
    } catch (error) {
      logger.error(`Error updating user: ${error}`);
      res.status(500).json({ error: 'Internal Server Error' });
    }
  },
);

// Delete user
router.delete('/:id', authenticateJWT, authorizeRoles('Admin'), async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    await prisma.user.delete({
      where: { id: Number(id) },
    });

    logger.info(`User deleted with ID: ${id}`);
    res.json({ message: 'User deleted successfully' });
  } catch (error) {
    logger.error(`Error deleting user: ${error}`);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

export default router;

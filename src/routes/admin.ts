import express, { Request, Response, NextFunction } from 'express';
import { PrismaClient } from '@prisma/client';
import jwt from 'jsonwebtoken';
import { checkAdminRole, validateRequest, errorHandler, logRequest } from '../middleware';
import { adminSchema } from '../validation/adminValidation';

const router = express.Router();
const prisma = new PrismaClient();

// Middleware for authentication
router.use((req: Request, res: Response, next: NextFunction) => {
  const authHeader = req.headers.authorization;
  if (!authHeader) {
    return res.status(401).json({ error: 'Authorization header missing' });
  }

  const token = authHeader.split(' ')[1];
  jwt.verify(token, process.env.JWT_SECRET as string, (err, user) => {
    if (err) {
      return res.status(403).json({ error: 'Forbidden' });
    }
    req.user = user;
    next();
  });
});

// Middleware for authorization
router.use(checkAdminRole);

// Logging middleware
router.use(logRequest);

// GET all users
router.get('/users', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const users = await prisma.user.findMany();
    res.json(users);
  } catch (error) {
    next(error);
  }
});

// POST create a new user
router.post('/users', validateRequest(adminSchema), async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { email, role, name } = req.body;
    const newUser = await prisma.user.create({
      data: {
        email,
        role,
        name
      }
    });
    res.status(201).json(newUser);
  } catch (error) {
    next(error);
  }
});

// PUT update a user
router.put('/users/:id', validateRequest(adminSchema), async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params;
    const { email, role, name } = req.body;
    const updatedUser = await prisma.user.update({
      where: { id: Number(id) },
      data: {
        email,
        role,
        name
      }
    });
    res.json(updatedUser);
  } catch (error) {
    next(error);
  }
});

// DELETE remove a user
router.delete('/users/:id', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params;
    await prisma.user.delete({
      where: { id: Number(id) }
    });
    res.status(204).send();
  } catch (error) {
    next(error);
  }
});

// Error handling middleware
router.use(errorHandler);

export default router;
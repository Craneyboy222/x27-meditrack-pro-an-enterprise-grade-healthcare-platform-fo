import express, { Request, Response, NextFunction } from 'express';
import { body, validationResult } from 'express-validator';
import { PrismaClient } from '@prisma/client';
import { authenticateUser, authorizeRoles } from '../middleware/auth';
import { logger } from '../utils/logger';
import { validateRequest } from '../middleware/validateRequest';

const router = express.Router();
const prisma = new PrismaClient();

// Middleware for error handling
const errorHandler = (err: any, req: Request, res: Response, next: NextFunction) => {
  logger.error(err.message);
  res.status(500).json({ error: 'Internal Server Error' });
};

// Create a product
router.post(
  '/',
  authenticateUser,
  authorizeRoles('Admin'),
  body('name').isString().notEmpty(),
  body('description').isString().optional(),
  body('price').isFloat({ min: 0 }),
  validateRequest,
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { name, description, price } = req.body;
      const product = await prisma.product.create({
        data: {
          name,
          description,
          price,
        },
      });
      res.status(201).json(product);
    } catch (err) {
      next(err);
    }
  }
);

// Get all products
router.get('/', authenticateUser, authorizeRoles('Admin', 'Doctor', 'Nurse'), async (req: Request, res: Response, next: NextFunction) => {
  try {
    const products = await prisma.product.findMany();
    res.json(products);
  } catch (err) {
    next(err);
  }
});

// Get a single product by ID
router.get('/:id', authenticateUser, authorizeRoles('Admin', 'Doctor', 'Nurse'), async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params;
    const product = await prisma.product.findUnique({
      where: {
        id: Number(id),
      },
    });
    if (!product) {
      return res.status(404).json({ error: 'Product not found' });
    }
    res.json(product);
  } catch (err) {
    next(err);
  }
});

// Update a product
router.put(
  '/:id',
  authenticateUser,
  authorizeRoles('Admin'),
  body('name').isString().notEmpty(),
  body('description').isString().optional(),
  body('price').isFloat({ min: 0 }),
  validateRequest,
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { id } = req.params;
      const { name, description, price } = req.body;
      const product = await prisma.product.update({
        where: {
          id: Number(id),
        },
        data: {
          name,
          description,
          price,
        },
      });
      res.json(product);
    } catch (err) {
      next(err);
    }
  }
);

// Delete a product
router.delete('/:id', authenticateUser, authorizeRoles('Admin'), async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params;
    await prisma.product.delete({
      where: {
        id: Number(id),
      },
    });
    res.status(204).send();
  } catch (err) {
    next(err);
  }
});

router.use(errorHandler);

export default router;

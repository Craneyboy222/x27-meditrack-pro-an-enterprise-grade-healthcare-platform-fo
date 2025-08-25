import express, { Request, Response, NextFunction } from 'express';
import { body, param, validationResult } from 'express-validator';
import { PrismaClient } from '@prisma/client';
import { authenticateToken, authorizeRole } from '../middleware/auth';
import { logError } from '../middleware/logger';

const router = express.Router();
const prisma = new PrismaClient();

// Middleware for request validation
const validateRequest = (req: Request, res: Response, next: NextFunction) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  next();
};

// GET /orders - List all orders
router.get('/', authenticateToken, authorizeRole(['Admin', 'Nurse']), async (req: Request, res: Response) => {
  try {
    const orders = await prisma.order.findMany();
    res.json(orders);
  } catch (err) {
    logError(err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// POST /orders - Create a new order
router.post(
  '/',
  authenticateToken,
  authorizeRole(['Admin', 'Doctor']),
  body('patientId').isUUID(),
  body('items').isArray({ min: 1 }),
  validateRequest,
  async (req: Request, res: Response) => {
    const { patientId, items } = req.body;
    try {
      const order = await prisma.order.create({
        data: {
          patientId,
          items,
        },
      });
      res.status(201).json(order);
    } catch (err) {
      logError(err);
      res.status(500).json({ error: 'Internal server error' });
    }
  }
);

// GET /orders/:id - Get a specific order
router.get(
  '/:id',
  authenticateToken,
  authorizeRole(['Admin', 'Nurse', 'Doctor']),
  param('id').isUUID(),
  validateRequest,
  async (req: Request, res: Response) => {
    const { id } = req.params;
    try {
      const order = await prisma.order.findUnique({ where: { id } });
      if (!order) {
        return res.status(404).json({ error: 'Order not found' });
      }
      res.json(order);
    } catch (err) {
      logError(err);
      res.status(500).json({ error: 'Internal server error' });
    }
  }
);

// PUT /orders/:id - Update an order
router.put(
  '/:id',
  authenticateToken,
  authorizeRole(['Admin', 'Doctor']),
  param('id').isUUID(),
  body('items').optional().isArray({ min: 1 }),
  validateRequest,
  async (req: Request, res: Response) => {
    const { id } = req.params;
    const { items } = req.body;
    try {
      const order = await prisma.order.update({
        where: { id },
        data: { items },
      });
      res.json(order);
    } catch (err) {
      logError(err);
      res.status(500).json({ error: 'Internal server error' });
    }
  }
);

// DELETE /orders/:id - Delete an order
router.delete(
  '/:id',
  authenticateToken,
  authorizeRole(['Admin']),
  param('id').isUUID(),
  validateRequest,
  async (req: Request, res: Response) => {
    const { id } = req.params;
    try {
      await prisma.order.delete({ where: { id } });
      res.status(204).send();
    } catch (err) {
      logError(err);
      res.status(500).json({ error: 'Internal server error' });
    }
  }
);

export default router;

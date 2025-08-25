import { PrismaClient } from '@prisma/client';
import { Request, Response, NextFunction } from 'express';
import { verifyToken } from '../middleware/authMiddleware';
import { OrderSchema } from '../validation/orderValidation';
import { Logger } from '../utils/logger';
import { ValidationError } from 'yup';

const prisma = new PrismaClient();

export class OrderService {
  async createOrder(req: Request, res: Response, next: NextFunction) {
    try {
      const user = verifyToken(req);
      if (!user) {
        return res.status(401).json({ message: 'Unauthorized access' });
      }

      const { error } = OrderSchema.validate(req.body);
      if (error) {
        return res.status(400).json({ message: error.message });
      }

      const { patientId, items, totalAmount } = req.body;
      const order = await prisma.order.create({
        data: {
          patientId,
          items,
          totalAmount,
          createdBy: user.id,
        },
      });

      Logger.info(`Order created by user ${user.id} for patient ${patientId}`);
      return res.status(201).json(order);
    } catch (err) {
      if (err instanceof ValidationError) {
        return res.status(400).json({ message: err.message });
      }
      Logger.error('Error creating order', err);
      return res.status(500).json({ message: 'Internal server error' });
    }
  }

  async getOrder(req: Request, res: Response, next: NextFunction) {
    try {
      const user = verifyToken(req);
      if (!user) {
        return res.status(401).json({ message: 'Unauthorized access' });
      }

      const { orderId } = req.params;
      const order = await prisma.order.findUnique({
        where: { id: orderId },
      });

      if (!order) {
        return res.status(404).json({ message: 'Order not found' });
      }

      Logger.info(`Order ${orderId} retrieved by user ${user.id}`);
      return res.status(200).json(order);
    } catch (err) {
      Logger.error('Error retrieving order', err);
      return res.status(500).json({ message: 'Internal server error' });
    }
  }

  async updateOrder(req: Request, res: Response, next: NextFunction) {
    try {
      const user = verifyToken(req);
      if (!user) {
        return res.status(401).json({ message: 'Unauthorized access' });
      }

      const { orderId } = req.params;
      const { error } = OrderSchema.validate(req.body);
      if (error) {
        return res.status(400).json({ message: error.message });
      }

      const { items, totalAmount } = req.body;
      const order = await prisma.order.update({
        where: { id: orderId },
        data: {
          items,
          totalAmount,
        },
      });

      Logger.info(`Order ${orderId} updated by user ${user.id}`);
      return res.status(200).json(order);
    } catch (err) {
      if (err instanceof ValidationError) {
        return res.status(400).json({ message: err.message });
      }
      Logger.error('Error updating order', err);
      return res.status(500).json({ message: 'Internal server error' });
    }
  }

  async deleteOrder(req: Request, res: Response, next: NextFunction) {
    try {
      const user = verifyToken(req);
      if (!user) {
        return res.status(401).json({ message: 'Unauthorized access' });
      }

      const { orderId } = req.params;
      await prisma.order.delete({
        where: { id: orderId },
      });

      Logger.info(`Order ${orderId} deleted by user ${user.id}`);
      return res.status(204).send();
    } catch (err) {
      Logger.error('Error deleting order', err);
      return res.status(500).json({ message: 'Internal server error' });
    }
  }
}

export default new OrderService();
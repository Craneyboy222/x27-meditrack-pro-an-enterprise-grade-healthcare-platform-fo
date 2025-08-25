import { Request, Response, NextFunction } from 'express';
import { PrismaClient } from '@prisma/client';
import jwt from 'jsonwebtoken';
import { Role, User } from './types';

const prisma = new PrismaClient();

interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  createdAt: Date;
  updatedAt: Date;
}

const SECRET_KEY = process.env.JWT_SECRET || 'your-secure-secret';

// Middleware for checking authentication and authorization
const authenticate = (roles: Role[]) => {
  return async (req: Request, res: Response, next: NextFunction) => {
    try {
      const token = req.headers.authorization?.split(' ')[1];
      if (!token) {
        return res.status(401).json({ error: 'Unauthorized' });
      }

      const payload = jwt.verify(token, SECRET_KEY) as User;
      const user = await prisma.user.findUnique({
        where: { id: payload.id },
      });

      if (!user || !roles.includes(user.role)) {
        return res.status(403).json({ error: 'Forbidden' });
      }

      req.user = user;
      next();
    } catch (error) {
      res.status(401).json({ error: 'Unauthorized' });
    }
  };
};

// Service for product management
class ProductService {
  async getAllProducts(req: Request, res: Response) {
    try {
      const products = await prisma.product.findMany();
      res.status(200).json(products);
    } catch (error) {
      res.status(500).json({ error: 'Internal server error' });
    }
  }

  async getProductById(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const product = await prisma.product.findUnique({ where: { id } });

      if (!product) {
        return res.status(404).json({ error: 'Product not found' });
      }

      res.status(200).json(product);
    } catch (error) {
      res.status(500).json({ error: 'Internal server error' });
    }
  }

  async createProduct(req: Request, res: Response) {
    try {
      const { name, description, price } = req.body;

      // Input validation
      if (!name || !description || typeof price !== 'number') {
        return res.status(400).json({ error: 'Invalid input' });
      }

      const product = await prisma.product.create({
        data: {
          name,
          description,
          price,
        },
      });

      res.status(201).json(product);
    } catch (error) {
      res.status(500).json({ error: 'Internal server error' });
    }
  }

  async updateProduct(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const { name, description, price } = req.body;

      // Input validation
      if (!name || !description || typeof price !== 'number') {
        return res.status(400).json({ error: 'Invalid input' });
      }

      const product = await prisma.product.update({
        where: { id },
        data: {
          name,
          description,
          price,
        },
      });

      res.status(200).json(product);
    } catch (error) {
      res.status(500).json({ error: 'Internal server error' });
    }
  }

  async deleteProduct(req: Request, res: Response) {
    try {
      const { id } = req.params;

      await prisma.product.delete({
        where: { id },
      });

      res.status(204).end();
    } catch (error) {
      res.status(500).json({ error: 'Internal server error' });
    }
  }
}

export default new ProductService();

export { authenticate };
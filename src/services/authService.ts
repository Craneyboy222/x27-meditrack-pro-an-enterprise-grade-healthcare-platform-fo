import jwt from 'jsonwebtoken';
import { Request, Response, NextFunction } from 'express';
import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcrypt';
import { validationResult } from 'express-validator';
import { TokenPayload, UserRole } from '../types';
import { logger } from '../utils/logger';

const prisma = new PrismaClient();
const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key';
const TOKEN_EXPIRATION = '1h';

export class AuthService {
  /**
   * Authenticate user and generate JWT token
   */
  static async authenticate(req: Request, res: Response, next: NextFunction) {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
      }

      const { email, password } = req.body;
      const user = await prisma.user.findUnique({ where: { email } });

      if (!user || !(await bcrypt.compare(password, user.password))) {
        return res.status(401).json({ message: 'Invalid email or password' });
      }

      const token = jwt.sign({ userId: user.id, role: user.role }, JWT_SECRET, { expiresIn: TOKEN_EXPIRATION });
      return res.json({ token });
    } catch (error) {
      logger.error('Authentication error:', error);
      return res.status(500).json({ message: 'Internal server error' });
    }
  }

  /**
   * Middleware to verify JWT token and attach user to request
   */
  static async verifyToken(req: Request, res: Response, next: NextFunction) {
    const authHeader = req.headers.authorization;
    if (!authHeader) {
      return res.status(401).json({ message: 'Authorization header missing' });
    }

    const token = authHeader.split(' ')[1];
    try {
      const payload = jwt.verify(token, JWT_SECRET) as TokenPayload;
      const user = await prisma.user.findUnique({ where: { id: payload.userId } });

      if (!user) {
        return res.status(401).json({ message: 'Invalid token' });
      }

      req.user = { id: user.id, role: user.role };
      next();
    } catch (error) {
      logger.error('Token verification error:', error);
      return res.status(401).json({ message: 'Unauthorized access' });
    }
  }

  /**
   * Check if user has required role
   */
  static authorizeRoles(...roles: UserRole[]) {
    return (req: Request, res: Response, next: NextFunction) => {
      if (!req.user || !roles.includes(req.user.role)) {
        return res.status(403).json({ message: 'Forbidden: Insufficient permissions' });
      }
      next();
    };
  }
}

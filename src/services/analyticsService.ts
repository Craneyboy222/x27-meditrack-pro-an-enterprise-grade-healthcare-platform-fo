import { PrismaClient } from '@prisma/client';
import { Request, Response, NextFunction } from 'express';
const prisma = new PrismaClient();

class AnalyticsService {
  async getUsageStats(req: Request, res: Response, next: NextFunction) {
    try {
      const stats = await prisma.$queryRaw`SELECT role, COUNT(*) as count FROM Users GROUP BY role`;
      res.status(200).json(stats);
    } catch (error) {
      next(error);
    }
  }

  async trackUserActivity(req: Request, res: Response, next: NextFunction) {
    try {
      await prisma.userActivity.create({
        data: {
          userId: req.user.id,
          action: req.body.action,
          timestamp: new Date()
        }
      });
      res.status(200).send('Activity tracked');
    } catch (error) {
      next(error);
    }
  }
}

export default new AnalyticsService();
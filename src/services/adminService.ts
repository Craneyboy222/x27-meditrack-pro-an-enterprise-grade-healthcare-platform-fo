import { Request, Response, NextFunction } from 'express';
import { PrismaClient } from '@prisma/client';
import { checkPermissions } from '../middleware/authMiddleware';
const prisma = new PrismaClient();

class AdminService {
  async getAllUsers(req: Request, res: Response, next: NextFunction) {
    try {
      checkPermissions(req.user, 'admin');
      const users = await prisma.user.findMany();
      res.status(200).json(users);
    } catch (error) {
      next(error);
    }
  }

  async updateUserRole(req: Request, res: Response, next: NextFunction) {
    try {
      checkPermissions(req.user, 'admin');
      const { userId, role } = req.body;
      const user = await prisma.user.update({
        where: { id: userId },
        data: { role }
      });
      res.status(200).json(user);
    } catch (error) {
      next(error);
    }
  }
}

export default new AdminService();
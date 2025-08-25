import { Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';
import { logger } from '../utils/logger';

const prisma = new PrismaClient();

export const getDashboardStats = async (req: Request, res: Response) => {
  try {
    const userCount = await prisma.user.count();
    const appointmentCount = await prisma.appointment.count();
    const messageCount = await prisma.message.count();

    res.json({ userCount, appointmentCount, messageCount });
  } catch (error) {
    logger.error('Error fetching dashboard stats', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};
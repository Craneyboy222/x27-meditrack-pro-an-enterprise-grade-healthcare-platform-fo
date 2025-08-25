import { PrismaClient } from '@prisma/client';
import { Logger } from './logger';

const prisma = new PrismaClient();
const logger = new Logger();

export async function connectDatabase() {
  try {
    await prisma.$connect();
    logger.info('Connected to the database');
  } catch (error) {
    logger.error('Error connecting to the database', error);
    throw new Error('Database connection error');
  }
}

export async function disconnectDatabase() {
  try {
    await prisma.$disconnect();
    logger.info('Disconnected from the database');
  } catch (error) {
    logger.error('Error disconnecting from the database', error);
  }
}

export { prisma };
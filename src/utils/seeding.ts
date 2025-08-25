import { prisma } from './database';
import { Logger } from './logger';

const logger = new Logger();

export async function seedDatabase() {
  try {
    await prisma.user.create({ data: { name: 'Admin', role: 'ADMIN' } });
    logger.info('Database seeded');
  } catch (error) {
    logger.error('Error seeding the database', error);
  }
}
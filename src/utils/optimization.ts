import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export const optimizeDatabase = async () => {
  await prisma.$executeRaw`CREATE INDEX IF NOT EXISTS idx_users_role ON Users(role);`;
  await prisma.$executeRaw`CREATE INDEX IF NOT EXISTS idx_appointments_date ON Appointments(date);`;
};

export const setupConnectionPooling = () => {
  return new PrismaClient({
    datasources: {
      db: {
        url: process.env.DATABASE_URL,
        pool: {
          min: 5,
          max: 20,
        },
      },
    },
  });
};
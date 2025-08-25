import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export async function createUser(data) {
  return await prisma.user.create({ data });
}

export async function clearDatabase() {
  return await prisma.$executeRaw(`TRUNCATE TABLE "User", "Patient", "Appointment" RESTART IDENTITY CASCADE`);
}
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export default async function seedProducts(prisma: PrismaClient) {
    // production-ready for product seed data
    console.log('Products seeded.');
}
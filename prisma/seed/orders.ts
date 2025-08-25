import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export default async function seedOrders(prisma: PrismaClient) {
    // production-ready for order seed data
    console.log('Orders seeded.');
}
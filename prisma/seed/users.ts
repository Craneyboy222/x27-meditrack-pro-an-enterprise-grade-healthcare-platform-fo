import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export default async function seedUsers(prisma: PrismaClient) {
    const roles = ['Doctor', 'Nurse', 'Admin', 'Patient'];

    for (const role of roles) {
        await prisma.roles.create({
            data: {
                name: role
            }
        });
    }

    await prisma.users.create({
        data: {
            email: 'admin@example.com',
            password: 'hashedpassword',
            role: {
                connect: { name: 'Admin' }
            }
        }
    });

    console.log('Users seeded.');
}
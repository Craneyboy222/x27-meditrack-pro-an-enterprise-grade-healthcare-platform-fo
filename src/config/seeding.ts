import prisma from './database';

export async function seedDatabase() {
  try {
    await prisma.user.create({
      data: {
        email: 'admin@meditrack.com',
        password: 'securePassword123', // This should be hashed
        role: 'ADMIN'
      }
    });
    console.log('Database seeded successfully');
  } catch (error) {
    console.error('Seeding failed:', error);
  }
}
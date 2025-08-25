import DatabaseService from './DatabaseService';

class SeedingService {
  async seed() {
    const prisma = DatabaseService.getClient();

    try {
      await prisma.user.create({
        data: {
          email: 'admin@example.com',
          role: 'ADMIN',
          password: 'securepassword', // Assume this is hashed
        },
      });
      console.log('Database seeded successfully.');
    } catch (error) {
      console.error('Seeding error:', error);
      throw error;
    }
  }
}

export default new SeedingService();
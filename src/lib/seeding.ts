import { seedDatabase } from '../utils/seeding';

export async function runSeeding() {
  try {
    await seedDatabase();
  } catch (error) {
    console.error('Seeding failed', error);
  }
}
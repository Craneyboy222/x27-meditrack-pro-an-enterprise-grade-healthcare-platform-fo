import { PrismaClient } from '@prisma/client';
import { expect } from '@jest/globals';

const prisma = new PrismaClient();

describe('Database Unit Tests', () => {
  afterAll(async () => {
    await prisma.$disconnect();
  });

  test('should create a user with a doctor role', async () => {
    const user = await prisma.user.create({
      data: {
        name: 'Dr. John Doe',
        email: 'johndoe@example.com',
        role: 'DOCTOR'
      }
    });

    expect(user).toHaveProperty('id');
    expect(user.role).toBe('DOCTOR');
  });

  test('should not allow duplicate email registration', async () => {
    await expect(
      prisma.user.create({
        data: {
          name: 'Duplicate User',
          email: 'johndoe@example.com',
          role: 'NURSE'
        }
      })
    ).rejects.toThrow();
  });

  test('should retrieve a patient by ID', async () => {
    const patient = await prisma.patient.create({
      data: {
        name: 'Jane Doe',
        dob: new Date('1990-01-01')
      }
    });

    const foundPatient = await prisma.patient.findUnique({ where: { id: patient.id } });
    expect(foundPatient).toBeDefined();
    expect(foundPatient?.name).toBe('Jane Doe');
  });
});
import request from 'supertest';
import app from '../src/app'; // Assuming Express app is exported from app.ts
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

describe('Database Integration Tests', () => {
  beforeAll(async () => {
    await prisma.$connect();
  });

  afterAll(async () => {
    await prisma.$disconnect();
  });

  test('GET /api/users should return all users', async () => {
    const response = await request(app).get('/api/users');
    expect(response.statusCode).toBe(200);
    expect(response.body).toBeInstanceOf(Array);
  });

  test('POST /api/appointments should create a new appointment', async () => {
    const response = await request(app)
      .post('/api/appointments')
      .send({
        doctorId: 1,
        patientId: 1,
        date: new Date().toISOString()
      });
    expect(response.statusCode).toBe(201);
    expect(response.body).toHaveProperty('id');
  });
});
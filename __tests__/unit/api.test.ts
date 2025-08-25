import request from 'supertest';
import app from '../src/app';

describe('API Endpoints', () => {
  it('should fetch all users', async () => {
    const res = await request(app).get('/api/users');
    expect(res.statusCode).toEqual(200);
    expect(res.body).toHaveProperty('users');
  });

  it('should create a new appointment', async () => {
    const res = await request(app).post('/api/appointments').send({
      patientId: 1,
      date: '2023-10-20T10:00:00Z'
    });
    expect(res.statusCode).toEqual(201);
    expect(res.body).toHaveProperty('appointment');
  });
});
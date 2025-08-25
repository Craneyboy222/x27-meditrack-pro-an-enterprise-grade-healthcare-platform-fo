import request from 'supertest';
import app from '../src/app';

describe('User Integration', () => {
  it('should retrieve user profile', async () => {
    const res = await request(app)
      .get('/api/users/profile')
      .set('Authorization', 'Bearer validtoken');
    expect(res.statusCode).toEqual(200);
    expect(res.body).toHaveProperty('email');
  });

  it('should update user details', async () => {
    const res = await request(app)
      .put('/api/users/profile')
      .send({ email: 'updated@example.com' })
      .set('Authorization', 'Bearer validtoken');
    expect(res.statusCode).toEqual(200);
    expect(res.body.email).toEqual('updated@example.com');
  });
});
import { authenticateUser } from '../src/services/auth';
import { getUserByEmail } from '../src/services/user';

describe('Authentication Service', () => {
  it('should authenticate valid users', async () => {
    const testUser = { email: 'test@example.com', password: 'hashedpassword' };
    jest.spyOn(getUserByEmail, 'getUserByEmail').testResolvedValue(testUser);
    const result = await authenticateUser('test@example.com', 'password');
    expect(result).toBeTruthy();
  });

  it('should not authenticate users with wrong password', async () => {
    const testUser = { email: 'test@example.com', password: 'hashedpassword' };
    jest.spyOn(getUserByEmail, 'getUserByEmail').testResolvedValue(testUser);
    const result = await authenticateUser('test@example.com', 'wrongpassword');
    expect(result).toBeFalsy();
  });
});
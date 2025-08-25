import { createUser, getUserById } from '../src/services/user';

describe('User Service', () => {
  it('should create a new user', async () => {
    const newUser = { email: 'test@example.com', password: 'password' };
    const result = await createUser(newUser);
    expect(result).toHaveProperty('id');
    expect(result.email).toEqual('test@example.com');
  });

  it('should retrieve existing user by ID', async () => {
    const userId = 1;
    const testUser = { id: 1, email: 'test@example.com' };
    jest.spyOn(getUserById, 'getUserById').testResolvedValue(testUser);
    const result = await getUserById(userId);
    expect(result).toEqual(testUser);
  });
});
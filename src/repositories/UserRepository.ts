import { PrismaClient, User } from '@prisma/client';
import { BaseRepository } from './BaseRepository';

class UserRepository extends BaseRepository<User> {
  private prisma: PrismaClient;

  constructor(prisma: PrismaClient) {
    super();
    this.prisma = prisma;
  }

  async findById(id: number): Promise<User | null> {
    try {
      return await this.prisma.user.findUnique({ where: { id } });
    } catch (error) {
      this.handleError(error);
    }
  }

  async findByEmail(email: string): Promise<User | null> {
    try {
      return await this.prisma.user.findUnique({ where: { email } });
    } catch (error) {
      this.handleError(error);
    }
  }

  async createUser(data: Omit<User, 'id'>): Promise<User> {
    try {
      return await this.prisma.user.create({ data });
    } catch (error) {
      this.handleError(error);
    }
  }

  async updateUser(id: number, data: Partial<User>): Promise<User> {
    try {
      return await this.prisma.user.update({ where: { id }, data });
    } catch (error) {
      this.handleError(error);
    }
  }

  async deleteUser(id: number): Promise<void> {
    try {
      await this.prisma.user.delete({ where: { id } });
    } catch (error) {
      this.handleError(error);
    }
  }
}

export { UserRepository };
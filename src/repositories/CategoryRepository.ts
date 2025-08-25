import { PrismaClient, Category } from '@prisma/client';
import { BaseRepository } from './BaseRepository';

class CategoryRepository extends BaseRepository<Category> {
  private prisma: PrismaClient;

  constructor(prisma: PrismaClient) {
    super();
    this.prisma = prisma;
  }

  async findById(id: number): Promise<Category | null> {
    try {
      return await this.prisma.category.findUnique({ where: { id } });
    } catch (error) {
      this.handleError(error);
    }
  }

  async createCategory(data: Omit<Category, 'id'>): Promise<Category> {
    try {
      return await this.prisma.category.create({ data });
    } catch (error) {
      this.handleError(error);
    }
  }

  async updateCategory(id: number, data: Partial<Category>): Promise<Category> {
    try {
      return await this.prisma.category.update({ where: { id }, data });
    } catch (error) {
      this.handleError(error);
    }
  }

  async deleteCategory(id: number): Promise<void> {
    try {
      await this.prisma.category.delete({ where: { id } });
    } catch (error) {
      this.handleError(error);
    }
  }
}

export { CategoryRepository };
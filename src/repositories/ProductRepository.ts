import { PrismaClient, Product } from '@prisma/client';
import { BaseRepository } from './BaseRepository';

class ProductRepository extends BaseRepository<Product> {
  private prisma: PrismaClient;

  constructor(prisma: PrismaClient) {
    super();
    this.prisma = prisma;
  }

  async findById(id: number): Promise<Product | null> {
    try {
      return await this.prisma.product.findUnique({ where: { id } });
    } catch (error) {
      this.handleError(error);
    }
  }

  async createProduct(data: Omit<Product, 'id'>): Promise<Product> {
    try {
      return await this.prisma.product.create({ data });
    } catch (error) {
      this.handleError(error);
    }
  }

  async updateProduct(id: number, data: Partial<Product>): Promise<Product> {
    try {
      return await this.prisma.product.update({ where: { id }, data });
    } catch (error) {
      this.handleError(error);
    }
  }

  async deleteProduct(id: number): Promise<void> {
    try {
      await this.prisma.product.delete({ where: { id } });
    } catch (error) {
      this.handleError(error);
    }
  }
}

export { ProductRepository };
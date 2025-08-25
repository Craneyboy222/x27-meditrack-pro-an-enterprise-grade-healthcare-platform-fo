import { PrismaClient, Order } from '@prisma/client';
import { BaseRepository } from './BaseRepository';

class OrderRepository extends BaseRepository<Order> {
  private prisma: PrismaClient;

  constructor(prisma: PrismaClient) {
    super();
    this.prisma = prisma;
  }

  async findById(id: number): Promise<Order | null> {
    try {
      return await this.prisma.order.findUnique({ where: { id } });
    } catch (error) {
      this.handleError(error);
    }
  }

  async createOrder(data: Omit<Order, 'id'>): Promise<Order> {
    try {
      return await this.prisma.order.create({ data });
    } catch (error) {
      this.handleError(error);
    }
  }

  async updateOrder(id: number, data: Partial<Order>): Promise<Order> {
    try {
      return await this.prisma.order.update({ where: { id }, data });
    } catch (error) {
      this.handleError(error);
    }
  }

  async deleteOrder(id: number): Promise<void> {
    try {
      await this.prisma.order.delete({ where: { id } });
    } catch (error) {
      this.handleError(error);
    }
  }
}

export { OrderRepository };
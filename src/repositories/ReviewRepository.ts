import { PrismaClient, Review } from '@prisma/client';
import { BaseRepository } from './BaseRepository';

class ReviewRepository extends BaseRepository<Review> {
  private prisma: PrismaClient;

  constructor(prisma: PrismaClient) {
    super();
    this.prisma = prisma;
  }

  async findById(id: number): Promise<Review | null> {
    try {
      return await this.prisma.review.findUnique({ where: { id } });
    } catch (error) {
      this.handleError(error);
    }
  }

  async createReview(data: Omit<Review, 'id'>): Promise<Review> {
    try {
      return await this.prisma.review.create({ data });
    } catch (error) {
      this.handleError(error);
    }
  }

  async updateReview(id: number, data: Partial<Review>): Promise<Review> {
    try {
      return await this.prisma.review.update({ where: { id }, data });
    } catch (error) {
      this.handleError(error);
    }
  }

  async deleteReview(id: number): Promise<void> {
    try {
      await this.prisma.review.delete({ where: { id } });
    } catch (error) {
      this.handleError(error);
    }
  }
}

export { ReviewRepository };
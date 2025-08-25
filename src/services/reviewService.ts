import { PrismaClient } from '@prisma/client';
import { HttpError } from '../utils/errors';
import { logger } from '../utils/logger';

const prisma = new PrismaClient();

export const reviewService = {
  async createReview(data) {
    try {
      const review = await prisma.review.create({ data });
      return review;
    } catch (error) {
      logger.error('Error creating review:', error);
      throw new HttpError(500, 'Could not create review');
    }
  },

  async getReviewById(id) {
    try {
      const review = await prisma.review.findUnique({ where: { id } });
      if (!review) throw new HttpError(404, 'Review not found');
      return review;
    } catch (error) {
      logger.error('Error fetching review:', error);
      throw new HttpError(error.statusCode || 500, error.message || 'Could not fetch review');
    }
  },

  async updateReview(id, data) {
    try {
      const review = await prisma.review.update({ where: { id }, data });
      return review;
    } catch (error) {
      logger.error('Error updating review:', error);
      throw new HttpError(500, 'Could not update review');
    }
  },

  async deleteReview(id) {
    try {
      await prisma.review.delete({ where: { id } });
    } catch (error) {
      logger.error('Error deleting review:', error);
      throw new HttpError(500, 'Could not delete review');
    }
  }
};
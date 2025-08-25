import { PrismaClient } from '@prisma/client';
import { HttpError } from '../utils/errors';
import { logger } from '../utils/logger';

const prisma = new PrismaClient();

export const categoryService = {
  async createCategory(data) {
    try {
      const category = await prisma.category.create({ data });
      return category;
    } catch (error) {
      logger.error('Error creating category:', error);
      throw new HttpError(500, 'Could not create category');
    }
  },

  async getCategoryById(id) {
    try {
      const category = await prisma.category.findUnique({ where: { id } });
      if (!category) throw new HttpError(404, 'Category not found');
      return category;
    } catch (error) {
      logger.error('Error fetching category:', error);
      throw new HttpError(error.statusCode || 500, error.message || 'Could not fetch category');
    }
  },

  async updateCategory(id, data) {
    try {
      const category = await prisma.category.update({ where: { id }, data });
      return category;
    } catch (error) {
      logger.error('Error updating category:', error);
      throw new HttpError(500, 'Could not update category');
    }
  },

  async deleteCategory(id) {
    try {
      await prisma.category.delete({ where: { id } });
    } catch (error) {
      logger.error('Error deleting category:', error);
      throw new HttpError(500, 'Could not delete category');
    }
  }
};
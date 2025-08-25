import { PrismaClient, Notification } from '@prisma/client';
import { BaseRepository } from './BaseRepository';

class NotificationRepository extends BaseRepository<Notification> {
  private prisma: PrismaClient;

  constructor(prisma: PrismaClient) {
    super();
    this.prisma = prisma;
  }

  async findById(id: number): Promise<Notification | null> {
    try {
      return await this.prisma.notification.findUnique({ where: { id } });
    } catch (error) {
      this.handleError(error);
    }
  }

  async createNotification(data: Omit<Notification, 'id'>): Promise<Notification> {
    try {
      return await this.prisma.notification.create({ data });
    } catch (error) {
      this.handleError(error);
    }
  }

  async updateNotification(id: number, data: Partial<Notification>): Promise<Notification> {
    try {
      return await this.prisma.notification.update({ where: { id }, data });
    } catch (error) {
      this.handleError(error);
    }
  }

  async deleteNotification(id: number): Promise<void> {
    try {
      await this.prisma.notification.delete({ where: { id } });
    } catch (error) {
      this.handleError(error);
    }
  }
}

export { NotificationRepository };
import { PrismaClient, AuditLog } from '@prisma/client';
import { BaseRepository } from './BaseRepository';

class AuditLogRepository extends BaseRepository<AuditLog> {
  private prisma: PrismaClient;

  constructor(prisma: PrismaClient) {
    super();
    this.prisma = prisma;
  }

  async findById(id: number): Promise<AuditLog | null> {
    try {
      return await this.prisma.auditLog.findUnique({ where: { id } });
    } catch (error) {
      this.handleError(error);
    }
  }

  async createAuditLog(data: Omit<AuditLog, 'id'>): Promise<AuditLog> {
    try {
      return await this.prisma.auditLog.create({ data });
    } catch (error) {
      this.handleError(error);
    }
  }
}

export { AuditLogRepository };
import { Prisma } from '@prisma/client';

export const AuditLog = Prisma.defineModel({
  name: 'AuditLog',
  fields: {
    id: { type: 'string', id: true, default: { kind: 'uuid' } },
    userId: { type: 'string', relation: { model: 'User', field: 'id' } },
    action: { type: 'string' },
    entity: { type: 'string' },
    entityId: { type: 'string' },
    createdAt: { type: 'datetime', default: { kind: 'now' } },
  },
  indexes: [
    { fields: ['userId', 'entity', 'entityId'] }
  ]
});
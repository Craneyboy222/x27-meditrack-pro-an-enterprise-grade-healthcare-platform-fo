import { Prisma } from '@prisma/client';

export const Notification = Prisma.defineModel({
  name: 'Notification',
  fields: {
    id: { type: 'string', id: true, default: { kind: 'uuid' } },
    userId: { type: 'string', relation: { model: 'User', field: 'id' } },
    message: { type: 'string' },
    isRead: { type: 'boolean', default: false },
    createdAt: { type: 'datetime', default: { kind: 'now' } },
    updatedAt: { type: 'datetime', default: { kind: 'now' } },
  },
  indexes: [
    { fields: ['userId'] }
  ]
});
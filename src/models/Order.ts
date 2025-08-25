import { Prisma } from '@prisma/client';

export const Order = Prisma.defineModel({
  name: 'Order',
  fields: {
    id: { type: 'string', id: true, default: { kind: 'uuid' } },
    userId: { type: 'string', relation: { model: 'User', field: 'id' } },
    totalAmount: { type: 'float' },
    status: { type: 'string', enum: ['Pending', 'Completed', 'Cancelled'] },
    createdAt: { type: 'datetime', default: { kind: 'now' } },
    updatedAt: { type: 'datetime', default: { kind: 'now' } },
  },
  indexes: [
    { fields: ['userId'] }
  ]
});
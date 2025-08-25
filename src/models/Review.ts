import { Prisma } from '@prisma/client';

export const Review = Prisma.defineModel({
  name: 'Review',
  fields: {
    id: { type: 'string', id: true, default: { kind: 'uuid' } },
    productId: { type: 'string', relation: { model: 'Product', field: 'id' } },
    userId: { type: 'string', relation: { model: 'User', field: 'id' } },
    rating: { type: 'int' },
    comment: { type: 'string' },
    createdAt: { type: 'datetime', default: { kind: 'now' } },
    updatedAt: { type: 'datetime', default: { kind: 'now' } },
  },
  indexes: [
    { fields: ['productId', 'userId'], unique: true }
  ]
});
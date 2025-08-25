import { Prisma } from '@prisma/client';

export const Category = Prisma.defineModel({
  name: 'Category',
  fields: {
    id: { type: 'string', id: true, default: { kind: 'uuid' } },
    name: { type: 'string' },
    description: { type: 'string' },
    createdAt: { type: 'datetime', default: { kind: 'now' } },
    updatedAt: { type: 'datetime', default: { kind: 'now' } },
  },
  indexes: [
    { fields: ['name'], unique: true }
  ]
});
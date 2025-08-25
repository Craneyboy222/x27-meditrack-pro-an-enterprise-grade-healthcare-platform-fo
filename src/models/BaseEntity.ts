import { Prisma } from '@prisma/client';

export const BaseEntity = Prisma.defineModel({
  name: 'BaseEntity',
  fields: {
    id: { type: 'string', id: true, default: { kind: 'uuid' } },
    createdAt: { type: 'datetime', default: { kind: 'now' } },
    updatedAt: { type: 'datetime', default: { kind: 'now' } },
  },
  abstract: true
});
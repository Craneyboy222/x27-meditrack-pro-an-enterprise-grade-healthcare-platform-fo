import prisma from '../lib/database';

export async function getUserById(id: number) {
  return prisma.user.findUnique({
    where: { id },
    include: { profile: true }
  });
}

export async function createUser(email: string, password: string, role: string) {
  return prisma.user.create({
    data: {
      email,
      password,
      role
    }
  });
}

export async function updateUser(id: number, data: any) {
  return prisma.user.update({
    where: { id },
    data
  });
}
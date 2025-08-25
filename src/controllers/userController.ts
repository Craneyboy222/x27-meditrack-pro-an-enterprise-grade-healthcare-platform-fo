import { Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';
import { validationResult } from 'express-validator';
import { logger } from '../utils/logger';

const prisma = new PrismaClient();

export const createUser = async (req: Request, res: Response) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    logger.error('Validation failed', errors.array());
    return res.status(400).json({ errors: errors.array() });
  }

  try {
    const { name, email, role } = req.body;
    const user = await prisma.user.create({
      data: {
        name,
        email,
        role
      }
    });
    res.status(201).json(user);
  } catch (error) {
    logger.error('Error creating user', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const getUser = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const user = await prisma.user.findUnique({
      where: { id: Number(id) }
    });
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }
    res.json(user);
  } catch (error) {
    logger.error('Error fetching user', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const updateUser = async (req: Request, res: Response) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    logger.error('Validation failed', errors.array());
    return res.status(400).json({ errors: errors.array() });
  }

  try {
    const { id } = req.params;
    const { name, email, role } = req.body;
    const user = await prisma.user.update({
      where: { id: Number(id) },
      data: { name, email, role }
    });
    res.json(user);
  } catch (error) {
    logger.error('Error updating user', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const deleteUser = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    await prisma.user.delete({
      where: { id: Number(id) }
    });
    res.status(204).send();
  } catch (error) {
    logger.error('Error deleting user', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};
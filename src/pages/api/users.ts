import { NextApiRequest, NextApiResponse } from 'next';
import prisma from '../../../lib/prisma';
import { authenticate } from '../../../lib/authenticate';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const { method } = req;

  try {
    const user = await authenticate(req);

    if (!user || user.role !== 'admin') {
      return res.status(403).json({ error: 'Forbidden' });
    }

    switch (method) {
      case 'GET':
        const users = await prisma.user.findMany();
        res.status(200).json(users);
        break;
      case 'POST':
        const { email, password, role } = req.body;
        if (!email || !password || !role) {
          return res.status(400).json({ error: 'Email, password, and role are required' });
        }
        const newUser = await prisma.user.create({ data: { email, password, role } });
        res.status(201).json(newUser);
        break;
      default:
        res.setHeader('Allow', ['GET', 'POST']);
        res.status(405).end(`Method ${method} Not Allowed`);
        break;
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Internal server error' });
  }
}
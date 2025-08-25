import { NextApiRequest, NextApiResponse } from 'next';
import { authenticate } from '../../../lib/authenticate';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  try {
    const user = await authenticate(req);

    if (!user || user.role !== 'admin') {
      return res.status(403).json({ error: 'Forbidden' });
    }

    // Add admin-specific logic here
    res.status(200).json({ message: 'Admin access granted' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Internal server error' });
  }
}
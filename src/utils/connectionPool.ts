import { Pool } from 'pg';

const pool = new Pool({
  max: 10, // Adjust based on your server capacity
  connectionString: process.env.DATABASE_URL,
  ssl: { rejectUnauthorized: false },
});

export function getConnection() {
  return pool.connect();
}

export async function query(text: string, params: any[]) {
  const client = await getConnection();
  try {
    const res = await client.query(text, params);
    return res.rows;
  } catch (error) {
    console.error('Database query error:', error);
    throw error;
  } finally {
    client.release();
  }
}
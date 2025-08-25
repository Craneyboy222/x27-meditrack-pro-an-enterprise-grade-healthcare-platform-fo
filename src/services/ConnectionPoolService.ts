import { Pool } from 'pg';

class ConnectionPoolService {
  private pool: Pool;

  constructor() {
    this.pool = new Pool({
      max: 20,
      connectionString: process.env.DATABASE_URL,
      idleTimeoutMillis: 30000,
    });
  }

  async query(text: string, params?: any[]) {
    const start = Date.now();
    const result = await this.pool.query(text, params);
    const duration = Date.now() - start;
    console.log('executed query', { text, duration, rows: result.rowCount });
    return result;
  }

  async close() {
    await this.pool.end();
  }
}

export default new ConnectionPoolService();
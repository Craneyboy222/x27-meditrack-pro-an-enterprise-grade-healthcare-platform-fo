import Redis from 'ioredis';

class CacheService {
  private client: Redis.Redis;

  constructor() {
    this.client = new Redis();
  }

  async set(key: string, value: any, expire: number) {
    try {
      await this.client.set(key, JSON.stringify(value), 'EX', expire);
    } catch (error) {
      console.error('Cache set error:', error);
    }
  }

  async get(key: string) {
    try {
      const data = await this.client.get(key);
      return data ? JSON.parse(data) : null;
    } catch (error) {
      console.error('Cache get error:', error);
      return null;
    }
  }
}

export default new CacheService();
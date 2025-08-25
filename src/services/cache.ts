import Redis from 'ioredis';

const redis = new Redis();

export const cacheData = async (key: string, value: any, ttl: number = 3600) => {
  await redis.set(key, JSON.stringify(value), 'EX', ttl);
};

export const getCachedData = async (key: string) => {
  const data = await redis.get(key);
  return data ? JSON.parse(data) : null;
};

export const invalidateCache = async (key: string) => {
  await redis.del(key);
};

export default redis;
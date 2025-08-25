import Redis from 'ioredis';

const redis = new Redis();

export const setCache = async (key: string, value: any, expiry: number = 3600): Promise<void> => {
  try {
    await redis.set(key, JSON.stringify(value), 'EX', expiry);
  } catch (error) {
    console.error(`Failed to set cache for key ${key}:`, error);
  }
};

export const getCache = async (key: string): Promise<any> => {
  try {
    const data = await redis.get(key);
    return data ? JSON.parse(data) : null;
  } catch (error) {
    console.error(`Failed to get cache for key ${key}:`, error);
    return null;
  }
};

export const clearCache = async (key: string): Promise<void> => {
  try {
    await redis.del(key);
  } catch (error) {
    console.error(`Failed to clear cache for key ${key}:`, error);
  }
};
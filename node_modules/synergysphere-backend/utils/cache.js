// middleware/utils/cache.js
import Redis from 'ioredis';

const redis = new Redis({
  host: process.env.REDIS_HOST || '127.0.0.1',
  port: process.env.REDIS_PORT || 6379,
});

export const setCache = async (key, value, ttl = 3600) => {
  await redis.set(key, JSON.stringify(value), 'EX', ttl);
};

export const getCache = async (key) => {
  const data = await redis.get(key);
  return data ? JSON.parse(data) : null;
};

export const clearCache = async (key) => {
  await redis.del(key);
};

export default redis;

import { Redis } from '@upstash/redis';
import { Ratelimit } from '@upstash/ratelimit';

const url = process.env.UPSTASH_REDIS_REST_URL;
const token = process.env.UPSTASH_REDIS_REST_TOKEN;

const isConfigured = !!(url && token);

let redis: Redis | any;
let ratelimit: Ratelimit | any;

if (isConfigured) {
  redis = new Redis({
    url,
    token,
  });

  ratelimit = new Ratelimit({
    redis,
    limiter: Ratelimit.slidingWindow(10, '60 s'), // 10 requests per 60 seconds
    analytics: true,
    prefix: '@ratelimit/zaika',
  });
} else {
  console.warn('⚠️ Upstash Redis environment variables are missing. Falling back to in-memory mocks.');

  // Create a minimal in-memory mock client for Redis
  const mockCache = new Map<string, string>();
  redis = {
    get: async (key: string) => {
      const val = mockCache.get(key);
      return val ? JSON.parse(val) : null;
    },
    set: async (key: string, value: any, options?: { ex?: number }) => {
      mockCache.set(key, JSON.stringify(value));
      if (options?.ex) {
        setTimeout(() => mockCache.delete(key), options.ex * 1000);
      }
      return 'OK';
    },
    del: async (key: string) => {
      return mockCache.delete(key) ? 1 : 0;
    },
  };

  // Create a minimal mock rate limiter
  const mockRatelimitCache = new Map<string, { count: number; reset: number }>();
  ratelimit = {
    limit: async (identifier: string) => {
      const now = Date.now();
      const limitWindow = 60000; // 60 seconds
      const maxRequests = 15;

      const record = mockRatelimitCache.get(identifier) || { count: 0, reset: now + limitWindow };

      if (now > record.reset) {
        record.count = 0;
        record.reset = now + limitWindow;
      }

      if (record.count >= maxRequests) {
        return {
          success: false,
          limit: maxRequests,
          remaining: 0,
          reset: record.reset,
        };
      }

      record.count += 1;
      mockRatelimitCache.set(identifier, record);

      return {
        success: true,
        limit: maxRequests,
        remaining: maxRequests - record.count,
        reset: record.reset,
      };
    },
  };
}

export { redis, ratelimit, isConfigured };

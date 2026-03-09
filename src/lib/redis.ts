import { Redis } from "@upstash/redis";
import { env } from "@/lib/env";

function createRedisClient() {
  return new Redis({
    url: env.UPSTASH_REDIS_REST_URL,
    token: env.UPSTASH_REDIS_REST_TOKEN,
  });
}

export const redis = new Proxy({} as Redis, {
  get(_target, property, receiver) {
    const client = createRedisClient() as unknown as Record<PropertyKey, unknown>;
    const value = Reflect.get(client, property, receiver);
    return typeof value === "function" ? value.bind(client) : value;
  },
}) as Redis;

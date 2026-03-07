import { redis } from "@/lib/redis";

export async function getOrSetCache<T>(
  key: string,
  ttlSeconds: number,
  loader: () => Promise<T>,
) {
  try {
    const cached = await redis.get<T>(key);

    if (cached) {
      return cached;
    }
  } catch {
    // Redis is a performance layer. Misses should not block the request path.
  }

  const fresh = await loader();

  try {
    await redis.set(key, fresh, { ex: ttlSeconds });
  } catch {
    // Ignore cache write failures and return the fresh payload.
  }

  return fresh;
}

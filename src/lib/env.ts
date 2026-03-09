function requireEnv(name: string) {
  const value = process.env[name];

  if (!value) {
    throw new Error(`Missing required environment variable: ${name}`);
  }

  return value;
}

export const env = {
  get NEXT_PUBLIC_SITE_URL() {
    return process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
  },
  get TRAVELPAYOUTS_TOKEN() {
    return requireEnv("TRAVELPAYOUTS_TOKEN");
  },
  get TRAVELPAYOUTS_MARKER() {
    return requireEnv("TRAVELPAYOUTS_MARKER");
  },
  get TRAVELPAYOUTS_TRS() {
    return process.env.TRAVELPAYOUTS_TRS;
  },
  get DATABASE_URL() {
    return requireEnv("DATABASE_URL");
  },
  get NEON_API_KEY() {
    return process.env.NEON_API_KEY;
  },
  get UPSTASH_REDIS_REST_URL() {
    return requireEnv("UPSTASH_REDIS_REST_URL");
  },
  get UPSTASH_REDIS_REST_TOKEN() {
    return requireEnv("UPSTASH_REDIS_REST_TOKEN");
  },
  get RESEND_API_KEY() {
    return process.env.RESEND_API_KEY;
  },
  get ALERT_FROM_EMAIL() {
    return process.env.ALERT_FROM_EMAIL;
  },
  get TELEGRAM_BOT_TOKEN() {
    return process.env.TELEGRAM_BOT_TOKEN;
  },
  get TELEGRAM_CHAT_ID() {
    return process.env.TELEGRAM_CHAT_ID;
  },
  get SENTRY_DSN() {
    return process.env.SENTRY_DSN;
  },
} as const;

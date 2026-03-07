function requireEnv(name: string) {
  const value = process.env[name];

  if (!value) {
    throw new Error(`Missing required environment variable: ${name}`);
  }

  return value;
}

export const env = {
  NEXT_PUBLIC_SITE_URL:
    process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  TRAVELPAYOUTS_TOKEN: requireEnv("TRAVELPAYOUTS_TOKEN"),
  TRAVELPAYOUTS_MARKER: requireEnv("TRAVELPAYOUTS_MARKER"),
  DATABASE_URL: requireEnv("DATABASE_URL"),
  NEON_API_KEY: process.env.NEON_API_KEY,
  UPSTASH_REDIS_REST_URL: requireEnv("UPSTASH_REDIS_REST_URL"),
  UPSTASH_REDIS_REST_TOKEN: requireEnv("UPSTASH_REDIS_REST_TOKEN"),
  RESEND_API_KEY: process.env.RESEND_API_KEY,
  ALERT_FROM_EMAIL: process.env.ALERT_FROM_EMAIL,
  TELEGRAM_BOT_TOKEN: process.env.TELEGRAM_BOT_TOKEN,
  TELEGRAM_CHAT_ID: process.env.TELEGRAM_CHAT_ID,
  SENTRY_DSN: process.env.SENTRY_DSN,
} as const;

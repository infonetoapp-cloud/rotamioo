import { NextResponse } from "next/server";
import { sql } from "@/lib/database";
import { redis } from "@/lib/redis";

export async function GET() {
  try {
    const [databaseResult, redisResult] = await Promise.all([
      sql`select now() as now`,
      redis.ping(),
    ]);
    const databaseRows = databaseResult as Array<{ now?: string | null }>;

    return NextResponse.json({
      status: "ok",
      database: {
        ok: true,
        now: databaseRows[0]?.now ?? null,
      },
      redis: {
        ok: redisResult === "PONG",
        response: redisResult,
      },
    });
  } catch (error) {
    return NextResponse.json(
      {
        status: "error",
        message: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 },
    );
  }
}

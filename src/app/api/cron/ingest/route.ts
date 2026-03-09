import { NextResponse } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 60;

function isAuthorized(request: Request) {
  const cronSecret = process.env.CRON_SECRET;

  if (!cronSecret) {
    return process.env.NODE_ENV !== "production";
  }

  const authorization = request.headers.get("authorization");

  return authorization === `Bearer ${cronSecret}`;
}

function getOriginsFromRequest(request: Request) {
  const url = new URL(request.url);
  const rawOrigins = url.searchParams.get("origins");

  if (!rawOrigins) {
    return undefined;
  }

  return rawOrigins
    .split(",")
    .map((item) => item.trim().toUpperCase())
    .filter(Boolean);
}

export async function GET(request: Request) {
  if (!isAuthorized(request)) {
    return NextResponse.json(
      { message: "Yetkisiz cron çağrısı." },
      { status: 401 },
    );
  }

  try {
    const { runTravelpayoutsIngestion } = await import(
      "../../../../../scripts/lib/travelpayouts-ingestion.mjs"
    );
    const summary = await runTravelpayoutsIngestion({
      origins: getOriginsFromRequest(request),
    });

    return NextResponse.json({
      ok: true,
      summary,
    });
  } catch (error) {
    return NextResponse.json(
      {
        message:
          error instanceof Error
            ? error.message
            : "Cron ingestion sırasında beklenmeyen bir hata oluştu.",
      },
      { status: 500 },
    );
  }
}

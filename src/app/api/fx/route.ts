import { NextResponse } from "next/server";
import { getOfficialFxSnapshot } from "@/lib/fx-rates";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const baseCurrency = (searchParams.get("base") ?? "").trim().toUpperCase();

  if (!baseCurrency) {
    return NextResponse.json(
      { message: "Query param `base` is required." },
      { status: 400 },
    );
  }

  try {
    const snapshot = await getOfficialFxSnapshot(baseCurrency);

    if (!snapshot) {
      return NextResponse.json(
        { message: `Unsupported base currency: ${baseCurrency}` },
        { status: 404 },
      );
    }

    return NextResponse.json(snapshot, {
      headers: {
        "Cache-Control": "public, s-maxage=21600, stale-while-revalidate=86400",
      },
    });
  } catch (error) {
    return NextResponse.json(
      {
        message: error instanceof Error ? error.message : "Unknown FX error",
      },
      { status: 500 },
    );
  }
}

import { NextResponse } from "next/server";
import {
  getPopularAirportSearchPlaces,
  searchAirportPlaces,
} from "@/lib/airport-catalog";

export function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const query = searchParams.get("q") ?? "";
  const limit = Number.parseInt(searchParams.get("limit") ?? "8", 10);
  const safeLimit = Number.isFinite(limit)
    ? Math.min(Math.max(limit, 1), 10)
    : 8;

  const results = query.trim()
    ? searchAirportPlaces(query, safeLimit)
    : getPopularAirportSearchPlaces(safeLimit);

  return NextResponse.json(results, {
    headers: {
      "Cache-Control":
        "public, s-maxage=86400, stale-while-revalidate=604800",
    },
  });
}

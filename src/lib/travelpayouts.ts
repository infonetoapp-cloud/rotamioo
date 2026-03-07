import { env } from "@/lib/env";

const API_BASE = "https://api.travelpayouts.com/aviasales/v3";

export interface TravelpayoutsSpecialOffer {
  airline: string;
  airline_title: string;
  color: string;
  departure_at: string;
  destination: string;
  destination_airport: string;
  destination_name: string;
  flight_number: string;
  duration: number;
  link: string;
  origin: string;
  origin_airport: string;
  origin_name: string;
  price: number;
}

export interface TravelpayoutsLatestPrice {
  actual: boolean;
  depart_date: string;
  destination: string;
  distance: number;
  duration: number;
  found_at: string;
  gate: string;
  number_of_changes: number;
  origin: string;
  return_date: string;
  show_to_affiliates: boolean;
  trip_class: number;
  value: number;
}

interface DataEnvelope<T> {
  currency: string;
  data: T[];
  success: boolean;
}

interface LatestPricesParams {
  beginningOfPeriod: string;
  destination?: string;
  limit?: number;
  oneWay?: boolean;
  origin: string;
  page?: number;
  periodType?: "month" | "year";
  sorting?: "price" | "route" | "date";
}

interface SpecialOffersParams {
  origin: string;
}

async function request<T>(
  endpoint: string,
  params: Record<string, string | number | boolean | undefined>,
) {
  const url = new URL(`${API_BASE}/${endpoint}`);

  for (const [key, value] of Object.entries(params)) {
    if (value === undefined) {
      continue;
    }

    url.searchParams.set(key, String(value));
  }

  const response = await fetch(url, {
    headers: {
      "X-Access-Token": env.TRAVELPAYOUTS_TOKEN,
    },
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error(
      `Travelpayouts request failed with ${response.status} for ${endpoint}`,
    );
  }

  const payload = (await response.json()) as DataEnvelope<T>;

  if (!payload.success) {
    throw new Error("Travelpayouts request returned an unsuccessful payload.");
  }

  return payload.data;
}

export const travelpayouts = {
  getLatestPrices(params: LatestPricesParams) {
    return request<TravelpayoutsLatestPrice>("get_latest_prices", {
      origin: params.origin,
      destination: params.destination,
      currency: "try",
      period_type: params.periodType ?? "month",
      beginning_of_period: params.beginningOfPeriod,
      page: params.page ?? 1,
      limit: params.limit ?? 30,
      one_way: params.oneWay ?? true,
      sorting: params.sorting ?? "price",
    });
  },

  getSpecialOffers(params: SpecialOffersParams) {
    return request<TravelpayoutsSpecialOffer>("get_special_offers", {
      origin: params.origin,
      locale: "tr",
      currency: "try",
      market: "tr",
    });
  },
};

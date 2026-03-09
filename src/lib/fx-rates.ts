export interface FxTargetOption {
  code: string;
  name: string;
}

export interface FxSnapshot {
  base: string;
  baseLabel: string;
  sourceLabel: string;
  sourceUrl: string;
  updatedAt: string;
  fetchedAt: string;
  rates: Record<string, number>;
  availableTargets: FxTargetOption[];
}

interface NbgCurrencyEntry {
  code: string;
  quantity: number;
  rate: number;
  name: string;
  validFromDate?: string;
  date?: string;
}

interface NbgRatesDay {
  date: string;
  currencies: NbgCurrencyEntry[];
}

const GEL_SOURCE_URL = "https://nbg.gov.ge/en/monetary-policy/currency";
const GEL_SOURCE_JSON_URL = "https://nbg.gov.ge/gw/api/ct/monetarypolicy/currencies/en/json/";

export async function getOfficialFxSnapshot(baseCurrency: string): Promise<FxSnapshot | null> {
  switch (baseCurrency.toUpperCase()) {
    case "GEL":
      return getGelOfficialFxSnapshot();
    default:
      return null;
  }
}

async function getGelOfficialFxSnapshot(): Promise<FxSnapshot | null> {
  const response = await fetch(GEL_SOURCE_JSON_URL, {
    headers: {
      accept: "application/json",
    },
    next: {
      revalidate: 21600,
    },
  });

  if (!response.ok) {
    throw new Error(`Failed to fetch GEL rates: ${response.status}`);
  }

  const payload = (await response.json()) as NbgRatesDay[];
  const latestDay = payload[0];

  if (!latestDay?.currencies?.length) {
    return null;
  }

  const rates: Record<string, number> = { GEL: 1 };
  const availableTargets: FxTargetOption[] = [];

  for (const currency of latestDay.currencies) {
    if (!currency.code || !Number.isFinite(currency.quantity) || !Number.isFinite(currency.rate) || currency.rate <= 0) {
      continue;
    }

    // NBG rates express how many GEL correspond to `quantity` units of the foreign currency.
    // We store the inverse as "target units per 1 GEL" to simplify client-side conversions.
    rates[currency.code] = currency.quantity / currency.rate;
    availableTargets.push({
      code: currency.code,
      name: currency.name,
    });
  }

  availableTargets.sort((left, right) => left.code.localeCompare(right.code, "en"));

  return {
    base: "GEL",
    baseLabel: "Gürcistan larisi",
    sourceLabel: "Gürcistan Merkez Bankası",
    sourceUrl: GEL_SOURCE_URL,
    updatedAt:
      latestDay.date ??
      latestDay.currencies[0]?.validFromDate ??
      latestDay.currencies[0]?.date ??
      new Date().toISOString(),
    fetchedAt: new Date().toISOString(),
    rates,
    availableTargets,
  };
}

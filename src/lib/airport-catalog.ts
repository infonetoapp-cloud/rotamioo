import airportCatalog from "@/../data/airport-catalog.json";
import airportSearchCatalog from "@/../data/airport-search-catalog.json";

export interface AirportCatalogEntry {
  airport: string;
  city: string;
  country: string;
  countryCode: string;
  marketingPriority: number;
  region: string;
  visaFreeForTR: boolean;
  weekendFit: number;
}

export interface AirportSearchPlace {
  airport: string;
  city: string;
  code: string;
  country: string;
  countryCode: string;
  label: string;
  marketingPriority: number;
  popularityScore: number;
  region: string;
  lat: number | null;
  lon: number | null;
  scheduledService: boolean;
  searchText: string;
  type: string;
}

const catalog = airportCatalog as Record<string, AirportCatalogEntry>;
const searchCatalog = airportSearchCatalog as AirportSearchPlace[];
const searchCatalogByCode = new Map(
  searchCatalog.map((place) => [place.code.toUpperCase(), place]),
);
const placeCodeAliases: Record<string, string> = {
  ANK: "ESB",
  BUH: "OTP",
  IZM: "ADB",
  LON: "LHR",
  MIL: "MXP",
  NYC: "JFK",
  OSA: "KIX",
  PAR: "CDG",
  ROM: "FCO",
  SAO: "GRU",
  SEL: "ICN",
  STO: "ARN",
  TYO: "HND",
  YTO: "YYZ",
};
const placeNameOverrides: Record<string, string> = {
  BVA: "Paris",
  CRL: "Brussels",
  DMM: "Dammam",
  EWR: "New York",
  HND: "Tokyo",
  LBG: "Paris",
  LGA: "New York",
  LIN: "Milan",
  LTN: "London",
  NRT: "Tokyo",
  SAO: "São Paulo",
  SEN: "London",
  STN: "London",
  STO: "Stockholm",
  SWF: "New York",
  TSF: "Venice",
  URA: "Uralsk",
  VCE: "Venice",
  YVR: "Vancouver",
};
const popularAirportOrder = [
  "IST",
  "SAW",
  "AYT",
  "ADB",
  "ESB",
  "LHR",
  "CDG",
  "AMS",
  "FRA",
  "DXB",
  "DOH",
  "HND",
  "JFK",
  "LAX",
  "FCO",
  "BCN",
  "MAD",
  "MXP",
  "VIE",
  "ATH",
  "TBS",
  "BEG",
  "SKP",
  "TIA",
  "SJJ",
  "CGN",
];

function normalizeSearchText(value: string) {
  return value
    .trim()
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

function sanitizePlaceName(value?: string | null) {
  if (!value) {
    return "";
  }

  return value
    .replace(/\s*\([^)]*\)/g, "")
    .replace(/^Ed\s+/i, "")
    .replace(/\s{2,}/g, " ")
    .trim();
}

function resolveAliasCode(code: string) {
  return placeCodeAliases[code.toUpperCase()] ?? code.toUpperCase();
}

function scoreAirportSearchPlace(place: AirportSearchPlace, query: string) {
  const normalizedCode = normalizeSearchText(place.code);
  const normalizedAirport = normalizeSearchText(place.airport);
  const normalizedCity = normalizeSearchText(place.city);
  const normalizedCountry = normalizeSearchText(place.country);

  if (normalizedCode === query) {
    return 4200 + place.popularityScore;
  }

  if (normalizedCode.startsWith(query)) {
    return 3500 + place.popularityScore;
  }

  if (normalizedAirport === query) {
    return 3000 + place.popularityScore;
  }

  if (normalizedAirport.startsWith(query)) {
    return 2600 + place.popularityScore;
  }

  if (normalizedCity === query) {
    return 2200 + place.popularityScore;
  }

  if (normalizedCity.startsWith(query)) {
    return 1800 + place.popularityScore;
  }

  if (normalizedCountry === query) {
    return 1200 + place.popularityScore;
  }

  if (normalizedCountry.startsWith(query)) {
    return 900 + place.popularityScore;
  }

  if (place.searchText.includes(query)) {
    return 500 + place.popularityScore;
  }

  return place.popularityScore;
}

export function getAirportCatalogEntry(code: string) {
  const upperCode = code.toUpperCase();
  return catalog[upperCode] ?? catalog[resolveAliasCode(upperCode)] ?? null;
}

export function getAirportSearchPlace(code: string) {
  const upperCode = code.toUpperCase();
  return (
    searchCatalogByCode.get(upperCode) ??
    searchCatalogByCode.get(resolveAliasCode(upperCode)) ??
    null
  );
}

export function getPopularAirportSearchPlaces(limit = 8) {
  const pinned = popularAirportOrder
    .map((code) => searchCatalogByCode.get(code))
    .filter((place): place is AirportSearchPlace => Boolean(place));
  const pinnedCodes = new Set(pinned.map((place) => place.code));
  const remainder = [...searchCatalog]
    .filter((place) => !pinnedCodes.has(place.code))
    .sort((left, right) => right.popularityScore - left.popularityScore);

  return [...pinned, ...remainder].slice(0, limit);
}

export function searchAirportPlaces(rawQuery: string, limit = 8) {
  const query = normalizeSearchText(rawQuery);

  if (!query) {
    return getPopularAirportSearchPlaces(limit);
  }

  return [...searchCatalog]
    .filter((place) => place.searchText.includes(query))
    .sort(
      (left, right) =>
        scoreAirportSearchPlace(right, query) -
        scoreAirportSearchPlace(left, query),
    )
    .slice(0, limit);
}

export function resolveOriginSearchCode(rawValue?: string | null) {
  if (!rawValue) {
    return "IST";
  }

  const trimmed = rawValue.trim();
  const codeMatch = searchCatalogByCode.get(trimmed.toUpperCase());

  if (codeMatch) {
    return codeMatch.code;
  }

  const normalized = normalizeSearchText(trimmed);
  const exact = searchCatalog.find((place) => {
    const candidates = [
      place.code,
      place.airport,
      place.city,
      place.country,
      place.label,
      `${place.airport} ${place.city} ${place.country}`,
    ];

    return candidates.some(
      (candidate) => normalizeSearchText(candidate) === normalized,
    );
  });

  if (exact) {
    return exact.code;
  }

  return searchAirportPlaces(trimmed, 1)[0]?.code ?? "IST";
}

export function getDisplayPlaceName(code: string, fallbackName?: string | null) {
  const upperCode = code.toUpperCase();
  const overrideName = placeNameOverrides[upperCode];
  const entry = getAirportCatalogEntry(upperCode);
  const searchPlace = getAirportSearchPlace(upperCode);
  const cleanedFallback = sanitizePlaceName(fallbackName);

  if (overrideName) {
    return overrideName;
  }

  if (cleanedFallback && cleanedFallback !== upperCode) {
    return cleanedFallback;
  }

  return (
    sanitizePlaceName(entry?.city) ||
    sanitizePlaceName(searchPlace?.city) ||
    upperCode
  );
}

export function getDisplayAirportName(
  code: string,
  fallbackAirport?: string | null,
) {
  const upperCode = code.toUpperCase();
  const entry = getAirportCatalogEntry(upperCode);
  const searchPlace = getAirportSearchPlace(upperCode);
  const cleanedFallback = sanitizePlaceName(fallbackAirport);

  if (cleanedFallback && cleanedFallback !== upperCode) {
    return cleanedFallback;
  }

  return (
    sanitizePlaceName(entry?.airport) ||
    sanitizePlaceName(searchPlace?.airport) ||
    upperCode
  );
}

export function getRouteDiscoveryRank(input: {
  destinationCode: string;
  freshnessMinutes?: number;
  hasDeal?: boolean;
  isDirect?: boolean;
  priceValue: number;
  sampleSize?: number;
  savingAmount?: number;
}) {
  const destination = getAirportCatalogEntry(input.destinationCode);
  const isDomestic = destination?.countryCode === "TR";

  return (
    (destination?.marketingPriority ?? 1) * 12 +
    (destination?.visaFreeForTR ? 18 : 0) +
    (destination?.weekendFit ?? 0) * 2 +
    (input.hasDeal ? 24 : 0) +
    (input.isDirect ? 8 : 0) +
    Math.min(input.sampleSize ?? 0, 10) * 1.6 +
    Math.min((input.savingAmount ?? 0) / 100, 18) +
    Math.max(0, 12 - (input.freshnessMinutes ?? 720) / 60) -
    (isDomestic ? 18 : 0) -
    Math.min(input.priceValue / 700, 16)
  );
}

export function getRouteThemeTags(destinationCode: string) {
  const destination = getAirportCatalogEntry(destinationCode);

  if (!destination) {
    return [];
  }

  return [
    destination.region.toLowerCase(),
    destination.visaFreeForTR ? "vizesiz" : "vize-gerekli",
    destination.countryCode === "TR" ? "yurt-ici" : "yurt-disi",
    destination.weekendFit >= 7 ? "hafta-sonu" : "genis-plan",
  ];
}

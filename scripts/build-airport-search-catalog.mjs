import fs from "node:fs/promises";
import path from "node:path";

const SOURCE_URL = "https://ourairports.com/data/airports.csv";
const MARKETING_PATH = path.resolve(process.cwd(), "data/airport-catalog.json");
const EXCLUSIONS_PATH = path.resolve(
  process.cwd(),
  "data/airport-search-exclusions.json",
);
const OUTPUT_PATH = path.resolve(
  process.cwd(),
  "data/airport-search-catalog.json",
);

const POPULARITY_OVERRIDES = {
  IST: 1000,
  SAW: 960,
  AYT: 930,
  ADB: 900,
  ESB: 880,
  BJV: 830,
  TZX: 810,
  ASR: 790,
  KYA: 770,
  LHR: 1000,
  LGW: 930,
  STN: 890,
  MAN: 860,
  CDG: 1000,
  ORY: 940,
  AMS: 990,
  FRA: 990,
  MUC: 930,
  BER: 900,
  DUS: 860,
  MAD: 950,
  BCN: 950,
  PMI: 850,
  FCO: 950,
  MXP: 920,
  VCE: 860,
  ZRH: 900,
  GVA: 860,
  VIE: 900,
  BRU: 870,
  CPH: 860,
  ARN: 840,
  OSL: 820,
  HEL: 820,
  LIS: 900,
  OPO: 820,
  ATH: 900,
  BEG: 880,
  TIA: 860,
  SKP: 850,
  SJJ: 850,
  PRN: 820,
  TBS: 900,
  KUT: 820,
  DXB: 990,
  AUH: 900,
  DOH: 970,
  SIN: 990,
  HKG: 940,
  BKK: 930,
  KUL: 900,
  ICN: 960,
  HND: 990,
  NRT: 940,
  JFK: 980,
  EWR: 920,
  LAX: 970,
  ORD: 940,
  SFO: 930,
  YYZ: 900,
};

const ALLOWED_TYPES = new Set([
  "large_airport",
  "medium_airport",
  "small_airport",
]);

const EXCLUDED_AIRPORT_PATTERNS = [
  /\bair base\b/i,
  /\bair force base\b/i,
  /\barmy air field\b/i,
  /\barmy airfield\b/i,
  /\barmy heliport\b/i,
  /\bnaval air station\b/i,
  /\bnaval support facility\b/i,
  /\bmarine corps air station\b/i,
  /\bseaplane base\b/i,
  /\bheliport\b/i,
  /\bmilitary\b/i,
  /\bjoint base\b/i,
  /\busaf\b/i,
  /\braf\b/i,
  /\bair station\b/i,
  /\bbase aerea\b/i,
  /\bbase aérea\b/i,
  /\bplant 42\b/i,
];

function normalizeSearchText(value) {
  return String(value ?? "")
    .trim()
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

function isCivilAirportName(name) {
  return !EXCLUDED_AIRPORT_PATTERNS.some((pattern) => pattern.test(name));
}

function parseCsvLine(line) {
  const values = [];
  let current = "";
  let inQuotes = false;

  for (let index = 0; index < line.length; index += 1) {
    const char = line[index];

    if (char === '"') {
      if (inQuotes && line[index + 1] === '"') {
        current += '"';
        index += 1;
      } else {
        inQuotes = !inQuotes;
      }

      continue;
    }

    if (char === "," && !inQuotes) {
      values.push(current);
      current = "";
      continue;
    }

    current += char;
  }

  values.push(current);
  return values;
}

function parseCsv(text) {
  const lines = text.split(/\r?\n/).filter(Boolean);

  if (!lines.length) {
    return [];
  }

  const headers = parseCsvLine(lines[0]);
  return lines.slice(1).map((line) => {
    const values = parseCsvLine(line);
    return headers.reduce((record, header, index) => {
      record[header] = values[index] ?? "";
      return record;
    }, {});
  });
}

function pickRegion(continent, fallbackCountry) {
  const mapping = {
    AF: "Afrika",
    AN: "Antarktika",
    AS: "Asya",
    EU: "Avrupa",
    NA: "Kuzey Amerika",
    OC: "Okyanusya",
    SA: "Güney Amerika",
  };

  return mapping[continent] ?? fallbackCountry;
}

function getTypeScore(type) {
  switch (type) {
    case "large_airport":
      return 120;
    case "medium_airport":
      return 80;
    case "small_airport":
      return 35;
    default:
      return 0;
  }
}

async function main() {
  const regionNames = new Intl.DisplayNames(["tr"], { type: "region" });
  const marketingCatalog = JSON.parse(
    await fs.readFile(MARKETING_PATH, "utf8"),
  );
  const exclusionCatalog = JSON.parse(
    await fs.readFile(EXCLUSIONS_PATH, "utf8"),
  );
  const excludedCodes = new Set(
    Object.keys(exclusionCatalog).map((code) => code.toUpperCase()),
  );

  const response = await fetch(SOURCE_URL, {
    headers: {
      "User-Agent": "Rotamio airport catalog builder",
    },
  });

  if (!response.ok) {
    throw new Error(`Airport source fetch failed with ${response.status}`);
  }

  const text = await response.text();
  const rows = parseCsv(text);
  const results = [];

  for (const row of rows) {
    const code = String(row.iata_code ?? "")
      .trim()
      .toUpperCase();

    if (!/^[A-Z]{3}$/.test(code)) {
      continue;
    }

    if (excludedCodes.has(code)) {
      continue;
    }

    if (String(row.scheduled_service ?? "").trim().toLowerCase() !== "yes") {
      continue;
    }

    const type = String(row.type ?? "").trim();

    if (!ALLOWED_TYPES.has(type)) {
      continue;
    }

    const curated = marketingCatalog[code];
    const countryCode = String(curated?.countryCode ?? row.iso_country ?? "")
      .trim()
      .toUpperCase();

    if (!/^[A-Z]{2}$/.test(countryCode)) {
      continue;
    }

    const airport = String(curated?.airport ?? row.name ?? code).trim();

    if (!airport || !isCivilAirportName(airport)) {
      continue;
    }

    const city = String(
      curated?.city ?? row.municipality ?? row.iso_region ?? "",
    ).trim();

    if (!city) {
      continue;
    }

    const country = String(
      curated?.country ?? regionNames.of(countryCode) ?? countryCode,
    ).trim();
    const region = String(
      curated?.region ?? pickRegion(String(row.continent ?? "").trim(), country),
    ).trim();
    const marketingPriority = Number(curated?.marketingPriority ?? 1);
    const latitude = Number.parseFloat(String(row.latitude_deg ?? ""));
    const longitude = Number.parseFloat(String(row.longitude_deg ?? ""));
    const popularityScore =
      (POPULARITY_OVERRIDES[code] ?? 0) +
      marketingPriority * 22 +
      getTypeScore(type) +
      (countryCode === "TR" ? 12 : 0);

    results.push({
      airport,
      city,
      code,
      country,
      countryCode,
      label: `${airport} · ${city}, ${country}`,
      marketingPriority,
      popularityScore,
      region,
      lat: Number.isFinite(latitude) ? latitude : null,
      lon: Number.isFinite(longitude) ? longitude : null,
      type,
      scheduledService: true,
      searchText: normalizeSearchText(
        [code, airport, city, country, countryCode].join(" "),
      ),
    });
  }

  results.sort((left, right) => {
    if (right.popularityScore !== left.popularityScore) {
      return right.popularityScore - left.popularityScore;
    }

    if (right.marketingPriority !== left.marketingPriority) {
      return right.marketingPriority - left.marketingPriority;
    }

    if (left.countryCode === "TR" && right.countryCode !== "TR") {
      return -1;
    }

    if (left.countryCode !== "TR" && right.countryCode === "TR") {
      return 1;
    }

    return left.airport.localeCompare(right.airport, "tr");
  });

  await fs.writeFile(OUTPUT_PATH, `${JSON.stringify(results, null, 2)}\n`, "utf8");

  console.log(
    JSON.stringify(
      {
        output: OUTPUT_PATH,
        airports: results.length,
      },
      null,
      2,
    ),
  );
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});

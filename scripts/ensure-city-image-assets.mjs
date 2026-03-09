import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { spawnSync } from "node:child_process";
import airportCatalog from "../data/airport-catalog.json" with { type: "json" };
import airportSearchCatalog from "../data/airport-search-catalog.json" with { type: "json" };
import citySeeds from "../data/city-image-seeds.json" with { type: "json" };

const projectRoot = process.cwd();
const seedsPath = path.join(projectRoot, "data", "city-image-seeds.json");
const manifestPath = path.join(projectRoot, "public", "images", "cities", "manifest.json");

const args = Object.fromEntries(
  process.argv.slice(2).map((item) => {
    const [key, value = "true"] = item.replace(/^--/, "").split("=");
    return [key, value];
  }),
);

const aliasCodes = {
  ANK: "ESB",
  BUH: "OTP",
  IZM: "ADB",
  JED: "JED",
  LON: "LHR",
  MIL: "MXP",
  NYC: "JFK",
  OSA: "KIX",
  PAR: "CDG",
  ROM: "FCO",
  SEL: "ICN",
  STO: "ARN",
  TYO: "HND",
  YTO: "YYZ",
};

const airportSlugOverrides = {
  ANK: "ankara",
  ADB: "izmir",
  ARN: "stockholm",
  AYT: "antalya",
  ATH: "athens",
  AUH: "abu-dhabi",
  BLL: "billund",
  BCN: "barcelona",
  BEG: "belgrade",
  BER: "berlin",
  BKK: "bangkok",
  BRI: "bari",
  BRU: "brussels",
  BUD: "budapest",
  BUH: "bucharest",
  BGY: "milan",
  BVA: "paris",
  CAI: "cairo",
  CRL: "brussels",
  CLJ: "cluj-napoca",
  CGN: "cologne",
  CDG: "paris",
  CPH: "copenhagen",
  CIA: "rome",
  DBV: "dubrovnik",
  DNZ: "denizli",
  DMM: "dammam",
  DOH: "doha",
  DXB: "dubai",
  DWC: "dubai",
  DYU: "dushanbe",
  ECN: "nicosia",
  EDI: "edinburgh",
  EWR: "new-york",
  ESB: "ankara",
  FCO: "rome",
  FRA: "frankfurt",
  GOT: "goteborg",
  GYD: "baku",
  HAM: "hamburg",
  HEL: "helsinki",
  HER: "heraklion",
  HND: "tokyo",
  ICN: "seoul",
  IZM: "izmir",
  IST: "istanbul",
  ITM: "osaka",
  JFK: "new-york",
  KIX: "osaka",
  KUL: "kuala-lumpur",
  KUT: "kutaisi",
  LBG: "paris",
  LAX: "los-angeles",
  LGA: "new-york",
  LIS: "lisbon",
  LON: "london",
  LJU: "ljubljana",
  LIN: "milan",
  LTN: "london",
  MLA: "valletta",
  MAD: "madrid",
  MAN: "manchester",
  MIA: "miami",
  MIL: "milan",
  MUC: "munich",
  MXP: "milan",
  NAP: "naples",
  NYC: "new-york",
  OSA: "osaka",
  OSL: "oslo",
  ORY: "paris",
  PAR: "paris",
  PMO: "palermo",
  PRN: "pristina",
  PRG: "prague",
  ROM: "rome",
  RIX: "riga",
  RMO: "chisinau",
  RUH: "riyadh",
  SEL: "seoul",
  SAW: "istanbul",
  SEN: "london",
  SIN: "singapore",
  SJJ: "sarajevo",
  SKP: "skopje",
  SOF: "sofia",
  SPU: "split",
  STN: "london",
  STO: "stockholm",
  SKG: "thessaloniki",
  SWF: "new-york",
  TBS: "tbilisi",
  TSF: "venice",
  TIA: "tirana",
  NRT: "tokyo",
  TYO: "tokyo",
  VLC: "valencia",
  VCE: "venice",
  VIE: "vienna",
  WAW: "warsaw",
  YTO: "toronto",
  YUL: "montreal",
  YYZ: "toronto",
  ZAG: "zagreb",
};

const queryCityOverrides = {
  "abu-dhabi": "Abu Dhabi",
  cairo: "Cairo",
  chisinau: "Chisinau",
  copenhagen: "Copenhagen",
  dammam: "Dammam",
  denizli: "Denizli",
  dushanbe: "Dushanbe",
  goteborg: "Gothenburg",
  heraklion: "Heraklion",
  helsinki: "Helsinki",
  jeddah: "Jeddah",
  "kuala-lumpur": "Kuala Lumpur",
  ljubljana: "Ljubljana",
  nicosia: "Nicosia",
  "new-york": "New York",
  oslo: "Oslo",
  pristina: "Pristina",
  riga: "Riga",
  riyadh: "Riyadh",
  stockholm: "Stockholm",
  valletta: "Valletta",
};

const queryOverrides = {
  copenhagen: {
    wide: "Copenhagen skyline Nyhavn",
    card: "Copenhagen Nyhavn street city",
  },
  cairo: {
    wide: "Cairo skyline Egypt",
    card: "Cairo old town street",
  },
  chisinau: {
    wide: "Chisinau skyline Moldova",
    card: "Chisinau street city",
  },
  dammam: {
    wide: "Dammam corniche skyline",
    card: "Dammam waterfront city",
  },
  denizli: {
    wide: "Denizli city Turkey",
    card: "Denizli street city",
  },
  dushanbe: {
    wide: "Dushanbe skyline Tajikistan",
    card: "Dushanbe street city",
  },
  heraklion: {
    wide: "Heraklion waterfront Crete",
    card: "Heraklion old town street",
  },
  nicosia: {
    wide: "Nicosia Cyprus skyline",
    card: "Nicosia old town street",
  },
  goteborg: {
    wide: "Gothenburg waterfront skyline",
    card: "Gothenburg canal street city",
  },
  helsinki: {
    wide: "Helsinki waterfront skyline",
    card: "Helsinki street city",
  },
  ljubljana: {
    wide: "Ljubljana skyline Slovenia",
    card: "Ljubljana old town street",
  },
  jeddah: {
    wide: "Jeddah waterfront skyline",
    card: "Jeddah old town street",
  },
  oslo: {
    wide: "Oslo waterfront skyline",
    card: "Oslo street city",
  },
  pristina: {
    wide: "Pristina skyline Kosovo",
    card: "Pristina street city",
  },
  riga: {
    wide: "Riga skyline Latvia",
    card: "Riga old town street",
  },
  riyadh: {
    wide: "Riyadh skyline Saudi Arabia",
    card: "Riyadh city street",
  },
  stockholm: {
    wide: "Stockholm skyline waterfront",
    card: "Stockholm gamla stan street",
  },
  valletta: {
    wide: "Valletta skyline Malta",
    card: "Valletta old town street",
  },
};

function normalizeSlug(value) {
  return value
    .trim()
    .toLowerCase()
    .replace(/\s*\([^)]*\)/g, "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function parseCsv(value) {
  return value
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);
}

function sanitizePlaceName(value) {
  return (value ?? "")
    .replace(/\s*\([^)]*\)/g, "")
    .replace(/^Ed\s+/i, "")
    .replace(/\s{2,}/g, " ")
    .trim();
}

function resolveAliasCode(code) {
  return aliasCodes[code.toUpperCase()] ?? code.toUpperCase();
}

function buildSearchMaps() {
  const catalogMap = new Map(
    Object.entries(airportCatalog).map(([code, entry]) => [code.toUpperCase(), entry]),
  );
  const searchMap = new Map(
    airportSearchCatalog.map((entry) => [entry.code.toUpperCase(), entry]),
  );

  return { catalogMap, searchMap };
}

function getDisplayCityForCode(code, maps) {
  const upperCode = resolveAliasCode(code);
  const catalogEntry = maps.catalogMap.get(upperCode);
  const searchEntry = maps.searchMap.get(upperCode);

  return (
    sanitizePlaceName(catalogEntry?.city) ||
    sanitizePlaceName(searchEntry?.city) ||
    upperCode
  );
}

function getDisplayCountryForCode(code, maps) {
  const upperCode = resolveAliasCode(code);
  const catalogEntry = maps.catalogMap.get(upperCode);
  const searchEntry = maps.searchMap.get(upperCode);

  return (
    sanitizePlaceName(catalogEntry?.country) ||
    sanitizePlaceName(searchEntry?.country) ||
    ""
  );
}

function getRegionForCode(code, maps) {
  const upperCode = resolveAliasCode(code);
  const catalogEntry = maps.catalogMap.get(upperCode);
  const searchEntry = maps.searchMap.get(upperCode);

  return sanitizePlaceName(catalogEntry?.region || searchEntry?.region || "");
}

function buildQueries({ slug, city, region }) {
  if (queryOverrides[slug]) {
    return queryOverrides[slug];
  }

  const queryCity = queryCityOverrides[slug] ?? city;
  const lowerRegion = region.toLowerCase();

  if (lowerRegion.includes("avrupa")) {
    return {
      wide: `${queryCity} skyline`,
      card: `${queryCity} old town street`,
    };
  }

  if (lowerRegion.includes("körfez")) {
    return {
      wide: `${queryCity} skyline`,
      card: `${queryCity} waterfront city`,
    };
  }

  if (lowerRegion.includes("asya")) {
    return {
      wide: `${queryCity} skyline`,
      card: `${queryCity} street city`,
    };
  }

  return {
    wide: `${queryCity} skyline`,
    card: `${queryCity} city travel`,
  };
}

async function readManifestSlugs() {
  try {
    const raw = await readFile(manifestPath, "utf8");
    const manifest = JSON.parse(raw);
    return new Set((manifest.cities ?? []).map((entry) => entry.slug));
  } catch {
    return new Set();
  }
}

function getRequestedCodes(manifestSlugs) {
  if (args.codes) {
    return parseCsv(args.codes).map((code) => resolveAliasCode(code));
  }

  if (args.cities) {
    const requestedSlugs = new Set(parseCsv(args.cities).map((item) => normalizeSlug(item)));
    return airportSearchCatalog
      .filter((entry) => requestedSlugs.has(normalizeSlug(sanitizePlaceName(entry.city))))
      .map((entry) => resolveAliasCode(entry.code));
  }

  const limit = Number(args.limit ?? 12);
  const existingSeedSlugs = new Set(citySeeds.map((seed) => seed.slug));

  return airportSearchCatalog
    .filter((entry) => {
      const city = sanitizePlaceName(entry.city);
      const slug =
        airportSlugOverrides[resolveAliasCode(entry.code)] ?? normalizeSlug(city);
      return Boolean(slug) && (!existingSeedSlugs.has(slug) || !manifestSlugs.has(slug));
    })
    .sort((left, right) => right.popularityScore - left.popularityScore)
    .slice(0, limit)
    .map((entry) => resolveAliasCode(entry.code));
}

function runNodeScript(scriptPath, scriptArgs) {
  const result = spawnSync(
    process.execPath,
    ["--env-file=.env.local", scriptPath, ...scriptArgs],
    {
      cwd: projectRoot,
      stdio: "inherit",
    },
  );

  if (result.status !== 0) {
    throw new Error(`${path.basename(scriptPath)} başarısız oldu.`);
  }
}

const maps = buildSearchMaps();
const existingSeedMap = new Map(citySeeds.map((seed) => [seed.slug, seed]));
const manifestSlugs = await readManifestSlugs();
const requestedCodes = [...new Set(getRequestedCodes(manifestSlugs))];
const seeds = [...citySeeds];
const slugsToSync = new Set();

for (const code of requestedCodes) {
  const city = getDisplayCityForCode(code, maps);
  const country = getDisplayCountryForCode(code, maps);
  const region = getRegionForCode(code, maps);
  const slug =
    airportSlugOverrides[resolveAliasCode(code)] ?? normalizeSlug(city);
  const canonicalCity = queryCityOverrides[slug] ?? city;
  const queries = buildQueries({ slug, city: canonicalCity, region });

  if (!slug) {
    continue;
  }

  const existingSeed = existingSeedMap.get(slug);

  if (!existingSeed) {
    const seed = {
      slug,
      city: canonicalCity,
      country,
      queries,
    };

    seeds.push(seed);
    existingSeedMap.set(slug, seed);
    console.log(`seed eklendi: ${slug}`);
  } else {
    let updated = false;

    if (existingSeed.city !== canonicalCity) {
      existingSeed.city = canonicalCity;
      updated = true;
    }

    if (JSON.stringify(existingSeed.queries) !== JSON.stringify(queries)) {
      existingSeed.queries = queries;
      updated = true;
    }

    if (updated) {
      console.log(`seed güncellendi: ${slug}`);
    }
  }

  if (args.force === "true" || !manifestSlugs.has(slug)) {
    slugsToSync.add(slug);
  }
}

if (seeds.length !== citySeeds.length) {
  seeds.sort((left, right) => left.slug.localeCompare(right.slug));
  await writeFile(seedsPath, `${JSON.stringify(seeds, null, 2)}\n`, "utf8");
}

if (!slugsToSync.size) {
  console.log("Eksik şehir görseli bulunmadı.");
  process.exit(0);
}

const selectedSlugs = [...slugsToSync].sort();
console.log(`senkronlanacak şehirler: ${selectedSlugs.join(", ")}`);

runNodeScript(path.join(projectRoot, "scripts", "sync-pexels-city-images.mjs"), [
  `--cities=${selectedSlugs.join(",")}`,
]);
runNodeScript(path.join(projectRoot, "scripts", "normalize-city-image-manifest.mjs"), []);
runNodeScript(path.join(projectRoot, "scripts", "score-city-image-library.mjs"), []);
runNodeScript(path.join(projectRoot, "scripts", "upload-r2-images.mjs"), [
  `--paths=${[
    "images/cities/manifest.json",
    ...selectedSlugs.map((slug) => `images/cities/${slug}`),
  ].join(",")}`,
]);

console.log(`tamamlandı: ${selectedSlugs.length} şehir işlendi`);

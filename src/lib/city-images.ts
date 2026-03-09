import { existsSync, readdirSync } from "node:fs";
import path from "node:path";
import cityManifestJson from "@/../public/images/cities/manifest.json";
import heroManifestJson from "@/../public/images/hero/manifest.json";
import cityImageQualityJson from "@/../data/city-image-quality.json";
import {
  getDisplayPlaceName,
  getRouteThemeTags,
} from "@/lib/airport-catalog";
import { assetUrl } from "@/lib/site";

type CityImageVariant = "wide" | "card";
type ImageTheme =
  | "architecture"
  | "city-break"
  | "coast"
  | "market"
  | "night"
  | "old-town"
  | "skyline"
  | "street"
  | "summer"
  | "waterfront";

interface CityImageItem {
  alt: string;
  file: string;
  height: number;
  pexelsId: number;
  photographer: string;
  photographerUrl: string;
  pexelsUrl: string;
  width: number;
}

interface CityImageEntry {
  city: string;
  country: string;
  slug: string;
  updatedAt: string;
  variants: Record<CityImageVariant, CityImageItem[]>;
}

interface CityImageManifest {
  cities: CityImageEntry[];
  generatedAt: string;
  note: string;
  source: string;
}

interface HeroImageManifest {
  hero: string[];
  spotlight?: string[];
}

interface CityImageQualityEntry {
  aspectScore: number;
  blacklisted: boolean;
  cityMatchScore: number;
  fileSizeBytes: number;
  fileSizeScore: number;
  foreignCityRisk: number;
  genericStockRisk: number;
  preferred: boolean;
  qualityScore: number;
  title: string;
  travelQualityScore: number;
  usable: boolean;
  variant: CityImageVariant;
}

interface CityImageQualityManifest {
  generatedAt: string;
  images: Record<string, CityImageQualityEntry>;
  note: string;
}

export interface ResolvedCityImage extends CityImageItem {
  src: string;
}

const manifest = cityManifestJson as CityImageManifest;
const heroManifest = heroManifestJson as HeroImageManifest;
const qualityManifest = cityImageQualityJson as CityImageQualityManifest;
const cityMap = new Map(manifest.cities.map((entry) => [entry.slug, entry]));
const imageQualityMap = qualityManifest.images ?? {};
const themeKeywordMap: Record<ImageTheme, string[]> = {
  architecture: [
    "architecture",
    "archway",
    "bridge",
    "building",
    "cathedral",
    "church",
    "dome",
    "mosque",
    "opera",
    "palace",
    "temple",
    "tower",
  ],
  "city-break": [
    "alley",
    "bazaar",
    "boulevard",
    "cafe",
    "canal",
    "city",
    "corner",
    "downtown",
    "pedestrian",
    "street",
    "tram",
    "urban",
  ],
  coast: [
    "beach",
    "coast",
    "coastal",
    "harbor",
    "harbour",
    "marina",
    "sea",
    "seafront",
    "shore",
    "waterfront",
  ],
  market: ["bazaar", "food", "market", "shop", "street-food", "tuk-tuk"],
  night: [
    "dusk",
    "evening",
    "illumined",
    "illuminated",
    "night",
    "nightlife",
    "rainy",
    "twilight",
  ],
  "old-town": [
    "ancient",
    "bazaar",
    "cobblestone",
    "historic",
    "history",
    "old",
    "traditional",
    "venetian",
  ],
  skyline: [
    "aerial",
    "cityscape",
    "panoramic",
    "reflection",
    "skyline",
    "sunset",
    "view",
  ],
  street: [
    "avenue",
    "crosswalk",
    "downtown",
    "road",
    "street",
    "tram",
    "traffic",
    "walk",
  ],
  summer: [
    "beach",
    "blue-sky",
    "boulevard",
    "coast",
    "sunny",
    "sunset",
    "tropical",
  ],
  waterfront: [
    "bay",
    "bosphorus",
    "canal",
    "harbor",
    "harbour",
    "marina",
    "river",
    "riverfront",
    "waterfront",
  ],
};
const routeTagThemeMap: Record<string, ImageTheme[]> = {
  "avrupa": ["old-town", "architecture", "city-break", "street"],
  "hafta-sonu": ["city-break", "street", "old-town", "night"],
  "vizesiz": ["waterfront", "coast", "old-town", "city-break"],
  "yurt-disi": ["city-break", "architecture", "old-town", "skyline"],
  "yurt-ici": ["coast", "summer", "street", "waterfront"],
};
const variantThemeBias: Record<CityImageVariant, ImageTheme[]> = {
  wide: ["skyline", "waterfront", "coast", "architecture"],
  card: ["city-break", "street", "old-town", "market", "night"],
};

const airportOverrides: Record<string, string> = {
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
  SAO: "sao",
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
  TIA: "tirana",
  TSF: "venice",
  NRT: "tokyo",
  TYO: "tokyo",
  URA: "uralsk",
  VLC: "valencia",
  VCE: "venice",
  VIE: "vienna",
  WAW: "warsaw",
  YVR: "vancouver",
  YTO: "toronto",
  YUL: "montreal",
  YYZ: "toronto",
  ZAG: "zagreb",
};

const slugAliases: Record<string, string> = {
  "abu-dhabi": "abu-dhabi",
  abudhabi: "abu-dhabi",
  amsterdam: "amsterdam",
  ankara: "ankara",
  antalya: "antalya",
  athens: "athens",
  atina: "athens",
  baku: "baku",
  bangkok: "bangkok",
  bari: "bari",
  cairo: "cairo",
  barcelona: "barcelona",
  belgrad: "belgrade",
  belgrade: "belgrade",
  berlin: "berlin",
  brussels: "brussels",
  bruksel: "brussels",
  bucharest: "bucharest",
  budapest: "budapest",
  chisinau: "chisinau",
  cluj: "cluj-napoca",
  "cluj-napoca": "cluj-napoca",
  cologne: "cologne",
  copenhagen: "copenhagen",
  dammam: "dammam",
  denizli: "denizli",
  doha: "doha",
  dubrovnik: "dubrovnik",
  dubai: "dubai",
  dusanbe: "dushanbe",
  dushanbe: "dushanbe",
  edinburgh: "edinburgh",
  frankfurt: "frankfurt",
  goteborg: "goteborg",
  gothenburg: "goteborg",
  hamburg: "hamburg",
  helsinki: "helsinki",
  heraklion: "heraklion",
  istanbul: "istanbul",
  izmir: "izmir",
  jeddah: "jeddah",
  kahire: "cairo",
  kandiye: "heraklion",
  kisinev: "chisinau",
  "london-essex": "london",
  "southend-on-sea-essex": "london",
  "luton-luton": "london",
  kutaisi: "kutaisi",
  "kuala-lumpur": "kuala-lumpur",
  kualalumpur: "kuala-lumpur",
  lefkosa: "nicosia",
  lefkosia: "nicosia",
  ljubljana: "ljubljana",
  lisbon: "lisbon",
  lizbon: "lisbon",
  london: "london",
  "los-angeles": "los-angeles",
  losangeles: "los-angeles",
  koln: "cologne",
  madrid: "madrid",
  manchester: "manchester",
  miami: "miami",
  milan: "milan",
  milano: "milan",
  segrate: "milan",
  montreal: "montreal",
  munich: "munich",
  naples: "naples",
  napoli: "naples",
  nicosia: "nicosia",
  "new-york": "new-york",
  newburgh: "new-york",
  newyork: "new-york",
  osaka: "osaka",
  paris: "paris",
  palermo: "palermo",
  podgorica: "podgorica",
  porto: "porto",
  prague: "prague",
  pristine: "pristina",
  pristina: "pristina",
  riga: "riga",
  riyadh: "riyadh",
  roma: "rome",
  rome: "rome",
  sao: "sao",
  "sao-paulo": "sao",
  saraybosna: "sarajevo",
  sarajevo: "sarajevo",
  seoul: "seoul",
  singapore: "singapore",
  skopje: "skopje",
  sofia: "sofia",
  sofya: "sofia",
  stockholm: "stockholm",
  split: "split",
  thessaloniki: "thessaloniki",
  tbilisi: "tbilisi",
  tiflis: "tbilisi",
  tirana: "tirana",
  tiran: "tirana",
  tokyo: "tokyo",
  toronto: "toronto",
  uskup: "skopje",
  valencia: "valencia",
  valletta: "valletta",
  venezia: "venice",
  venedik: "venice",
  venice: "venice",
  vienna: "vienna",
  uralsk: "uralsk",
  oral: "uralsk",
  vancouver: "vancouver",
  warsaw: "warsaw",
  zagreb: "zagreb",
};

const heroCandidates = [
  "/images/hero/rotamio-hero.webp",
  "/images/hero/rotamio-hero.jpg",
  "/images/hero/rotamio-hero.jpeg",
  "/images/hero/rotamio-hero.png",
];

const spotlightCandidates = [
  "/images/hero/rotamio-spotlight.webp",
  "/images/hero/rotamio-spotlight.jpg",
  "/images/hero/rotamio-spotlight.jpeg",
  "/images/hero/rotamio-spotlight.png",
];

const heroDirectory = path.join(process.cwd(), "public", "images", "hero");
const imageExtensions = new Set([".jpg", ".jpeg", ".png", ".webp", ".avif"]);

function normalizeSlug(value: string) {
  return value
    .trim()
    .toLowerCase()
    .replace(/\s*\([^)]*\)/g, "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function resolveSlug(input: string) {
  const normalized = normalizeSlug(input);
  return slugAliases[normalized] ?? normalized;
}

function readPublicImage(candidate: string) {
  const diskPath = path.join(
    process.cwd(),
    "public",
    candidate.replace(/^\/+/, "").replaceAll("/", path.sep),
  );

  return existsSync(diskPath);
}

function listPublicImages(directoryPath: string, matcher?: (file: string) => boolean) {
  if (!existsSync(directoryPath)) {
    return [];
  }

  return readdirSync(directoryPath)
    .filter((file) => imageExtensions.has(path.extname(file).toLowerCase()))
    .filter((file) => (matcher ? matcher(file) : true))
    .sort((left, right) =>
      left.localeCompare(right, undefined, { numeric: true, sensitivity: "base" }),
    )
    .map((file) => assetUrl(`/images/hero/${file}`));
}

function listManifestHeroImages(files: string[] = []) {
  return files
    .filter(Boolean)
    .map((file) => assetUrl(`/images/hero/${file.replace(/^\/+/, "")}`));
}

function resolveCityEntry(slug: string) {
  return cityMap.get(resolveSlug(slug)) ?? null;
}

function toResolvedImage(item: CityImageItem): ResolvedCityImage {
  return {
    ...item,
    src: assetUrl(item.file),
  };
}

function getImageQuality(item: CityImageItem) {
  return imageQualityMap[item.file] ?? null;
}

function hashContextKey(value: string) {
  let hash = 0;

  for (let index = 0; index < value.length; index += 1) {
    hash = (hash * 31 + value.charCodeAt(index)) >>> 0;
  }

  return hash;
}

function buildTokenText(
  entry: CityImageEntry,
  item: CityImageItem,
  variant: CityImageVariant,
) {
  return [
    entry.city,
    entry.country,
    variant,
    item.alt,
    item.file,
    item.pexelsUrl,
  ]
    .join(" ")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ");
}

function inferImageThemes(
  entry: CityImageEntry,
  item: CityImageItem,
  variant: CityImageVariant,
) {
  const text = buildTokenText(entry, item, variant);
  const themes = new Set<ImageTheme>();

  for (const [theme, keywords] of Object.entries(themeKeywordMap) as Array<
    [ImageTheme, string[]]
  >) {
    if (keywords.some((keyword) => text.includes(keyword))) {
      themes.add(theme);
    }
  }

  if (themes.has("coast")) {
    themes.add("waterfront");
    themes.add("summer");
  }

  if (themes.has("old-town") || themes.has("street") || themes.has("architecture")) {
    themes.add("city-break");
  }

  if (themes.has("skyline") && variant === "wide") {
    themes.add("architecture");
  }

  return [...themes];
}

function getPreferredThemes(
  destinationCode: string,
  variant: CityImageVariant,
  role: string,
) {
  const preferredThemes = new Set<ImageTheme>(variantThemeBias[variant]);
  const routeTags = getRouteThemeTags(destinationCode);

  for (const routeTag of routeTags) {
    for (const theme of routeTagThemeMap[routeTag] ?? []) {
      preferredThemes.add(theme);
    }
  }

  if (role.includes("spotlight")) {
    preferredThemes.add("waterfront");
    preferredThemes.add("skyline");
  }

  if (role.includes("route-og")) {
    preferredThemes.add("skyline");
    preferredThemes.add("architecture");
  }

  return [...preferredThemes];
}

function scoreImageAgainstThemes(
  item: CityImageItem,
  itemThemes: ImageTheme[],
  preferredThemes: ImageTheme[],
  index: number,
) {
  const themeSet = new Set(itemThemes);
  const quality = getImageQuality(item);
  let score = 0;

  for (const [preferredIndex, theme] of preferredThemes.entries()) {
    if (themeSet.has(theme)) {
      score += Math.max(12 - preferredIndex, 3);
    }
  }

  if (!itemThemes.length) {
    score -= 2;
  }

  score += quality?.qualityScore ? quality.qualityScore * 0.8 : 0;

  if (quality?.preferred) {
    score += 28;
  }

  if (quality?.genericStockRisk) {
    score -= quality.genericStockRisk * 0.15;
  }

  if (quality?.foreignCityRisk) {
    score -= quality.foreignCityRisk * 0.45;
  }

  return score - index * 0.15;
}

export function getCityImageBySlug(
  slug: string,
  variant: CityImageVariant = "wide",
  index = 0,
) {
  const entry = resolveCityEntry(slug);
  const variantItems = entry?.variants[variant] ?? [];
  const nonBlacklistedItems = variantItems.filter(
    (item) => !getImageQuality(item)?.blacklisted,
  );
  const usableItems = nonBlacklistedItems.filter(
    (item) => getImageQuality(item)?.usable ?? true,
  );
  const items =
    usableItems.length ? usableItems : nonBlacklistedItems.length ? nonBlacklistedItems : variantItems;

  if (!items.length) {
    return null;
  }

  const sortedItems = [...items].sort((left, right) => {
    const leftScore = getImageQuality(left)?.qualityScore ?? 0;
    const rightScore = getImageQuality(right)?.qualityScore ?? 0;
    const leftPreferred = getImageQuality(left)?.preferred ? 1 : 0;
    const rightPreferred = getImageQuality(right)?.preferred ? 1 : 0;

    return rightPreferred - leftPreferred || rightScore - leftScore;
  });

  return toResolvedImage(sortedItems[index % sortedItems.length] ?? sortedItems[0]);
}

export function getCityImageForContext(
  slug: string,
  variant: CityImageVariant = "wide",
  contextKey = "default",
  preferredThemes: ImageTheme[] = [],
) {
  const entry = resolveCityEntry(slug);
  const variantItems = entry?.variants[variant] ?? [];
  const nonBlacklistedItems = variantItems.filter(
    (item) => !getImageQuality(item)?.blacklisted,
  );
  const usableItems = nonBlacklistedItems.filter(
    (item) => getImageQuality(item)?.usable ?? true,
  );
  const items =
    usableItems.length ? usableItems : nonBlacklistedItems.length ? nonBlacklistedItems : variantItems;

  if (!entry || !items.length) {
    return null;
  }

  const scoredItems = items
    .map((item, index) => ({
      index,
      item,
      score: scoreImageAgainstThemes(
        item,
        inferImageThemes(entry, item, variant),
        preferredThemes,
        index,
      ),
    }))
    .sort((left, right) => right.score - left.score);
  const strongestScore = scoredItems[0]?.score ?? 0;
  const pool =
    strongestScore > 0
      ? scoredItems.filter((candidate) => candidate.score >= strongestScore - 2)
      : scoredItems;
  const index = hashContextKey(
    `${resolveSlug(slug)}:${variant}:${contextKey}`,
  ) % pool.length;

  return toResolvedImage(pool[index]?.item ?? items[0]);
}

export function getAirportImage(
  code: string,
  variant: CityImageVariant = "wide",
  index = 0,
) {
  const upperCode = code.toUpperCase();
  const airportSlug =
    airportOverrides[upperCode] ?? resolveSlug(getDisplayPlaceName(upperCode));

  return (
    getCityImageBySlug(airportSlug, variant, index) ?? null
  );
}

export function getAirportImageForContext(
  code: string,
  variant: CityImageVariant = "wide",
  contextKey = "default",
  preferredThemes: ImageTheme[] = [],
) {
  const upperCode = code.toUpperCase();
  const airportSlug =
    airportOverrides[upperCode] ?? resolveSlug(getDisplayPlaceName(upperCode));

  return (
    getCityImageForContext(airportSlug, variant, contextKey, preferredThemes) ??
    null
  );
}

export function getRouteImage(
  originCode: string,
  destinationCode: string,
  variant: CityImageVariant = "wide",
  role = "route",
) {
  const preferredThemes = getPreferredThemes(destinationCode, variant, role);

  return getAirportImageForContext(
    destinationCode,
    variant,
    `${originCode.toUpperCase()}:${destinationCode.toUpperCase()}:${role}`,
    preferredThemes,
  );
}

export function getHeroImage() {
  const heroImages = getHeroImages();

  if (heroImages.length) {
    return heroImages[0];
  }

  return (
    getCityImageBySlug("istanbul", "wide", 0)?.src ??
    assetUrl("/images/cities/istanbul/istanbul-wide-01.jpeg")
  );
}

export function getHeroImages() {
  const manifestHeroImages = listManifestHeroImages(heroManifest.hero);

  if (manifestHeroImages.length) {
    return manifestHeroImages;
  }

  const explicitHeroImages = listPublicImages(heroDirectory, (file) =>
    /^rotamio-hero(?:-[\w-]+)?\./i.test(file),
  );

  if (explicitHeroImages.length) {
    return explicitHeroImages;
  }

  const singleNamedHero = heroCandidates.find(readPublicImage);

  if (singleNamedHero) {
    return [assetUrl(singleNamedHero)];
  }

  const fallbackFolderImages = listPublicImages(
    heroDirectory,
    (file) => !/spotlight/i.test(file),
  );

  if (fallbackFolderImages.length) {
    return fallbackFolderImages;
  }

  const fallbackImage =
    getCityImageBySlug("istanbul", "wide", 0)?.src ??
    assetUrl("/images/cities/istanbul/istanbul-wide-01.jpeg");

  return [fallbackImage];
}

export function getSpotlightImage() {
  const manifestSpotlightImages = listManifestHeroImages(heroManifest.spotlight);

  if (manifestSpotlightImages.length) {
    return manifestSpotlightImages[0];
  }

  const customSpotlight = spotlightCandidates.find(readPublicImage);

  if (customSpotlight) {
    return assetUrl(customSpotlight);
  }

  return getCityImageBySlug("paris", "wide", 0)?.src ?? getHeroImage();
}

import { readFile, stat, writeFile } from "node:fs/promises";
import path from "node:path";
import citySeeds from "../data/city-image-seeds.json" with { type: "json" };
import curation from "../data/city-image-curation.json" with { type: "json" };

const projectRoot = process.cwd();
const manifestPath = path.join(projectRoot, "public", "images", "cities", "manifest.json");
const outputPath = path.join(projectRoot, "data", "city-image-quality.json");
const publicRoot = path.join(projectRoot, "public");

const positiveKeywords = [
  "aerial",
  "architecture",
  "avenue",
  "bazaar",
  "bridge",
  "canal",
  "cathedral",
  "center",
  "city",
  "cityscape",
  "coast",
  "cobblestone",
  "district",
  "downtown",
  "harbor",
  "harbour",
  "historic",
  "marina",
  "market",
  "mosque",
  "old town",
  "opera",
  "panorama",
  "panoramic",
  "pedestrian",
  "river",
  "riverfront",
  "shore",
  "skyline",
  "square",
  "street",
  "sunset",
  "town",
  "tram",
  "urban",
  "view",
  "waterfront",
];

const strongNegativeKeywords = [
  "ammeter",
  "berries",
  "close up",
  "close-up",
  "coffee",
  "cup",
  "desert",
  "dog",
  "face",
  "flower",
  "fruit",
  "gauge",
  "hand",
  "interior",
  "laptop",
  "portrait",
  "room",
  "seat",
  "selfie",
];

const softNegativeKeywords = [
  "animal",
  "beach chair",
  "boy",
  "car",
  "cars",
  "cat ",
  "cyclist",
  "food",
  "girl",
  "horse",
  "man ",
  "motorcycle",
  "people",
  "person",
  "woman",
];

function normalizeText(value) {
  return (value ?? "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

function slugToPhrase(value) {
  return normalizeText(value).replace(/-/g, " ");
}

function buildCityTokens() {
  const map = new Map();

  for (const seed of citySeeds) {
    const phrases = new Set([
      slugToPhrase(seed.slug),
      normalizeText(seed.city),
      ...normalizeText(seed.city)
        .split(" ")
        .filter((token) => token.length >= 4),
    ]);

    map.set(seed.slug, [...phrases].filter(Boolean));
  }

  return map;
}

function decodePexelsTitle(url) {
  const lastSegment = (url ?? "").split("/").filter(Boolean).pop() ?? "";

  return normalizeText(decodeURIComponent(lastSegment.replace(/-\d+$/, "").replace(/-/g, " ")));
}

function computeAspectScore(width, height, variant) {
  const ratio = width / Math.max(height, 1);

  if (variant === "wide") {
    if (ratio >= 1.45 && ratio <= 2.2) {
      return 12;
    }

    if (ratio >= 1.25 && ratio <= 2.5) {
      return 8;
    }

    return 2;
  }

  if (ratio >= 0.6 && ratio <= 0.9) {
    return 12;
  }

  if (ratio >= 0.5 && ratio <= 1.05) {
    return 8;
  }

  return 2;
}

function computeResolutionScore(width, height) {
  const megapixels = (width * height) / 1_000_000;

  if (megapixels >= 12) {
    return 12;
  }

  if (megapixels >= 8) {
    return 10;
  }

  if (megapixels >= 4) {
    return 7;
  }

  return 4;
}

function countKeywordHits(title, keywords) {
  return keywords.reduce((count, keyword) => count + (title.includes(keyword) ? 1 : 0), 0);
}

function computeLocationMatchScore(title, cityTokens, country) {
  const countryToken = normalizeText(country);
  let score = 0;

  if (cityTokens.some((token) => token && title.includes(token))) {
    score += 18;
  }

  if (countryToken && title.includes(countryToken)) {
    score += 8;
  }

  return score;
}

function computeForeignCityRisk(title, currentSlug, allCityTokens) {
  let risk = 0;

  for (const [slug, tokens] of allCityTokens.entries()) {
    if (slug === currentSlug) {
      continue;
    }

    if (tokens.some((token) => token && token.length >= 4 && title.includes(token))) {
      risk += 24;
      break;
    }
  }

  return risk;
}

function computeTravelSignalScore(title) {
  const hits = countKeywordHits(title, positiveKeywords);
  return Math.min(hits * 4, 20);
}

async function main() {
  const allCityTokens = buildCityTokens();
  const rawManifest = await readFile(manifestPath, "utf8");
  const manifest = JSON.parse(rawManifest);
  const imageOverrides = curation.images ?? {};
  const images = {};

  for (const city of manifest.cities ?? []) {
    const cityTokens = allCityTokens.get(city.slug) ?? [slugToPhrase(city.slug)];

    for (const variant of ["wide", "card"]) {
      for (const item of city.variants?.[variant] ?? []) {
        const filePath = path.join(publicRoot, item.file.replace(/^\/+/, "").replaceAll("/", path.sep));
        let fileStats = { size: 0 };

        try {
          fileStats = await stat(filePath);
        } catch {
          fileStats = { size: 0 };
        }
        const title = decodePexelsTitle(item.pexelsUrl);
        const override = imageOverrides[item.file] ?? {};
        const resolutionScore = computeResolutionScore(item.width, item.height);
        const aspectScore = computeAspectScore(item.width, item.height, variant);
        const locationMatchScore = computeLocationMatchScore(title, cityTokens, city.country);
        const travelSignalScore = computeTravelSignalScore(title);
        const genericRisk =
          countKeywordHits(title, strongNegativeKeywords) * 18 +
          countKeywordHits(title, softNegativeKeywords) * 7;
        const foreignCityRisk = computeForeignCityRisk(title, city.slug, allCityTokens);
        const fileSizeScore = Math.min(Math.round(fileStats.size / 60_000), 10);
        const preferred = Boolean(override.preferred);
        const blacklisted = Boolean(override.blacklisted);

        const qualityScore = Math.max(
          0,
          Math.min(
            100,
            34 +
              resolutionScore +
              aspectScore +
              locationMatchScore +
              travelSignalScore +
              fileSizeScore +
              (preferred ? 14 : 0) -
              genericRisk -
              foreignCityRisk -
              (blacklisted ? 100 : 0),
          ),
        );

        images[item.file] = {
          aspectScore,
          blacklisted,
          cityMatchScore: locationMatchScore,
          fileSizeBytes: fileStats.size,
          fileSizeScore,
          foreignCityRisk,
          genericStockRisk: genericRisk,
          preferred,
          qualityScore,
          title,
          travelQualityScore: travelSignalScore,
          usable: !blacklisted && qualityScore >= 28 && foreignCityRisk < 24,
          variant,
        };
      }
    }
  }

  const output = {
    generatedAt: new Date().toISOString(),
    note: "Otomatik kalite ve şehir uyum puanı. Manuel blacklist/preferred kuralları da dahildir.",
    images,
  };

  await writeFile(outputPath, `${JSON.stringify(output, null, 2)}\n`, "utf8");
  console.log(`quality manifest: ${outputPath}`);
}

await main();

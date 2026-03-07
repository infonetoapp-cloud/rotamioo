import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import citySeeds from "../data/city-image-seeds.json" with { type: "json" };

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const projectRoot = path.resolve(__dirname, "..");
const outputRoot = path.join(projectRoot, "public", "images", "cities");
const manifestPath = path.join(outputRoot, "manifest.json");
const apiKey = process.env.PEXELS_API_KEY;

if (!apiKey) {
  throw new Error("PEXELS_API_KEY tanımlı değil.");
}

const args = Object.fromEntries(
  process.argv.slice(2).map((item) => {
    const [key, value = "true"] = item.replace(/^--/, "").split("=");
    return [key, value];
  }),
);

const selectedSlugs = args.cities
  ? new Set(
      args.cities
        .split(",")
        .map((item) => item.trim().toLowerCase())
        .filter(Boolean),
    )
  : null;

const targets = selectedSlugs
  ? citySeeds.filter((seed) => selectedSlugs.has(seed.slug))
  : citySeeds;

const variantConfig = {
  wide: {
    count: Number(args.wideCount ?? 2),
    orientation: "landscape",
    srcKey: "landscape",
  },
  card: {
    count: Number(args.cardCount ?? 3),
    orientation: "portrait",
    srcKey: "portrait",
  },
};

function buildSearchUrl(query, orientation, perPage) {
  const url = new URL("https://api.pexels.com/v1/search");
  url.searchParams.set("query", query);
  url.searchParams.set("orientation", orientation);
  url.searchParams.set("size", "large");
  url.searchParams.set("per_page", String(Math.max(perPage * 2, 8)));
  url.searchParams.set("page", "1");
  return url;
}

async function searchPhotos(query, orientation, count) {
  const response = await fetch(buildSearchUrl(query, orientation, count), {
    headers: {
      Authorization: apiKey,
    },
  });

  if (!response.ok) {
    throw new Error(`Pexels araması başarısız oldu: ${response.status}`);
  }

  const payload = await response.json();
  return Array.isArray(payload.photos) ? payload.photos : [];
}

function inferAltTopic(seed, variant) {
  const query = seed?.queries?.[variant]?.toLowerCase?.() ?? "";

  if (
    query.includes("coast") ||
    query.includes("waterfront") ||
    query.includes("canal") ||
    query.includes("riverfront") ||
    query.includes("seafront")
  ) {
    return variant === "wide" ? "su kıyısı şehir görünümü" : "kıyı ve seyahat atmosferi";
  }

  if (query.includes("old town") || query.includes("historic") || query.includes("bazaar")) {
    return variant === "wide" ? "tarihi merkez görünümü" : "tarihi sokak atmosferi";
  }

  if (query.includes("market") || query.includes("tram") || query.includes("street")) {
    return variant === "wide" ? "şehir görünümü" : "sokak ve seyahat atmosferi";
  }

  if (query.includes("skyline") || query.includes("city")) {
    return variant === "wide" ? "skyline görünümü" : "şehir ve seyahat atmosferi";
  }

  return variant === "wide" ? "şehir panoraması" : "seyahat görünümü";
}

function createAlt(seed, variant) {
  return `${seed.city}, ${seed.country} ${inferAltTopic(seed, variant)}`;
}

async function downloadImage(url, destination) {
  const response = await fetch(url);

  if (!response.ok) {
    throw new Error(`Görsel indirilemedi: ${response.status}`);
  }

  const arrayBuffer = await response.arrayBuffer();
  await writeFile(destination, Buffer.from(arrayBuffer));
}

async function ensureDir(dirPath) {
  await mkdir(dirPath, { recursive: true });
}

async function readExistingManifest() {
  try {
    const raw = await readFile(manifestPath, "utf8");
    const parsed = JSON.parse(raw);

    return Array.isArray(parsed.cities) ? parsed : null;
  } catch {
    return null;
  }
}

async function syncCity(seed) {
  const cityDir = path.join(outputRoot, seed.slug);
  await ensureDir(cityDir);

  const manifestEntry = {
    city: seed.city,
    country: seed.country,
    slug: seed.slug,
    updatedAt: new Date().toISOString(),
    variants: {},
  };

  for (const [variant, config] of Object.entries(variantConfig)) {
    const photos = await searchPhotos(
      seed.queries[variant],
      config.orientation,
      config.count,
    );

    const picked = photos.slice(0, config.count);
    manifestEntry.variants[variant] = [];

    for (const photo of picked) {
      const index = manifestEntry.variants[variant].length;
      const fileName = `${seed.slug}-${variant}-${String(index + 1).padStart(2, "0")}.jpeg`;
      const destination = path.join(cityDir, fileName);
      const sourceUrl =
        photo.src?.[config.srcKey] || photo.src?.large2x || photo.src?.large;

      if (!sourceUrl) {
        continue;
      }

      await downloadImage(sourceUrl, destination);

      manifestEntry.variants[variant].push({
        alt: createAlt(seed, variant),
        file: `/images/cities/${seed.slug}/${fileName}`,
        height: photo.height,
        pexelsId: photo.id,
        photographer: photo.photographer,
        photographerUrl: photo.photographer_url,
        pexelsUrl: photo.url,
        width: photo.width,
      });
    }
  }

  return manifestEntry;
}

await ensureDir(outputRoot);

const existingManifest = await readExistingManifest();
const preservedEntries = selectedSlugs
  ? (existingManifest?.cities ?? []).filter(
      (entry) => !selectedSlugs.has(entry.slug),
    )
  : [];

const manifest = {
  generatedAt: new Date().toISOString(),
  source: "Pexels API",
  note:
    "Görseller Pexels API ile indirildi, SEO için adlandırıldı ve production tarafında statik asset olarak servis edilir.",
  cities: preservedEntries,
};

for (const seed of targets) {
  const entry = await syncCity(seed);
  manifest.cities.push(entry);
  console.log(`indirildi: ${seed.slug}`);
}

manifest.cities.sort((left, right) => left.slug.localeCompare(right.slug));

await writeFile(manifestPath, `${JSON.stringify(manifest, null, 2)}\n`);

console.log(`manifest: ${manifestPath}`);

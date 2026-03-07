import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import citySeeds from "../data/city-image-seeds.json" with { type: "json" };

const manifestPath = path.join(process.cwd(), "public", "images", "cities", "manifest.json");
const raw = await readFile(manifestPath, "utf8");
const manifest = JSON.parse(raw);
const seedMap = new Map(citySeeds.map((seed) => [seed.slug, seed]));

function inferAltTopic(seed, variant) {
  const query = seed?.queries?.[variant]?.toLowerCase?.() ?? "";

  if (
    query.includes("coast") ||
    query.includes("waterfront") ||
    query.includes("canal") ||
    query.includes("riverfront") ||
    query.includes("seafront")
  ) {
    return variant === "wide"
      ? "su kıyısı şehir görünümü"
      : "kıyı ve seyahat atmosferi";
  }

  if (query.includes("old town") || query.includes("historic") || query.includes("bazaar")) {
    return variant === "wide"
      ? "tarihi merkez görünümü"
      : "tarihi sokak atmosferi";
  }

  if (query.includes("market") || query.includes("tram") || query.includes("street")) {
    return variant === "wide"
      ? "şehir görünümü"
      : "sokak ve seyahat atmosferi";
  }

  if (query.includes("skyline") || query.includes("city")) {
    return variant === "wide"
      ? "skyline görünümü"
      : "şehir ve seyahat atmosferi";
  }

  return variant === "wide" ? "şehir panoraması" : "seyahat görünümü";
}

for (const city of manifest.cities ?? []) {
  const seed = seedMap.get(city.slug);

  for (const variant of ["wide", "card"]) {
    for (const item of city.variants?.[variant] ?? []) {
      item.alt = `${city.city}, ${city.country} ${inferAltTopic(seed, variant)}`;
    }
  }
}

manifest.note = "Görseller Pexels API ile indirildi, SEO için adlandırıldı ve production tarafında statik asset olarak servis edilir.";
await writeFile(manifestPath, `${JSON.stringify(manifest, null, 2)}\n`, "utf8");
console.log(`normalized: ${manifestPath}`);

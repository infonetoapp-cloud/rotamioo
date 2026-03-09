import { defaultLocale, localeMeta } from "@/lib/i18n";

function resolveSiteUrl() {
  const rawValue =
    process.env.NEXT_PUBLIC_SITE_URL ||
    process.env.VERCEL_PROJECT_PRODUCTION_URL ||
    process.env.VERCEL_URL ||
    "http://localhost:3000";

  const withProtocol = rawValue.startsWith("http")
    ? rawValue
    : `https://${rawValue}`;

  return withProtocol.replace(/\/$/, "");
}

function resolveAssetBaseUrl() {
  const rawValue = process.env.NEXT_PUBLIC_ASSET_BASE_URL?.trim();

  if (!rawValue) {
    return "";
  }

  const withProtocol = rawValue.startsWith("http")
    ? rawValue
    : `https://${rawValue}`;

  return withProtocol.replace(/\/$/, "");
}

const normalizedSiteUrl = resolveSiteUrl();
const normalizedAssetBaseUrl = resolveAssetBaseUrl();

export const siteConfig = {
  name: "Rotamio",
  title: "Rotamio | Ucuzlayan Rotaları Yakalayan Seyahat Radarı",
  description:
    "Rotamio, Travelpayouts verisini ve kendi fiyat store'unu birlikte okuyarak gerçekten ucuzlayan rotaları keşfe dönüştüren yeni nesil bir seyahat fırsatı platformudur.",
  locale: localeMeta[defaultLocale].ogLocale,
  keywords: [
    "ucuz uçak bileti",
    "fırsat rotası",
    "fiyat düşüşü",
    "uçuş fırsatları",
    "vizesiz rotalar",
    "Travelpayouts",
    "programatik SEO seyahat",
    "seyahat radarı",
    "ucuzlayan rotalar",
  ],
  siteUrl: normalizedSiteUrl,
} as const;

export function absoluteUrl(path = "/") {
  return new URL(path, siteConfig.siteUrl).toString();
}

export function assetUrl(path = "/") {
  if (/^https?:\/\//.test(path)) {
    return path;
  }

  const normalizedPath = path.startsWith("/") ? path : `/${path}`;

  if (!normalizedAssetBaseUrl) {
    return normalizedPath;
  }

  return `${normalizedAssetBaseUrl}${normalizedPath}`;
}

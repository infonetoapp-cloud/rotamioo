import { statSync } from "node:fs";
import { join } from "node:path";
import type { MetadataRoute } from "next";
import { getRouteDiscoveryRank } from "@/lib/airport-catalog";
import { getHeroImage, getRouteImage, getSpotlightImage } from "@/lib/city-images";
import { sql } from "@/lib/database";
import { defaultLocale, getLocalizedPath } from "@/lib/i18n";
import { absoluteUrl } from "@/lib/site";

type SitemapRouteRow = {
  destination_code: string;
  duration_minutes: number | null;
  has_open_deal: boolean;
  last_price: number | null;
  last_seen_at: string | null;
  origin_code: string;
  sample_size: number;
};

const MAX_SITEMAP_ROUTES = 200;

function getSourceLastModified(...relativePaths: string[]) {
  for (const relativePath of relativePaths) {
    try {
      return statSync(join(process.cwd(), relativePath)).mtime;
    } catch {
      continue;
    }
  }

  return new Date();
}

const staticPageLastModified = {
  homepage: getSourceLastModified("src/app/[lang]/page.tsx", "src/app/page.tsx"),
  methodology: getSourceLastModified("src/app/[lang]/metodoloji/page.tsx", "src/app/metodoloji/page.tsx"),
  editorialPolicy: getSourceLastModified(
    "src/app/[lang]/editorial-politika/page.tsx",
    "src/app/editorial-politika/page.tsx",
  ),
  sinanCanAuthor: getSourceLastModified("src/app/[lang]/yazar/[slug]/page.tsx"),
  affiliateDisclosure: getSourceLastModified(
    "src/app/[lang]/affiliate-aciklama/page.tsx",
    "src/app/affiliate-aciklama/page.tsx",
  ),
  dataSource: getSourceLastModified("src/app/[lang]/veri-kaynagi/page.tsx", "src/app/veri-kaynagi/page.tsx"),
  guidesIndex: getSourceLastModified("src/app/[lang]/guides/page.tsx"),
  tbilisiGuide: getSourceLastModified("src/app/[lang]/guides/tiflis/havalimanindan-merkeze-nasil-gidilir/page.tsx"),
} as const;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const homepageImages = [getHeroImage(), getSpotlightImage()];
  const staticEntries: MetadataRoute.Sitemap = [
    {
      url: absoluteUrl(getLocalizedPath(defaultLocale, "/")),
      lastModified: staticPageLastModified.homepage,
      changeFrequency: "hourly",
      priority: 1,
      images: homepageImages,
    },
    {
      url: absoluteUrl(getLocalizedPath(defaultLocale, "/metodoloji")),
      lastModified: staticPageLastModified.methodology,
      changeFrequency: "monthly",
      priority: 0.5,
    },
    {
      url: absoluteUrl(getLocalizedPath(defaultLocale, "/editorial-politika")),
      lastModified: staticPageLastModified.editorialPolicy,
      changeFrequency: "monthly",
      priority: 0.45,
    },
    {
      url: absoluteUrl(getLocalizedPath(defaultLocale, "/yazar/sinan-can")),
      lastModified: staticPageLastModified.sinanCanAuthor,
      changeFrequency: "monthly",
      priority: 0.42,
    },
    {
      url: absoluteUrl(getLocalizedPath(defaultLocale, "/affiliate-aciklama")),
      lastModified: staticPageLastModified.affiliateDisclosure,
      changeFrequency: "monthly",
      priority: 0.4,
    },
    {
      url: absoluteUrl(getLocalizedPath(defaultLocale, "/veri-kaynagi")),
      lastModified: staticPageLastModified.dataSource,
      changeFrequency: "monthly",
      priority: 0.4,
    },
    {
      url: absoluteUrl(getLocalizedPath(defaultLocale, "/guides")),
      lastModified: staticPageLastModified.guidesIndex,
      changeFrequency: "weekly",
      priority: 0.6,
    },
    {
      url: absoluteUrl(
        getLocalizedPath(
          defaultLocale,
          "/guides/tiflis/havalimanindan-merkeze-nasil-gidilir",
        ),
      ),
      lastModified: staticPageLastModified.tbilisiGuide,
      changeFrequency: "weekly",
      priority: 0.72,
      images: [
        getRouteImage("IST", "TBS", "wide", "guide-sitemap")?.src ??
          getHeroImage(),
      ],
    },
  ];

  if (!process.env.DATABASE_URL) {
    return staticEntries;
  }

  try {
    const routeRows = (await sql`
      SELECT
        baseline.origin_code,
        baseline.destination_code,
        baseline.last_price,
        baseline.last_seen_at,
        baseline.sample_size,
        snapshot.duration_minutes,
        EXISTS (
          SELECT 1
          FROM deals deal
          WHERE deal.route_key = baseline.route_key
            AND deal.status = 'open'
        ) AS has_open_deal
      FROM route_baselines baseline
      LEFT JOIN LATERAL (
        SELECT duration_minutes
        FROM route_snapshots
        WHERE route_key = baseline.route_key
        ORDER BY found_at DESC, price ASC
        LIMIT 1
      ) snapshot ON TRUE
      WHERE baseline.destination_name IS NOT NULL
        AND baseline.last_seen_at >= NOW() - INTERVAL '45 days'
        AND (
          baseline.sample_size >= 3
          OR EXISTS (
            SELECT 1
            FROM deals deal
            WHERE deal.route_key = baseline.route_key
              AND deal.status = 'open'
          )
        )
    `) as SitemapRouteRow[];

    const rankedRoutes = routeRows
      .map((row) => ({
        ...row,
        rank: getRouteDiscoveryRank({
          destinationCode: row.destination_code,
          freshnessMinutes: row.last_seen_at
            ? Math.max(
                1,
                Math.round(
                  (Date.now() - new Date(row.last_seen_at).getTime()) / 60000,
                ),
              )
            : 720,
          hasDeal: row.has_open_deal,
          isDirect: (row.duration_minutes ?? 9999) <= 240,
          priceValue: row.last_price ?? 999999,
          sampleSize: row.sample_size,
        }),
      }))
      .sort((left, right) => right.rank - left.rank)
      .slice(0, MAX_SITEMAP_ROUTES);

    return [
      ...staticEntries,
      ...rankedRoutes.map(
        (route): MetadataRoute.Sitemap[number] => ({
          url: absoluteUrl(
            getLocalizedPath(
              defaultLocale,
              `/rota/${route.origin_code.toLowerCase()}-${route.destination_code.toLowerCase()}`,
            ),
          ),
          lastModified: route.last_seen_at ? new Date(route.last_seen_at) : new Date(),
          changeFrequency: route.has_open_deal ? "hourly" : "daily",
          priority: route.has_open_deal ? 0.9 : 0.7,
          images: [
            getRouteImage(
              route.origin_code,
              route.destination_code,
              "wide",
              "route-sitemap",
            )?.src,
          ].filter((image): image is string => Boolean(image)),
        }),
      ),
    ];
  } catch {
    return staticEntries;
  }
}

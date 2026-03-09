import type { Metadata } from "next";
import { notFound } from "next/navigation";
import RoutePage from "@/app/rota/[pair]/page";
import { getRouteImage } from "@/lib/city-images";
import {
  getLocalizedAlternates,
  getLocalizedPath,
  isActiveLocale,
  localeMeta,
} from "@/lib/i18n";
import { getRoutePageData } from "@/lib/rotamio-data";
import { absoluteUrl } from "@/lib/site";

export const revalidate = 1800;

function parsePair(pair: string) {
  const [origin, destination] = pair.split("-");

  if (!origin || !destination || origin.length !== 3 || destination.length !== 3) {
    return null;
  }

  return {
    origin: origin.toUpperCase(),
    destination: destination.toUpperCase(),
  };
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string; pair: string }>;
}): Promise<Metadata> {
  const { lang, pair } = await params;

  if (!isActiveLocale(lang)) {
    notFound();
  }

  const parsed = parsePair(pair);

  if (!parsed) {
    return {
      title: "Rota bulunamadı",
      robots: {
        index: false,
        follow: false,
      },
    };
  }

  const route = await getRoutePageData(parsed.origin, parsed.destination);

  if (!route) {
    return {
      title: "Rota bulunamadı",
      robots: {
        index: false,
        follow: false,
      },
    };
  }

  const canonicalPath = getLocalizedPath(lang, `/rota/${pair.toLowerCase()}`);
  const description = `${route.originName} çıkışlı ${route.destinationName} hattında görülen en düşük fiyat ${route.bestPrice}. Son sinyaller, hız, direkt seçenek ve rota yorumu burada.`;
  const routeImage = getRouteImage(parsed.origin, parsed.destination, "wide", "route-og");

  return {
    title: `${route.originName} › ${route.destinationName} uçuş fırsatları`,
    description,
    alternates: getLocalizedAlternates(`/rota/${pair.toLowerCase()}`),
    robots: {
      index: route.indexing.allowIndex,
      follow: true,
    },
    openGraph: {
      title: `${route.originName} › ${route.destinationName} rota dosyası`,
      description,
      locale: localeMeta[lang].ogLocale,
      url: absoluteUrl(canonicalPath),
      type: "article",
      images: routeImage
        ? [
            {
              url: routeImage.src,
              width: routeImage.width,
              height: routeImage.height,
              alt: `${route.originName} çıkışlı ${route.destinationName} rota dosyası görseli`,
            },
          ]
        : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title: `${route.originName} › ${route.destinationName} rota dosyası`,
      description,
      images: routeImage ? [routeImage.src] : undefined,
    },
  };
}

export default async function LocalizedRoutePage({
  params,
}: {
  params: Promise<{ lang: string; pair: string }>;
}) {
  const { lang, pair } = await params;

  if (!isActiveLocale(lang)) {
    notFound();
  }

  return <RoutePage locale={lang} params={Promise.resolve({ pair })} />;
}

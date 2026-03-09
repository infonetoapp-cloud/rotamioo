import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Home from "@/app/page";
import { getHeroImage, getSpotlightImage } from "@/lib/city-images";
import {
  getLocalizedAlternates,
  getLocalizedPath,
  isActiveLocale,
  localeMeta,
} from "@/lib/i18n";
import { absoluteUrl } from "@/lib/site";

export const revalidate = 900;

const homepagePrimaryImage = getHeroImage();
const homepageSecondaryImage = getSpotlightImage();

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;

  if (!isActiveLocale(lang)) {
    notFound();
  }

  const localizedHomePath = getLocalizedPath(lang, "/");

  return {
    title: "Çıkış havalimanını seç, düşen rotaları gör",
    description:
      "Rotamio, Travelpayouts verisini ve kendi fiyat store'unu birlikte okuyarak gerçekten ucuzlayan uçuş rotalarını öne çıkaran yeni nesil bir seyahat radarıdır.",
    alternates: getLocalizedAlternates("/"),
    openGraph: {
      title: "Rotamio ile fırsat rotalarını yakala",
      description:
        "Klasik bilet araması yerine, normalinden ucuzlayan rotaları görsel, fiyat sinyali ve karar notuyla birlikte gösteren modern seyahat ana sayfası.",
      locale: localeMeta[lang].ogLocale,
      url: absoluteUrl(localizedHomePath),
      images: [
        {
          url: homepagePrimaryImage,
          alt: "Rotamio ana sayfa hero görseli",
        },
        {
          url: homepageSecondaryImage,
          alt: "Rotamio öne çıkan rota seçkisi görseli",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: "Rotamio ile fırsat rotalarını yakala",
      description:
        "Klasik bilet araması yerine, normalinden ucuzlayan rotaları görsel, fiyat sinyali ve karar notuyla birlikte gösteren modern seyahat ana sayfası.",
      images: [homepagePrimaryImage],
    },
  };
}

export default async function LocalizedHomePage({
  params,
  searchParams,
}: {
  params: Promise<{ lang: string }>;
  searchParams?: Promise<Record<string, string | string[] | undefined>>;
}) {
  const { lang } = await params;

  if (!isActiveLocale(lang)) {
    notFound();
  }

  return <Home locale={lang} searchParams={searchParams} />;
}

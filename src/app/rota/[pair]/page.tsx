import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getRouteImage } from "@/lib/city-images";
import { buildCityFallbackVisual } from "@/lib/city-visual";
import {
  defaultLocale,
  getLocalizedPath,
  localeMeta,
  type ActiveLocale,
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
  params: Promise<{ pair: string }>;
}): Promise<Metadata> {
  const { pair } = await params;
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

  const canonicalPath = `/rota/${pair.toLowerCase()}`;
  const description = `${route.originName} çıkışlı ${route.destinationName} hattında görülen en düşük fiyat ${route.bestPrice}. Son sinyaller, hız, direkt seçenek ve rota yorumu burada.`;
  const routeImage = getRouteImage(parsed.origin, parsed.destination, "wide", "route-og");

  return {
    title: `${route.originName} › ${route.destinationName} uçuş fırsatları`,
    description,
    alternates: {
      canonical: canonicalPath,
    },
    robots: {
      index: route.indexing.allowIndex,
      follow: true,
    },
    openGraph: {
      title: `${route.originName} › ${route.destinationName} rota dosyası`,
      description,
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

export default async function RoutePage({
  locale = defaultLocale,
  params,
}: {
  locale?: ActiveLocale;
  params: Promise<{ pair: string }>;
}) {
  const { pair } = await params;
  const parsed = parsePair(pair);

  if (!parsed) {
    notFound();
  }

  const route = await getRoutePageData(parsed.origin, parsed.destination);

  if (!route) {
    notFound();
  }

  const canonicalPath = `/rota/${pair.toLowerCase()}`;
  const localizedHomePath = getLocalizedPath(locale, "/");
  const localizedCanonicalPath = getLocalizedPath(locale, canonicalPath);
  const routeImage = getRouteImage(parsed.origin, parsed.destination, "wide", "route-page");
  const routeFallbackVisual = buildCityFallbackVisual(
    `${parsed.origin}:${parsed.destination}:${route.destinationName}:route-page`,
  );
  const structuredData = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Ana sayfa",
          item: absoluteUrl(localizedHomePath),
        },
        {
          "@type": "ListItem",
          position: 2,
          name: `${route.originName} › ${route.destinationName}`,
          item: absoluteUrl(localizedCanonicalPath),
        },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      name: `${route.originName} › ${route.destinationName} uçuş fırsatları`,
      url: absoluteUrl(localizedCanonicalPath),
      description: route.offerSummary,
      inLanguage: localeMeta[locale].languageTag,
      image: routeImage?.src,
      primaryImageOfPage: routeImage
        ? {
            "@type": "ImageObject",
            contentUrl: routeImage.src,
          }
        : undefined,
    },
  ];

  return (
    <main className="mx-auto flex min-h-screen w-full max-w-6xl flex-col px-6 pb-16 pt-8 sm:px-8 lg:px-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />

      <header className="mb-10 flex flex-wrap items-center justify-between gap-4">
        <div>
          <Link
            href={localizedHomePath}
            className="inline-flex items-center gap-2 rounded-full border border-[var(--line)] bg-white/80 px-4 py-2 text-sm text-[var(--muted)] shadow-[0_14px_40px_rgba(20,32,43,0.08)]"
          >
            ‹ Ana sayfaya dön
          </Link>
          <p className="mt-5 font-mono text-[11px] uppercase tracking-[0.28em] text-[var(--petrol)]">
            Rota dosyası
          </p>
          <h1 className="mt-4 max-w-4xl font-display text-5xl leading-[0.98] tracking-[-0.04em] text-[var(--ink)] sm:text-6xl">
            {route.offerHeadline}
          </h1>
          <p className="mt-4 max-w-2xl text-lg leading-8 text-[var(--muted)]">
            {route.offerSummary}
          </p>
        </div>

        <div className="rounded-[30px] border border-[var(--line)] bg-white/80 p-5 shadow-[0_24px_65px_rgba(20,32,43,0.08)]">
          <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-[var(--petrol)]">
            Yayın durumu
          </p>
          <p className="mt-3 text-2xl font-semibold text-[var(--ink)]">
            {route.indexing.allowIndex ? "İndekse açık" : "Önizleme / noindex"}
          </p>
          <p className="mt-2 text-sm leading-6 text-[var(--muted)]">
            {route.indexing.reason}
          </p>
          <p className="mt-3 text-xs uppercase tracking-[0.2em] text-[var(--petrol)]">
            Kalite skoru {route.indexing.qualityScore} · {route.sampleSize} örnek
          </p>
        </div>
      </header>

      <section className="mb-6 overflow-hidden rounded-[34px] border border-[var(--line-strong)] bg-white/80 shadow-[0_24px_70px_rgba(20,32,43,0.08)]">
        <div className="relative h-72 sm:h-80 lg:h-96">
          {routeImage ? (
            <Image
              alt={`${route.originName} çıkışlı ${route.destinationName} rota görseli`}
              className="object-cover"
              fill
              priority
              sizes="(min-width: 1024px) 1024px, 100vw"
              src={routeImage.src}
            />
          ) : (
            <div
              aria-hidden="true"
              className="absolute inset-0"
              style={routeFallbackVisual}
            />
          )}
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(10,18,26,0.08),rgba(10,18,26,0.56))]" />
          <div className="absolute bottom-0 left-0 right-0 p-6 text-white sm:p-8">
            <p className="text-xs uppercase tracking-[0.24em] text-white/70">
              {route.originCode} › {route.destinationCode}
            </p>
            <h2 className="mt-3 font-display text-3xl tracking-[-0.04em] sm:text-4xl">
              {route.destinationName} için seçilen rota görseli
            </h2>
          </div>
        </div>
      </section>

      {!route.indexing.allowIndex && (
        <section className="mb-6 rounded-[28px] border border-[var(--line)] bg-[var(--sand-light)] p-5 text-sm leading-7 text-[var(--muted)] shadow-[0_18px_45px_rgba(20,32,43,0.05)]">
          Bu rota sayfası kullanıcıya açık kalır ama arama motoruna zorla itilmiyor.
          Yeterli örnek, tazelik ve bağlam oluştuğunda otomatik olarak indekslenebilir
          duruma geçecek.
        </section>
      )}

      <section className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
        <article className="rounded-[36px] border border-[var(--line-strong)] bg-white/80 p-7 shadow-[0_24px_70px_rgba(20,32,43,0.08)]">
          <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-[var(--petrol)]">
            Kısa özet
          </p>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <div className="rounded-[26px] bg-[var(--sand-light)] p-5">
              <p className="text-sm text-[var(--muted)]">En düşük görülen fiyat</p>
              <p className="mt-3 text-3xl font-semibold text-[var(--ink)]">{route.bestPrice}</p>
            </div>
            <div className="rounded-[26px] bg-[var(--sand-light)] p-5">
              <p className="text-sm text-[var(--muted)]">Ortalama seviye</p>
              <p className="mt-3 text-3xl font-semibold text-[var(--ink)]">{route.averagePrice}</p>
            </div>
            <div className="rounded-[26px] bg-[var(--sand-light)] p-5">
              <p className="text-sm text-[var(--muted)]">En hızlı süre</p>
              <p className="mt-3 text-3xl font-semibold text-[var(--ink)]">{route.fastestDuration}</p>
            </div>
            <div className="rounded-[26px] bg-[var(--sand-light)] p-5">
              <p className="text-sm text-[var(--muted)]">Direkt bulunan sonuç</p>
              <p className="mt-3 text-3xl font-semibold text-[var(--ink)]">{route.directCount}</p>
            </div>
          </div>

          <div className="mt-8 rounded-[28px] bg-[linear-gradient(160deg,rgba(20,32,43,0.96),rgba(14,90,97,0.9))] p-6 text-white">
            <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-white/65">
              Rota yorumu
            </p>
            <h2 className="mt-4 text-3xl font-semibold">
              {route.originName} çıkışlı {route.destinationName} hattında ilk bakılacak tarih {route.cheapestDate}
            </h2>
            <p className="mt-4 max-w-2xl text-sm leading-7 text-white/78">
              Bu sayfa canlı arama ekranı değil; veri tabanında biriken fiyat sinyallerini yorumlar.
              Amacı sadece fiyat basmak değil, rotanın neden şu an ilginç olduğunu anlatmaktır.
            </p>
          </div>
        </article>

        <article className="rounded-[36px] border border-[var(--line)] bg-white/80 p-7 shadow-[0_24px_70px_rgba(20,32,43,0.08)]">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-[var(--petrol)]">
                Son bulunan sinyaller
              </p>
              <h2 className="mt-4 text-3xl font-semibold text-[var(--ink)]">
                {route.originCode} › {route.destinationCode}
              </h2>
            </div>
            <span className="rounded-full bg-[var(--sand-light)] px-4 py-2 text-sm text-[var(--muted)]">
              {route.destinationName}
            </span>
          </div>

          <div className="mt-8 grid gap-4">
            {route.recentFinds.map((item) => (
              <article
                key={`${item.date}-${item.priceValue}`}
                className="rounded-[26px] border border-[var(--line)] bg-[var(--sand-light)] p-5"
              >
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <p className="text-lg font-semibold text-[var(--ink)]">{item.price}</p>
                    <p className="mt-1 text-sm text-[var(--muted)]">{item.date}</p>
                  </div>
                  <span className="rounded-full bg-white px-3 py-1 text-sm text-[var(--petrol)]">
                    {item.stopsLabel}
                  </span>
                </div>

                <div className="mt-4 grid gap-3 text-sm text-[var(--muted)] sm:grid-cols-3">
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[var(--petrol)]">
                      Süre
                    </p>
                    <p className="mt-2">{item.duration}</p>
                  </div>
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[var(--petrol)]">
                      Satıcı
                    </p>
                    <p className="mt-2">{item.gate}</p>
                  </div>
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[var(--petrol)]">
                      Kaynak
                    </p>
                    <p className="mt-2">{route.dataSource === "database" ? "Rotamio store" : "API önizlemesi"}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </article>
      </section>

      <footer className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--line)] pt-6 text-sm text-[var(--muted)]">
        <p>Bu rota sayfası affiliate model ile çalışır; satın alma ayrı satıcıda tamamlanır.</p>
        <div className="flex flex-wrap items-center gap-4">
          <Link
            href={getLocalizedPath(locale, "/metodoloji")}
            className="transition-colors hover:text-[var(--ink)]"
          >
            Metodoloji
          </Link>
          <Link
            href={getLocalizedPath(locale, "/affiliate-aciklama")}
            className="transition-colors hover:text-[var(--ink)]"
          >
            Affiliate açıklama
          </Link>
          <Link
            href={getLocalizedPath(locale, "/veri-kaynagi")}
            className="transition-colors hover:text-[var(--ink)]"
          >
            Veri kaynağı
          </Link>
        </div>
      </footer>
    </main>
  );
}

import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { AlertSignupForm } from "@/components/alert-signup-form";
import { HeroBackgroundRotator } from "@/components/hero-background-rotator";
import { OriginRadarForm } from "@/components/origin-radar-form";
import {
  getAirportCatalogEntry,
  getAirportSearchPlace,
  getDisplayAirportName,
  getDisplayPlaceName,
  getPopularAirportSearchPlaces,
  resolveOriginSearchCode,
} from "@/lib/airport-catalog";
import {
  getHeroImage,
  getHeroImages,
  getRouteImage,
  getSpotlightImage,
} from "@/lib/city-images";
import { buildCityFallbackVisual } from "@/lib/city-visual";
import {
  defaultLocale,
  getLocalizedPath,
  localeMeta,
  type ActiveLocale,
} from "@/lib/i18n";
import { getHomepageData } from "@/lib/rotamio-data";
import { absoluteUrl, siteConfig } from "@/lib/site";

export const homeRevalidate = 900;

const homepagePrimaryImage = getHeroImage();
const homepageSecondaryImage = getSpotlightImage();

export const metadata: Metadata = {
  title: "Çıkış havalimanını seç, düşen rotaları gör",
  description:
    "Rotamio, Travelpayouts verisini ve kendi fiyat store'unu birlikte okuyarak gerçekten ucuzlayan uçuş rotalarını öne çıkaran yeni nesil bir seyahat radarıdır.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Rotamio ile fırsat rotalarını yakala",
    description:
      "Klasik bilet araması yerine, normalinden ucuzlayan rotaları görsel, fiyat sinyali ve karar notuyla birlikte gösteren modern seyahat ana sayfası.",
    url: absoluteUrl("/"),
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

type SearchParamsInput =
  | Promise<Record<string, string | string[] | undefined>>
  | Record<string, string | string[] | undefined>
  | undefined;

function buildRouteHref(
  locale: ActiveLocale,
  originCode: string,
  destinationCode: string,
) {
  return getLocalizedPath(
    locale,
    `/rota/${originCode.toLowerCase()}-${destinationCode.toLowerCase()}`,
  );
}

function pickBadge(code: string) {
  const destination = getAirportCatalogEntry(code);

  if (destination?.countryCode === "TR") {
    return "Yurt içi";
  }

  if (destination?.visaFreeForTR) {
    return "Vizesiz";
  }

  if ((destination?.weekendFit ?? 0) >= 7) {
    return "Hafta sonu";
  }

  if (destination?.region.toLowerCase().includes("avrupa")) {
    return "Şehir kaçamağı";
  }

  return "Radar";
}

async function readSearchParams(searchParams: SearchParamsInput) {
  if (!searchParams) {
    return {};
  }

  return await searchParams;
}

export default async function Home({
  locale = defaultLocale,
  searchParams,
}: {
  locale?: ActiveLocale;
  searchParams?: SearchParamsInput;
}) {
  const resolvedSearchParams = await readSearchParams(searchParams);
  const rawOrigin = resolvedSearchParams.origin;
  const explicitOrigin = Array.isArray(rawOrigin) ? rawOrigin[0] : rawOrigin;
  const hasExplicitOrigin = Boolean(explicitOrigin?.trim());
  const originCode = resolveOriginSearchCode(
    explicitOrigin,
  );
  const localizedHomePath = getLocalizedPath(locale, "/");
  const initialAirportSuggestions = getPopularAirportSearchPlaces();
  const homepage = await getHomepageData(originCode);
  const originName = getDisplayPlaceName(originCode);
  const selectedOriginAirport =
    getAirportSearchPlace(originCode)?.airport ??
    getDisplayAirportName(originCode);
  const heroExamples = [
    "İstanbul Havalimanı",
    "Paris Charles de Gaulle",
    "Köln Bonn",
    "London Heathrow",
  ];
  const heroImages = getHeroImages();
  const featuredRoutes = [
    ...homepage.liveDeals.map((deal, index) => {
      const city = getDisplayPlaceName(deal.destinationCode);
      const image =
        getRouteImage(originCode, deal.destinationCode, "card", `home-${index}`) ??
        null;

      return {
        badge: pickBadge(deal.destinationCode),
        city,
        destinationCode: deal.destinationCode,
        href: buildRouteHref(locale, originCode, deal.destinationCode),
        fallbackVisual: buildCityFallbackVisual(
          `${originCode}:${deal.destinationCode}:${city}:card`,
        ),
        image,
        note: deal.label,
        price: deal.price,
        timing: deal.departureLabel,
      };
    }),
    ...homepage.topRouteBars
      .filter(
        (bar) =>
          !homepage.liveDeals.some(
            (deal) => deal.destinationCode === bar.code,
          ),
      )
      .slice(0, 4)
      .map((bar, index) => {
        const image =
          getRouteImage(
            originCode,
            bar.code,
            "card",
            `home-${index + homepage.liveDeals.length}`,
          ) ?? null;

        return {
          badge: pickBadge(bar.code),
          city: getDisplayPlaceName(bar.code, bar.name),
          destinationCode: bar.code,
          href: buildRouteHref(locale, originCode, bar.code),
          fallbackVisual: buildCityFallbackVisual(
            `${originCode}:${bar.code}:${bar.name}:card`,
          ),
          image,
          note: "Yeni fiyat sinyali",
          price: bar.price,
          timing: homepage.freshnessLabel,
        };
      }),
  ].slice(0, 4);

  const spotlightRoutes = [
    ...featuredRoutes.filter((route) => route.badge === "Vizesiz"),
    ...featuredRoutes.filter((route) => route.badge !== "Vizesiz"),
  ].slice(0, 3);
  const spotlightImage =
    (spotlightRoutes[0]
      ? getRouteImage(
          originCode,
          spotlightRoutes[0].destinationCode,
          "wide",
          "spotlight",
        )
      : null) ??
    ({
      alt: `${originName} çıkışlı öne çıkan rota görseli`,
      file: "",
      height: 1200,
      pexelsId: 0,
      photographer: "",
      photographerUrl: "",
      pexelsUrl: "",
      src: getSpotlightImage(),
      width: 2000,
    } as const);
  const spotlightHasRealImage = Boolean(spotlightImage.file);
  const spotlightFallbackVisual = buildCityFallbackVisual(
    spotlightRoutes[0]
      ? `${originCode}:${spotlightRoutes[0].destinationCode}:${spotlightRoutes[0].city}:spotlight`
      : `${originCode}:spotlight:default`,
  );
  const dossierRoute = spotlightRoutes[0] ?? featuredRoutes[0] ?? null;
  const dossierImage = dossierRoute
    ? getRouteImage(
        originCode,
        dossierRoute.destinationCode,
        "wide",
        "route-dossier",
      )
    : null;
  const dossierFallbackVisual = buildCityFallbackVisual(
    dossierRoute
      ? `${originCode}:${dossierRoute.destinationCode}:${dossierRoute.city}:dossier`
      : `${originCode}:dossier:default`,
  );
  const chartBars = homepage.topRouteBars.slice(0, 5);
  const chartWidth = 520;
  const chartHeight = 220;
  const chartBaseY = 186;
  const chartInsetX = 34;
  const chartSpan =
    chartBars.length > 1
      ? (chartWidth - chartInsetX * 2) / (chartBars.length - 1)
      : chartWidth / 2;
  const chartPoints = chartBars.map((bar, index) => ({
    x: chartInsetX + chartSpan * index,
    y: chartBaseY - ((Number.parseInt(bar.height.replace("%", ""), 10) || 50) / 100) * 116,
  }));
  const sparklinePath = chartPoints
    .map((point, index) => `${index === 0 ? "M" : "L"} ${point.x} ${point.y}`)
    .join(" ");
  const areaPath = chartPoints.length
    ? `${sparklinePath} L ${chartPoints[chartPoints.length - 1].x} ${chartBaseY} L ${chartPoints[0].x} ${chartBaseY} Z`
    : "";
  const insightReasons = [
    {
      eyebrow: "Talep kırılması",
      title: `${homepage.cheapestLabel} seviyesine inen kısa pencereyi ayırıyoruz.`,
      copy: "Hat üstündeki baskı gevşediğinde fiyat eğrisi kısa süre boşluk veriyor.",
    },
    {
      eyebrow: "Karar hızı",
      title: spotlightRoutes.length
        ? `${spotlightRoutes
            .slice(0, 2)
            .map((route) => route.city)
            .join(" ve ")} gibi temiz rotaları öne çıkarıyoruz.`
        : "Kısa uçuşlu ve karar verilebilir rotaları öne çıkarıyoruz.",
      copy: "Vizesiz, kısa uçuşlu veya hafta sonuna oturan hatlar ilk sıraya yükseliyor.",
    },
    {
      eyebrow: "Canlı radar",
      title: `Radar ${homepage.freshnessLabel} içinde yeniden bakıyor.`,
      copy: "Eski raporu değil, hâlâ alınabilir sinyali sayfada tutuyoruz.",
    },
  ];

  const structuredData = [
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      name: siteConfig.name,
      url: absoluteUrl(localizedHomePath),
      inLanguage: localeMeta[locale].languageTag,
      description: siteConfig.description,
    },
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: "Rotamio ana sayfa",
      url: absoluteUrl(localizedHomePath),
      inLanguage: localeMeta[locale].languageTag,
      description:
        "Çıkış havalimanına göre canlı rota düşüşlerini, şehir görselleri ve karar notlarıyla birlikte gösteren ana sayfa.",
      image: [homepagePrimaryImage, homepageSecondaryImage],
      primaryImageOfPage: {
        "@type": "ImageObject",
        contentUrl: homepagePrimaryImage,
      },
    },
  ];

  return (
    <main className="relative overflow-x-hidden pb-10">
      <script
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        type="application/ld+json"
      />

      <header className="pointer-events-none absolute inset-x-0 top-0 z-30">
        <div className="mx-auto flex w-full max-w-7xl items-center justify-center px-6 py-6 sm:px-8 lg:px-10">
          <Link
            href={localizedHomePath}
            className="flex items-center gap-3 text-[var(--ink)]"
          >
            <Image
              alt="Rotamio"
              className="hidden h-10 w-auto brightness-0 invert drop-shadow-[0_10px_28px_rgba(0,0,0,0.18)] sm:block"
              height={232}
              priority
              sizes="(min-width: 640px) 220px, 0px"
              src="/brand/rotamio-logo-monochrome.png"
              width={920}
            />
            <Image
              alt="Rotamio"
              className="h-10 w-auto brightness-0 invert drop-shadow-[0_10px_28px_rgba(0,0,0,0.18)] sm:hidden"
              height={257}
              priority
              sizes="40px"
              src="/brand/rotamio-logo-monochrome.png"
              width={320}
            />
          </Link>
        </div>
      </header>

      <section className="relative z-20 w-full pb-14">
        <article className="relative min-h-[calc(100svh-84px)] overflow-visible">
          <HeroBackgroundRotator
            alt="Rotamio ana sayfa seyahat fırsatı hero görseli"
            images={heroImages}
          />
          <div className="absolute inset-0 bg-[linear-gradient(118deg,rgba(6,11,18,0.52),rgba(6,11,18,0.12)_46%,rgba(6,11,18,0.34))]" />
          <div className="absolute inset-x-0 bottom-0 h-48 bg-[linear-gradient(180deg,rgba(6,11,18,0),rgba(6,11,18,0.36))]" />

          <div className="relative z-10 mx-auto flex min-h-[calc(100svh-84px)] w-full max-w-7xl items-center justify-center px-6 pb-12 pt-28 text-white sm:px-8 sm:pt-32 lg:px-10 lg:pt-36">
            <div className="max-w-[900px] text-center">
              <h1 className="mx-auto max-w-4xl font-display text-5xl leading-[0.94] tracking-[-0.055em] sm:text-6xl lg:text-[6.2rem]">
                Çıkış havalimanını seç.
              </h1>

              <div className="mt-8 max-w-4xl">
                <OriginRadarForm
                  examples={heroExamples}
                  initialSuggestions={initialAirportSuggestions}
                  selectedCode={originCode}
                  selectedLabel={selectedOriginAirport}
                  showSelectedOnLoad={hasExplicitOrigin}
                />
              </div>
            </div>
          </div>
        </article>
      </section>

      <section
        id="firsatlar"
        className="mx-auto w-full max-w-7xl px-6 pb-16 sm:px-8 lg:px-10"
      >
        <div className="mb-6 max-w-2xl">
          <p className="text-sm uppercase tracking-[0.24em] text-[var(--petrol)]">
            Bugünün fırsatları
          </p>
          <h2 className="mt-3 font-display text-4xl leading-tight tracking-[-0.04em] text-[var(--ink)]">
            {originName} çıkışlı rotalar
          </h2>
        </div>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {featuredRoutes.map((route) => (
            <Link
              key={route.href}
              href={route.href}
              className="group overflow-hidden rounded-[32px] border border-[var(--line)] bg-white shadow-[0_20px_60px_rgba(20,32,43,0.08)] transition-transform duration-200 hover:-translate-y-1"
            >
              <div className="relative h-80 overflow-hidden">
                {route.image ? (
                <Image
                  alt={`${originName} çıkışlı ${route.city} fırsat rotası görseli`}
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  fill
                  sizes="(min-width: 1280px) 24vw, (min-width: 768px) 48vw, 100vw"
                  src={route.image.src}
                />
                ) : (
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 transition-transform duration-700 group-hover:scale-105"
                    style={route.fallbackVisual}
                  />
                )}
                <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(14,18,25,0.08),rgba(14,18,25,0.72))]" />
                <div className="absolute left-5 top-5 inline-flex rounded-full bg-white/92 px-3 py-1 text-xs font-medium text-[var(--ink)]">
                  {route.badge}
                </div>
                <div className="absolute bottom-5 left-5 right-5 text-white">
                  <p className="text-xs uppercase tracking-[0.22em] text-white/68">
                    {originName} çıkışlı
                  </p>
                  <h3 className="mt-3 font-display text-3xl tracking-[-0.03em]">
                    {route.city}
                  </h3>
                  <div className="mt-4 flex items-center justify-between gap-4">
                    <span className="text-sm text-white/70">{route.timing}</span>
                    <span className="rounded-full bg-white/12 px-4 py-2 text-sm font-semibold">
                      {route.price}
                    </span>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="mx-auto w-full max-w-7xl px-6 pb-16 sm:px-8 lg:px-10">
        <article className="relative overflow-hidden rounded-[40px] border border-[var(--line-strong)] shadow-[0_28px_90px_rgba(20,32,43,0.14)]">
          {spotlightHasRealImage ? (
          <Image
            alt={`${originName} çıkışlı öne çıkan rota seçkisi görseli`}
            className="object-cover"
            fill
            sizes="(min-width: 1024px) 100vw, 100vw"
            src={spotlightImage.src}
          />
          ) : (
            <div
              aria-hidden="true"
              className="absolute inset-0"
              style={spotlightFallbackVisual}
            />
          )}
          <div className="absolute inset-0 bg-[linear-gradient(115deg,rgba(13,25,35,0.82),rgba(13,25,35,0.3)_56%,rgba(13,25,35,0.78))]" />

          <div className="relative z-10 grid min-h-[340px] gap-8 px-6 py-8 text-white sm:px-8 sm:py-10 lg:grid-cols-[1.05fr_0.95fr] lg:px-10">
            <div className="max-w-2xl space-y-4">
              <p className="text-sm uppercase tracking-[0.24em] text-white/60">
                Şimdi öne çıkanlar
              </p>
              <h2 className="font-display text-4xl leading-tight tracking-[-0.04em]">
                Hızlı karar verilebilen rotalar
              </h2>
            </div>

            <div className="grid gap-3 self-end">
              {spotlightRoutes.map((route) => (
                <Link
                  key={`${route.href}-spotlight`}
                  href={route.href}
                  className="rounded-[24px] border border-white/14 bg-white/10 p-4 transition-transform duration-200 hover:-translate-y-0.5"
                >
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <p className="text-xs uppercase tracking-[0.22em] text-white/60">
                        {route.badge}
                      </p>
                      <h3 className="mt-2 text-xl font-semibold">{route.city}</h3>
                    </div>
                    <span className="rounded-full bg-white/12 px-3 py-1 text-sm text-white/80">
                      {route.price}
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </article>
      </section>

      <section className="mx-auto w-full max-w-7xl px-6 pb-20 sm:px-8 lg:px-10">
        <article className="relative overflow-hidden rounded-[40px] border border-[rgba(255,255,255,0.05)] bg-[#0d1721] text-white shadow-[0_36px_120px_rgba(12,20,28,0.2)]">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_16%_14%,rgba(89,170,184,0.18),transparent_28%),radial-gradient(circle_at_84%_18%,rgba(144,195,255,0.12),transparent_24%),linear-gradient(180deg,#101923_0%,#0b141d_100%)]" />
          <div className="absolute inset-x-0 top-0 h-px bg-white/10" />

          <div className="relative z-10 grid gap-10 px-6 py-7 sm:px-8 sm:py-8 lg:grid-cols-[1.05fr_0.95fr] lg:px-10 lg:py-10">
            <div className="flex flex-col justify-between gap-8">
              <div className="max-w-2xl">
                <p className="text-sm uppercase tracking-[0.24em] text-white/42">
                  Neden şimdi ucuz?
                </p>
                <h2 className="mt-4 max-w-2xl font-display text-4xl leading-[1.02] tracking-[-0.045em] text-white sm:text-[3.2rem]">
                  Ham fiyat düşüşünü okunabilir bir rota sinyaline çeviriyoruz.
                </h2>
                <p className="mt-4 max-w-xl text-base leading-7 text-white/58">
                  Grafik kalabalığı değil, karar anında işe yarayan üç net nedeni bırakıyoruz.
                </p>
              </div>

              <div className="space-y-1.5">
                {insightReasons.map((reason, index) => (
                  <article
                    key={reason.eyebrow}
                    className={`grid gap-4 py-5 sm:grid-cols-[68px_1fr] sm:items-start ${
                      index === 0 ? "" : "border-t border-white/10"
                    }`}
                  >
                    <div className="flex h-11 w-11 items-center justify-center rounded-full border border-white/12 bg-white/[0.04] text-sm font-semibold text-white/82">
                      {String(index + 1).padStart(2, "0")}
                    </div>
                    <div>
                      <p className="text-[11px] uppercase tracking-[0.24em] text-white/42">
                        {reason.eyebrow}
                      </p>
                      <h3 className="mt-2 max-w-xl font-display text-[2rem] leading-[1.04] tracking-[-0.04em] text-white">
                        {reason.title}
                      </h3>
                      <p className="mt-3 max-w-lg text-sm leading-7 text-white/56">
                        {reason.copy}
                      </p>
                    </div>
                  </article>
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-5">
              <Link
                href={dossierRoute?.href ?? localizedHomePath}
                className="group relative flex h-full flex-col overflow-hidden rounded-[32px] border border-white/10 bg-white/[0.04] transition-transform duration-200 hover:-translate-y-0.5"
              >
                <div className="px-6 py-6 sm:px-7 sm:py-7">
                  <p className="text-sm uppercase tracking-[0.24em] text-white/42">
                    Bugünün rota dosyası
                  </p>
                  <h3 className="mt-4 max-w-md font-display text-5xl leading-[0.96] tracking-[-0.05em] text-white">
                    {dossierRoute?.city ?? `${originName} çıkışlı radar`}
                  </h3>
                  <p className="mt-4 max-w-lg text-base leading-7 text-white/58">
                    {dossierRoute
                      ? `${originName} çıkışında ${dossierRoute.note.toLowerCase()} oluştu. Bu rota şu an kısa karar alınabilecek bir seviyede.`
                      : `${originName} çıkışında temiz kalan en net fırsat sinyalini burada tek rota dosyası olarak öne alıyoruz.`}
                  </p>

                  <div className="mt-6 grid gap-3 border-t border-white/10 pt-5 sm:grid-cols-3">
                    <div>
                      <p className="text-[11px] uppercase tracking-[0.22em] text-white/42">
                        Seviye
                      </p>
                      <p className="mt-2 text-2xl font-semibold text-white">
                        {dossierRoute?.price ?? homepage.cheapestLabel}
                      </p>
                    </div>
                    <div>
                      <p className="text-[11px] uppercase tracking-[0.22em] text-white/42">
                        Son sinyal
                      </p>
                      <p className="mt-2 text-2xl font-semibold text-white">
                        {dossierRoute?.timing ?? homepage.freshnessLabel}
                      </p>
                    </div>
                    <div>
                      <p className="text-[11px] uppercase tracking-[0.22em] text-white/42">
                        Çerçeve
                      </p>
                      <p className="mt-2 text-2xl font-semibold text-white">
                        {dossierRoute?.badge ?? "Radar"}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="relative min-h-[280px] flex-1 overflow-hidden border-t border-white/10">
                  {dossierImage ? (
                    <Image
                      alt={`${originName} çıkışlı ${dossierRoute?.city ?? "öne çıkan"} rota dosyası görseli`}
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                      fill
                      sizes="(min-width: 1024px) 48vw, 100vw"
                      src={dossierImage.src}
                    />
                  ) : (
                    <div
                      aria-hidden="true"
                      className="absolute inset-0"
                      style={dossierFallbackVisual}
                    />
                  )}
                  <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(9,17,24,0.08),rgba(9,17,24,0.56))]" />
                </div>
              </Link>

              <div className="rounded-[28px] border border-white/10 bg-white/[0.03] px-5 py-5">
                <div className="grid gap-6 lg:grid-cols-[0.88fr_1.12fr] lg:items-center">
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.24em] text-white/42">
                      Alarm
                    </p>
                    <h3 className="mt-3 font-display text-3xl leading-[1.02] tracking-[-0.04em] text-white">
                      Fırsat görünür olunca haber ver.
                    </h3>
                    <p className="mt-3 max-w-md text-sm leading-6 text-white/56">
                      Uzun bülten yok. Sadece gerçekten sarkan rota tekrar görünür hale gelirse kısa bir uyarı.
                    </p>
                  </div>

                  <AlertSignupForm variant="inline-dark" />
                </div>
              </div>
            </div>
          </div>
        </article>
      </section>

      <section
        id="grafik"
        className="hidden"
      >
        <div className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
          <article className="rounded-[36px] border border-[var(--line)] bg-white/84 p-7 shadow-[0_24px_70px_rgba(20,32,43,0.07)] sm:p-8">
            <p className="text-sm uppercase tracking-[0.24em] text-[var(--petrol)]">
              Neden şimdi ucuz?
            </p>
            <h2 className="mt-3 font-display text-4xl leading-tight tracking-[-0.04em] text-[var(--ink)]">
              Aşağı sarkan fiyatları ayıklıyoruz
            </h2>

            <div className="mt-8 rounded-[32px] border border-[var(--line)] bg-[var(--sand-light)] p-6">
              <svg
                aria-label="Fırsat yoğunluğu grafiği"
                className="h-auto w-full"
                role="img"
                viewBox={`0 0 ${chartWidth} ${chartHeight}`}
              >
                <defs>
                  <linearGradient id="chartArea" x1="0%" x2="0%" y1="0%" y2="100%">
                    <stop offset="0%" stopColor="rgba(255,107,53,0.22)" />
                    <stop offset="100%" stopColor="rgba(255,107,53,0.02)" />
                  </linearGradient>
                  <linearGradient id="chartStroke" x1="0%" x2="100%" y1="0%" y2="0%">
                    <stop offset="0%" stopColor="#8fb6b8" />
                    <stop offset="100%" stopColor="#ffffff" />
                  </linearGradient>
                </defs>

                {[44, 104, 164].map((y) => (
                  <line
                    key={y}
                    stroke="rgba(20,32,43,0.08)"
                    strokeDasharray="5 7"
                    x1={chartInsetX}
                    x2={chartWidth - chartInsetX}
                    y1={y}
                    y2={y}
                  />
                ))}

                <path d={areaPath} fill="url(#chartArea)" />
                <path
                  d={sparklinePath}
                  fill="none"
                  stroke="url(#chartStroke)"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="4"
                />

                {chartPoints.map((point, index) => (
                  <g key={chartBars[index].code}>
                    <circle
                      cx={point.x}
                      cy={point.y}
                      fill="#fff"
                      r="8"
                      stroke="#14202b"
                      strokeWidth="1.5"
                    />
                    <circle cx={point.x} cy={point.y} fill="#0e5a61" r="4.2" />
                    <text
                      fill="#14202b"
                      fontSize="11"
                      textAnchor="middle"
                      x={point.x}
                      y={chartBaseY + 18}
                    >
                      {chartBars[index].code}
                    </text>
                  </g>
                ))}
              </svg>
            </div>
          </article>

          <div className="grid gap-4">
            {homepage.routeStories.slice(0, 3).map((story) => (
              <Link
                key={story.href}
                href={story.href}
                className="rounded-[28px] border border-[var(--line)] bg-white/84 p-6 shadow-[0_18px_50px_rgba(20,32,43,0.06)] transition-transform duration-200 hover:-translate-y-0.5"
              >
                <p className="text-xs uppercase tracking-[0.22em] text-[var(--petrol)]">
                  {story.eyebrow}
                </p>
                <h3 className="mt-4 font-display text-3xl leading-tight tracking-[-0.04em] text-[var(--ink)]">
                  {story.title}
                </h3>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section
        id="alarm"
        className="hidden"
      >
        <article className="rounded-[40px] border border-[var(--line-strong)] bg-[linear-gradient(160deg,rgba(20,32,43,0.98),rgba(14,90,97,0.92))] px-6 py-8 text-white shadow-[0_28px_90px_rgba(20,32,43,0.18)] sm:px-8 lg:px-10">
          <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
            <div>
              <p className="text-sm uppercase tracking-[0.24em] text-white/58">
                Alarm
              </p>
              <h2 className="mt-4 max-w-2xl font-display text-4xl leading-tight tracking-[-0.04em]">
                Düşen rota geldiği anda haber al.
              </h2>
            </div>

            <AlertSignupForm />
          </div>
        </article>
      </section>

      <footer className="mx-auto flex w-full max-w-7xl flex-col gap-4 px-6 pb-10 text-sm text-[var(--muted)] sm:px-8 lg:flex-row lg:items-center lg:justify-between lg:px-10">
        <p className="max-w-2xl">
          Rotamio affiliate modeliyle çalışır. Satın alma işlemi ilgili satıcı veya
          havayolu tarafında tamamlanır; bizim rolümüz fırsatı yakalayıp bağlamı
          temiz göstermektir.
        </p>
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

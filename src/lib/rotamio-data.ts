import {
  getAirportCatalogEntry,
  getDisplayPlaceName,
  getRouteDiscoveryRank,
  getRouteThemeTags,
} from "@/lib/airport-catalog";
import { sql } from "@/lib/database";
import { getOrSetCache } from "@/lib/cache";
import {
  formatDate,
  formatDateTime,
  formatDuration,
  formatPrice,
  formatRelativeFreshness,
} from "@/lib/format";
import {
  travelpayouts,
  type TravelpayoutsLatestPrice,
  type TravelpayoutsSpecialOffer,
} from "@/lib/travelpayouts";

interface DealCard {
  departureLabel: string;
  destinationCode: string;
  label: string;
  originCode: string;
  price: string;
  priceValue: number;
  route: string;
  routeHref: string;
}

interface SignalCard {
  copy: string;
  title: string;
  value: string;
}

interface StoryCard {
  copy: string;
  eyebrow: string;
  href: string;
  title: string;
}

interface BarCard {
  code: string;
  height: string;
  name: string;
  price: string;
}

export interface HomepageData {
  cheapestLabel: string;
  freshnessLabel: string;
  liveDeals: DealCard[];
  routeSignals: SignalCard[];
  routeStories: StoryCard[];
  topRouteBars: BarCard[];
}

export interface RouteIndexingDecision {
  allowIndex: boolean;
  qualityScore: number;
  reason: string;
}

export interface RoutePageData {
  averagePrice: string;
  bestPrice: string;
  cheapestDate: string;
  dataSource: "api" | "database";
  destinationCode: string;
  destinationName: string;
  directCount: string;
  fastestDuration: string;
  freshnessLabel: string;
  indexing: RouteIndexingDecision;
  offerHeadline: string;
  offerSummary: string;
  originCode: string;
  originName: string;
  sampleSize: number;
  recentFinds: Array<{
    date: string;
    duration: string;
    gate: string;
    price: string;
    priceValue: number;
    stopsLabel: string;
  }>;
}

interface BaselineRow {
  avg_price_30d: number | null;
  destination_code: string;
  destination_name: string | null;
  duration_minutes: number | null;
  last_depart_date: string | null;
  last_price: number | null;
  last_seen_at: string | null;
  origin_code: string;
  origin_name: string | null;
  route_key: string;
  sample_size: number;
  signal_source: string | null;
}

interface DealRow {
  destination_code: string;
  destination_name: string | null;
  origin_code: string;
  origin_name: string | null;
  price: number;
  saving_amount: number | null;
  score: number;
}

interface CountRow {
  count: string;
}

interface RouteRecentRow {
  depart_date: string;
  duration_minutes: number;
  found_at: string;
  gate: string | null;
  price: number;
  stops_count: number;
}

const HOME_CACHE_TTL = 60 * 15;
const ROUTE_CACHE_TTL = 60 * 30;
const CURRENT_PERIOD = new Date().toISOString().slice(0, 7);

const fallbackHomepageData: HomepageData = {
  cheapestLabel: "2.930 TL",
  freshnessLabel: "5 dk önce",
  liveDeals: [
    {
      departureLabel: "9 Nisan",
      destinationCode: "SKP",
      label: "Vizesiz • Hafta sonuna uyuyor",
      originCode: "IST",
      price: "2.930 TL",
      priceValue: 2930,
      route: "İstanbul -> Üsküp",
      routeHref: "/rota/ist-skp",
    },
    {
      departureLabel: "25 Mart",
      destinationCode: "BRI",
      label: "Nisan düşüşü • Direkt",
      originCode: "IST",
      price: "3.480 TL",
      priceValue: 3480,
      route: "İstanbul -> Bari",
      routeHref: "/rota/ist-bri",
    },
    {
      departureLabel: "12 Nisan",
      destinationCode: "TBS",
      label: "Pasaport kolay • 3 gece ideal",
      originCode: "IST",
      price: "3.160 TL",
      priceValue: 3160,
      route: "İstanbul -> Tiflis",
      routeHref: "/rota/ist-tbs",
    },
  ],
  routeSignals: [
    {
      title: "Bugün radarımızda",
      value: "14 rota",
      copy: "İstanbul çıkışlı fiyat düşüşü tespit edildi.",
    },
    {
      title: "En düşük sinyal",
      value: "2.930 TL",
      copy: "Bu oturumda görülen en düşük fırsat fiyatı.",
    },
    {
      title: "Direkt seçenek",
      value: "7 rota",
      copy: "Aktarmasız ve hızlı çıkış verebilen uygun rotalar.",
    },
  ],
  routeStories: [
    {
      eyebrow: "Vizesiz dosya",
      title: "Balkanlar bu hafta sessizce ucuzladı",
      copy: "Üsküp, Saraybosna, Tiran ve Belgrad tarafında anlık fırsat pencereleri açıldı.",
      href: "/rota/ist-skp",
    },
    {
      eyebrow: "Ay bazlı av",
      title: "Nisan İtalya rotaları yeniden taranıyor",
      copy: "Bari, Napoli ve Milano tarafında fiyatlar mevsim ortalamasının altında.",
      href: "/rota/ist-bri",
    },
    {
      eyebrow: "Hafta sonu kaçışı",
      title: "Cuma çık, pazar dön kümesi",
      copy: "İş çıkışı alınabilecek 2-4 gecelik rotaları ayrı skorlayacağız.",
      href: "/rota/ist-tbs",
    },
  ],
  topRouteBars: [
    { code: "SKP", height: "72%", name: "Üsküp", price: "2.930 TL" },
    { code: "BRI", height: "65%", name: "Bari", price: "3.480 TL" },
    { code: "TBS", height: "58%", name: "Tiflis", price: "3.160 TL" },
    { code: "SOF", height: "49%", name: "Sofya", price: "3.650 TL" },
    { code: "KUT", height: "81%", name: "Kutaisi", price: "1.570 TL" },
    { code: "ZAG", height: "61%", name: "Zagreb", price: "2.713 TL" },
  ],
};

function dedupeByDestination<
  T extends { destination: string; price?: number; value?: number },
>(entries: T[]) {
  const seen = new Map<string, T>();

  for (const entry of entries) {
    const currentValue = "price" in entry ? entry.price : entry.value;
    const existing = seen.get(entry.destination);
    const existingValue =
      existing && ("price" in existing ? existing.price : existing.value);

    if (!existing || (currentValue ?? Infinity) < (existingValue ?? Infinity)) {
      seen.set(entry.destination, entry);
    }
  }

  return [...seen.values()];
}

function buildRouteHref(origin: string, destination: string) {
  return `/rota/${origin.toLowerCase()}-${destination.toLowerCase()}`;
}

function getFreshnessMinutes(value?: string | null) {
  if (!value) {
    return 720;
  }

  const diff = Date.now() - new Date(value).getTime();
  return Math.max(1, Math.round(diff / 60000));
}

function buildRouteIndexingDecision(input: {
  dataSource: "api" | "database";
  freshnessMinutes: number;
  hasDeal: boolean;
  hasNamedDestination: boolean;
  recentFindCount: number;
  sampleSize: number;
}) {
  if (input.dataSource === "api") {
    return {
      allowIndex: false,
      qualityScore: 24,
      reason: "API önizlemesi. Kalıcı yayın eşiğini geçmedi.",
    } satisfies RouteIndexingDecision;
  }

  const freshnessScore = Math.max(0, 20 - input.freshnessMinutes / 720);
  const sampleScore = Math.min(input.sampleSize, 10) * 4;
  const recentFindScore = Math.min(input.recentFindCount, 6) * 4;
  const qualityScore = Math.round(
    freshnessScore +
      sampleScore +
      recentFindScore +
      (input.hasNamedDestination ? 14 : 0) +
      (input.hasDeal ? 18 : 0),
  );

  if (!input.hasNamedDestination) {
    return {
      allowIndex: false,
      qualityScore,
      reason: "Hedef isim verisi eksik olduğu için indexe açılmadı.",
    } satisfies RouteIndexingDecision;
  }

  if (input.freshnessMinutes > 60 * 24 * 45) {
    return {
      allowIndex: false,
      qualityScore,
      reason: "Veri 45 günden eski. Sayfa arşiv önizlemesinde kalır.",
    } satisfies RouteIndexingDecision;
  }

  if (input.sampleSize < 3 && !input.hasDeal) {
    return {
      allowIndex: false,
      qualityScore,
      reason: "Yeterli örnek veya açık deal olmadığı için indexe açılmadı.",
    } satisfies RouteIndexingDecision;
  }

  if (input.recentFindCount < 3) {
    return {
      allowIndex: false,
      qualityScore,
      reason: "Son sinyal sayısı düşük. Sayfa sadece iç kullanım için açık.",
    } satisfies RouteIndexingDecision;
  }

  return {
    allowIndex: qualityScore >= 55,
    qualityScore,
    reason:
      qualityScore >= 55
        ? "Yayın eşiğini geçti. Indexe açık."
        : "Kalite puanı düşük kaldığı için noindex uygulanıyor.",
  } satisfies RouteIndexingDecision;
}

function normalizeBarHeights<T extends { priceValue: number }>(items: T[]) {
  const prices = items.map((item) => item.priceValue);
  const min = Math.min(...prices);
  const max = Math.max(...prices);

  return items.map((item) => ({
    height:
      min === max
        ? "68%"
        : `${Math.round(38 + ((max - item.priceValue) / (max - min)) * 47)}%`,
  }));
}

function toDealCard(offer: TravelpayoutsSpecialOffer): DealCard {
  const originName = getDisplayPlaceName(offer.origin, offer.origin_name);
  const destinationName = getDisplayPlaceName(
    offer.destination,
    offer.destination_name,
  );

  return {
    departureLabel: formatDate(offer.departure_at),
    destinationCode: offer.destination,
    label: `${offer.airline_title} • ${formatDuration(offer.duration)}`,
    originCode: offer.origin,
    price: formatPrice(offer.price),
    priceValue: offer.price,
    route: `${originName} -> ${destinationName}`,
    routeHref: buildRouteHref(offer.origin, offer.destination),
  };
}

function normalizeHeights(offers: TravelpayoutsSpecialOffer[]) {
  const prices = offers.map((offer) => offer.price);
  const min = Math.min(...prices);
  const max = Math.max(...prices);

  return offers.map((offer) => {
    const intensity =
      min === max ? 68 : 38 + ((max - offer.price) / (max - min)) * 47;

    return {
      code: offer.destination,
      height: `${Math.round(intensity)}%`,
      name: offer.destination_name,
      price: formatPrice(offer.price),
    };
  });
}

function buildStoriesFromOffers(offers: TravelpayoutsSpecialOffer[]): StoryCard[] {
  const eyebrows = ["Bugünün dosyası", "Ay bazlı av", "Kısa kaçış"];

  return offers.slice(0, 3).map((offer, index) => ({
    eyebrow: eyebrows[index] ?? "Fırsat dosyası",
    title: `${getDisplayPlaceName(offer.destination, offer.destination_name)} için ${formatPrice(offer.price)} seviyesi göründü`,
    copy: `${formatDate(offer.departure_at)} kalkışlı ${offer.airline_title} uçuşu. Süre ${formatDuration(offer.duration)}.`,
    href: buildRouteHref(offer.origin, offer.destination),
  }));
}

function buildSignalsFromOffers(
  offers: TravelpayoutsSpecialOffer[],
  latestPrices: TravelpayoutsLatestPrice[],
) {
  const cheapestOffer = offers[0];
  const directCount = latestPrices.filter(
    (entry) => entry.number_of_changes === 0,
  ).length;

  return [
    {
      title: "Bugün radarımızda",
      value: `${offers.length} rota`,
      copy: "İstanbul çıkışlı bugün görülen sıcak fırsatlar.",
    },
    {
      title: "En düşük sinyal",
      value: formatPrice(cheapestOffer.price),
      copy: `${getDisplayPlaceName(cheapestOffer.destination, cheapestOffer.destination_name)} için görülen en düşük fiyat.`,
    },
    {
      title: "Direkt seçenek",
      value: `${directCount} rota`,
      copy: "Bu ay içinde aktarmasız bulunan uygun alternatifler.",
    },
  ];
}

async function loadHomepageDataFromApi(origin: string) {
  const [offersPayload, latestPayload] = await Promise.all([
    travelpayouts.getSpecialOffers({ origin }),
    travelpayouts.getLatestPrices({
      origin,
      beginningOfPeriod: CURRENT_PERIOD,
      limit: 36,
      oneWay: true,
      sorting: "price",
    }),
  ]);

  const offers = dedupeByDestination(offersPayload)
    .sort((left, right) => left.price - right.price)
    .slice(0, 6);

  const latestPrices = dedupeByDestination(latestPayload)
    .filter((entry) => entry.show_to_affiliates)
    .sort((left, right) => left.value - right.value)
    .slice(0, 24);

  if (!offers.length) {
    throw new Error("Travelpayouts ana sayfa verisi boş döndü.");
  }

  return {
    cheapestLabel: formatPrice(offers[0].price),
    freshnessLabel: formatRelativeFreshness(
      latestPrices[0]?.found_at ?? offers[0].departure_at,
    ),
    liveDeals: offers.slice(0, 3).map(toDealCard),
    routeSignals: buildSignalsFromOffers(offers, latestPrices),
    routeStories: buildStoriesFromOffers(offers),
    topRouteBars: normalizeHeights(offers),
  } satisfies HomepageData;
}

async function loadHomepageDataFromDatabase(origin: string) {
  const [baselineRowsRaw, directRowsRaw, openDealRowsRaw, topDealRowsRaw] =
    await sql.transaction([
      sql`
        SELECT
          baseline.route_key,
          baseline.origin_code,
          baseline.origin_name,
          baseline.destination_code,
          baseline.destination_name,
          baseline.last_price,
          baseline.last_seen_at,
          baseline.last_depart_date,
          baseline.sample_size,
          baseline.avg_price_30d,
          snapshot.duration_minutes,
          COALESCE(snapshot.carrier_name, snapshot.gate) AS signal_source
        FROM route_baselines baseline
        LEFT JOIN LATERAL (
          SELECT carrier_name, gate, duration_minutes
          FROM route_snapshots
          WHERE route_key = baseline.route_key
          ORDER BY found_at DESC, price ASC
          LIMIT 1
        ) snapshot ON TRUE
        WHERE baseline.origin_code = ${origin}
        ORDER BY baseline.last_seen_at DESC NULLS LAST, baseline.last_price ASC NULLS LAST
        LIMIT 24
      `,
      sql`
        SELECT COUNT(DISTINCT route_key)::text AS count
        FROM route_snapshots
        WHERE origin_code = ${origin}
          AND stops_count = 0
          AND found_at >= NOW() - INTERVAL '30 days'
      `,
      sql`
        SELECT COUNT(*)::text AS count
        FROM deals
        WHERE origin_code = ${origin}
          AND status = 'open'
      `,
      sql`
        SELECT
          origin_code,
          origin_name,
          destination_code,
          destination_name,
          price,
          saving_amount,
          score
        FROM deals
        WHERE origin_code = ${origin}
          AND status = 'open'
        ORDER BY score DESC, last_seen_at DESC
        LIMIT 8
      `,
    ]);
  const baselineRows = baselineRowsRaw as BaselineRow[];
  const directRows = directRowsRaw as CountRow[];
  const openDealRows = openDealRowsRaw as CountRow[];
  const topDealRows = topDealRowsRaw as DealRow[];

  if (!baselineRows.length) {
    return null;
  }

  const matureBaselineCount = baselineRows.filter(
    (row) => row.sample_size >= 3 && row.destination_name,
  ).length;

  if (topDealRows.length === 0 && matureBaselineCount < 3) {
    return null;
  }

  const rankedBaselineRows = [...baselineRows]
    .map((row) => ({
      ...row,
      destination_label: getDisplayPlaceName(
        row.destination_code,
        row.destination_name,
      ),
      origin_label: getDisplayPlaceName(row.origin_code, row.origin_name),
      rank: getRouteDiscoveryRank({
        destinationCode: row.destination_code,
        freshnessMinutes: getFreshnessMinutes(row.last_seen_at),
        isDirect: (row.duration_minutes ?? 0) <= 240,
        priceValue: row.last_price ?? 0,
        sampleSize: row.sample_size,
      }),
    }))
    .sort((left, right) => right.rank - left.rank)
    .slice(0, 6);
  const normalized = normalizeBarHeights(
    rankedBaselineRows.map((row) => ({
      priceValue: row.last_price ?? 0,
    })),
  );
  const openDealsCount = Number(openDealRows[0]?.count ?? "0");
  const activeSignalCount = Math.max(openDealsCount, rankedBaselineRows.length);
  const freshnessSource =
    rankedBaselineRows.find((row) => row.last_seen_at)?.last_seen_at ?? null;
  const cheapestRow = [...baselineRows].sort(
    (left, right) => (left.last_price ?? Infinity) - (right.last_price ?? Infinity),
  )[0];
  const bestStoryRows = (topDealRows.length ? topDealRows : rankedBaselineRows.slice(0, 3)).map(
    (row) => ({
      ...row,
      destination_label: getDisplayPlaceName(
        row.destination_code,
        row.destination_name,
      ),
    }),
  );

  return {
    cheapestLabel: formatPrice(cheapestRow.last_price ?? 0),
    freshnessLabel: freshnessSource
      ? formatRelativeFreshness(freshnessSource)
      : "az önce",
    liveDeals: rankedBaselineRows.slice(0, 3).map((row) => ({
      departureLabel: row.last_depart_date
        ? formatDate(row.last_depart_date)
        : "tarih yakında",
      destinationCode: row.destination_code,
      label: `${row.signal_source ?? "Fiyat sinyali"} • ${formatDuration(
        row.duration_minutes ?? 0,
      )}`,
      originCode: row.origin_code,
      price: formatPrice(row.last_price ?? 0),
      priceValue: row.last_price ?? 0,
      route: `${row.origin_label} -> ${row.destination_label}`,
      routeHref: buildRouteHref(row.origin_code, row.destination_code),
    })),
    routeSignals: [
      {
        title: "Bugün radarımızda",
        value: `${activeSignalCount} rota`,
        copy: "Neon üzerinde tutulan güncel rota sinyalleri.",
      },
      {
        title: "En düşük sinyal",
        value: formatPrice(cheapestRow.last_price ?? 0),
        copy: `${getDisplayPlaceName(
          cheapestRow.destination_code,
          cheapestRow.destination_name,
        )} için kaydedilen son düşük seviye.`,
      },
      {
        title: "Direkt seçenek",
        value: `${directRows[0]?.count ?? "0"} rota`,
        copy: "Son 30 günde aktarmasız sinyal düşüren rotalar.",
      },
    ],
    routeStories: bestStoryRows.map(
      (row, index) => ({
        eyebrow: ["Deal dosyası", "Ay bazlı av", "Kısa kaçış"][index] ?? "Rota dosyası",
        title: `${row.destination_label} için ${formatPrice(
          "score" in row ? row.price : row.last_price ?? 0,
        )} seviyesi kaydedildi`,
        copy:
          "score" in row
            ? `${formatPrice(row.saving_amount ?? 0)} tasarruf sinyali. Deal skoru ${Math.round(row.score)}. ${getRouteThemeTags(row.destination_code).join(" • ")}`
            : `${row.sample_size} örnekten oluşan baseline ile izleniyor.`,
        href: buildRouteHref(row.origin_code, row.destination_code),
      }),
    ),
    topRouteBars: rankedBaselineRows.map((row, index) => ({
      code: row.destination_code,
      height: normalized[index]?.height ?? "60%",
      name: row.destination_label,
      price: formatPrice(row.last_price ?? 0),
    })),
  } satisfies HomepageData;
}

async function loadRoutePageDataFromApi(origin: string, destination: string) {
  const [latestPayload, offersPayload] = await Promise.all([
    travelpayouts.getLatestPrices({
      origin,
      destination,
      beginningOfPeriod: CURRENT_PERIOD,
      limit: 12,
      oneWay: true,
      sorting: "price",
    }),
    travelpayouts.getSpecialOffers({ origin }),
  ]);

  const recentFinds = latestPayload
    .filter((entry) => entry.show_to_affiliates)
    .sort((left, right) => left.value - right.value)
    .slice(0, 6);

  if (!recentFinds.length) {
    return null;
  }

  const matchingOffer = offersPayload.find(
    (offer) => offer.destination === destination,
  );
  const originName = matchingOffer?.origin_name ?? origin;
  const destinationName = matchingOffer?.destination_name ?? destination;
  const bestPriceValue = recentFinds[0].value;
  const averageValue = Math.round(
    recentFinds.reduce((sum, item) => sum + item.value, 0) / recentFinds.length,
  );
  const directCount = recentFinds.filter(
    (entry) => entry.number_of_changes === 0,
  ).length;
  const fastestDuration = Math.min(...recentFinds.map((entry) => entry.duration));
  const freshest = [...recentFinds].sort(
    (left, right) =>
      new Date(right.found_at).getTime() - new Date(left.found_at).getTime(),
  )[0];
  const indexing = buildRouteIndexingDecision({
    dataSource: "api",
    freshnessMinutes: getFreshnessMinutes(freshest.found_at),
    hasDeal: false,
    hasNamedDestination: Boolean(destinationName && destinationName !== destination),
    recentFindCount: recentFinds.length,
    sampleSize: recentFinds.length,
  });

  return {
    averagePrice: formatPrice(averageValue),
    bestPrice: formatPrice(bestPriceValue),
    cheapestDate: formatDate(recentFinds[0].depart_date),
    dataSource: "api",
    destinationCode: destination,
    destinationName,
    directCount: `${directCount} rota`,
    fastestDuration: formatDuration(fastestDuration),
    freshnessLabel: formatRelativeFreshness(freshest.found_at),
    indexing,
    offerHeadline: `${originName} -> ${destinationName} hattında ${formatPrice(bestPriceValue)} seviyesinde fırsat görüldü`,
    offerSummary: matchingOffer
      ? `${matchingOffer.airline_title} ile ${formatDate(matchingOffer.departure_at)} tarihli özel teklif, bu rotadaki en dikkat çekici sinyallerden biri.`
      : `${originName} çıkışlı ${destinationName} rotasında son taranan fiyatlar bu aralıkta kümeleniyor.`,
    originCode: origin,
    originName,
    sampleSize: recentFinds.length,
    recentFinds: recentFinds.map((entry) => ({
      date: formatDateTime(entry.depart_date),
      duration: formatDuration(entry.duration),
      gate: entry.gate,
      price: formatPrice(entry.value),
      priceValue: entry.value,
      stopsLabel:
        entry.number_of_changes === 0
          ? "Direkt"
          : `${entry.number_of_changes} aktarma`,
    })),
  } satisfies RoutePageData;
}

async function loadRoutePageDataFromDatabase(origin: string, destination: string) {
  const routeKey = `${origin}:${destination}`;
  const [baselineRowsRaw, recentRowsRaw, dealRowsRaw] = await sql.transaction([
    sql`
      SELECT
        route_key,
        origin_code,
        origin_name,
        destination_code,
        destination_name,
        last_price,
        last_seen_at,
        last_depart_date,
        sample_size,
        avg_price_30d,
        NULL::integer AS duration_minutes,
        NULL::text AS signal_source
      FROM route_baselines
      WHERE route_key = ${routeKey}
      LIMIT 1
    `,
    sql`
      SELECT
        depart_date,
        duration_minutes,
        found_at,
        gate,
        price,
        stops_count
      FROM route_snapshots
      WHERE route_key = ${routeKey}
      ORDER BY found_at DESC, price ASC
      LIMIT 6
    `,
    sql`
      SELECT
        origin_code,
        origin_name,
        destination_code,
        destination_name,
        price,
        saving_amount,
        score
      FROM deals
      WHERE route_key = ${routeKey}
        AND status = 'open'
      ORDER BY score DESC, last_seen_at DESC
      LIMIT 1
    `,
  ]);
  const baselineRows = baselineRowsRaw as BaselineRow[];
  const recentRows = recentRowsRaw as RouteRecentRow[];
  const dealRows = dealRowsRaw as DealRow[];

  const baseline = baselineRows[0];

  if (!baseline || !recentRows.length) {
    return null;
  }

  const bestPriceValue = Math.min(...recentRows.map((row) => row.price));
  const averageValue = Math.round(
    recentRows.reduce((sum, row) => sum + row.price, 0) / recentRows.length,
  );
  const directCount = recentRows.filter((row) => row.stops_count === 0).length;
  const fastestDuration = Math.min(
    ...recentRows.map((row) => row.duration_minutes),
  );
  const freshest = [...recentRows].sort(
    (left, right) =>
      new Date(right.found_at).getTime() - new Date(left.found_at).getTime(),
  )[0];
  const topDeal = dealRows[0];
  const destinationLabel = getDisplayPlaceName(
    destination,
    baseline.destination_name,
  );
  const originLabel = getDisplayPlaceName(origin, baseline.origin_name);
  const destinationEntry = getAirportCatalogEntry(destination);
  const indexing = buildRouteIndexingDecision({
    dataSource: "database",
    freshnessMinutes: getFreshnessMinutes(freshest.found_at),
    hasDeal: Boolean(topDeal),
    hasNamedDestination: Boolean(
      baseline.destination_name && baseline.destination_name !== destination,
    ),
    recentFindCount: recentRows.length,
    sampleSize: baseline.sample_size,
  });

  return {
    averagePrice: formatPrice(averageValue),
    bestPrice: formatPrice(bestPriceValue),
    cheapestDate: formatDate(recentRows[0].depart_date),
    dataSource: "database",
    destinationCode: destination,
    destinationName: destinationLabel,
    directCount: `${directCount} rota`,
    fastestDuration: formatDuration(fastestDuration),
    freshnessLabel: formatRelativeFreshness(freshest.found_at),
    indexing,
    offerHeadline: `${originLabel} -> ${destinationLabel} hattında ${formatPrice(bestPriceValue)} seviyesinde fırsat görüldü`,
    offerSummary: topDeal
      ? `${formatPrice(topDeal.saving_amount ?? 0)} tasarruf sinyali üreten açık deal mevcut. Bu rota şu an baseline ortalamasının altında izleniyor. ${destinationEntry?.visaFreeForTR ? "Türk pasaportu için vizesiz avantajı var." : "Vize gereksinimi ayrıca kontrol edilmeli."}`
      : `${baseline.sample_size} örnekten türetilen baseline ile bu rotadaki son sinyaller karşılaştırılıyor.`,
    originCode: origin,
    originName: originLabel,
    sampleSize: baseline.sample_size,
    recentFinds: recentRows.map((row) => ({
      date: formatDateTime(row.depart_date),
      duration: formatDuration(row.duration_minutes),
      gate: row.gate ?? "Travelpayouts",
      price: formatPrice(row.price),
      priceValue: row.price,
      stopsLabel: row.stops_count === 0 ? "Direkt" : `${row.stops_count} aktarma`,
    })),
  } satisfies RoutePageData;
}

export async function getHomepageData(origin = "IST") {
  try {
    return await getOrSetCache(
      `rotamio:v3:homepage:${origin}:tr:try`,
      HOME_CACHE_TTL,
      async () =>
        (await loadHomepageDataFromDatabase(origin)) ??
        loadHomepageDataFromApi(origin),
    );
  } catch {
    return fallbackHomepageData;
  }
}

export async function getRoutePageData(origin: string, destination: string) {
  try {
    return await getOrSetCache(
      `rotamio:v4:route:${origin}:${destination}:tr:try`,
      ROUTE_CACHE_TTL,
      async () =>
        (await loadRoutePageDataFromDatabase(origin, destination)) ??
        loadRoutePageDataFromApi(origin, destination),
    );
  } catch {
    return null;
  }
}

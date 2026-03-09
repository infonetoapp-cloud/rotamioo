import type { Locale } from "@/lib/i18n";

export const editorialWorkflowStates = [
  "draft",
  "review",
  "ready",
  "published",
  "noindex",
] as const;

export type EditorialWorkflowState = (typeof editorialWorkflowStates)[number];

export const blockTypes = [
  "route-opportunity",
  "cheapest-time",
  "best-areas-to-stay",
  "one-day-itinerary",
  "three-day-itinerary",
  "walking-route-map",
  "airport-to-center",
  "budget-snapshot",
  "neighborhood-compare",
  "visa-free-angle",
  "weekend-escape",
  "hotel-shortlist",
] as const;

export type ContentBlockType = (typeof blockTypes)[number];

type ContentBlockDefinition = {
  key: ContentBlockType;
  labels: Record<Locale, string>;
  sectionTitle: Record<Locale, string>;
  description: Record<Locale, string>;
  defaultWordRange: [number, number];
  discoverEligible: boolean;
  requiresMap: boolean;
  requiresFreshData: boolean;
  recommendedSchema: string[];
  indexableByDefault: boolean;
};

export const contentBlockDefinitions: Record<
  ContentBlockType,
  ContentBlockDefinition
> = {
  "route-opportunity": {
    key: "route-opportunity",
    labels: {
      tr: "Rota fırsatı",
      en: "Route opportunity",
    },
    sectionTitle: {
      tr: "Neden şimdi ucuz?",
      en: "Why is it cheap now?",
    },
    description: {
      tr: "Fiyat düşüşünü bağlam, tarih ve karar sinyaliyle açıklayan fırsat bloğu.",
      en: "A deal block that explains the price drop with context, timing, and decision signals.",
    },
    defaultWordRange: [180, 320],
    discoverEligible: true,
    requiresMap: false,
    requiresFreshData: true,
    recommendedSchema: ["WebPage", "FAQPage"],
    indexableByDefault: false,
  },
  "cheapest-time": {
    key: "cheapest-time",
    labels: {
      tr: "En ucuz zaman",
      en: "Cheapest time",
    },
    sectionTitle: {
      tr: "En ucuz ne zaman gidilir?",
      en: "When is it cheapest to visit?",
    },
    description: {
      tr: "Ay bazlı fiyat matrisi ve talep kırılımı sunan sezon bloğu.",
      en: "A seasonality block with month-based price matrix and demand breakdown.",
    },
    defaultWordRange: [500, 900],
    discoverEligible: true,
    requiresMap: false,
    requiresFreshData: true,
    recommendedSchema: ["FAQPage", "HowTo"],
    indexableByDefault: true,
  },
  "best-areas-to-stay": {
    key: "best-areas-to-stay",
    labels: {
      tr: "Kalınacak bölgeler",
      en: "Best areas to stay",
    },
    sectionTitle: {
      tr: "Hangi bölgede kalmalı?",
      en: "Where should you stay?",
    },
    description: {
      tr: "Mahalle karşılaştırması, erişim ve bütçe filtresi sunan karar bloğu.",
      en: "A decision block comparing neighborhoods by access, vibe, and budget.",
    },
    defaultWordRange: [900, 1600],
    discoverEligible: true,
    requiresMap: true,
    requiresFreshData: false,
    recommendedSchema: ["FAQPage", "ItemList"],
    indexableByDefault: true,
  },
  "one-day-itinerary": {
    key: "one-day-itinerary",
    labels: {
      tr: "1 günlük plan",
      en: "1 day itinerary",
    },
    sectionTitle: {
      tr: "1 günde nasıl gezilir?",
      en: "How to see it in 1 day",
    },
    description: {
      tr: "Saat bazlı akış, yürüyüş sırası ve yağmur alternatifi veren plan bloğu.",
      en: "An itinerary block with hourly flow, walking order, and rainy-day swaps.",
    },
    defaultWordRange: [1100, 1800],
    discoverEligible: true,
    requiresMap: true,
    requiresFreshData: false,
    recommendedSchema: ["HowTo", "FAQPage"],
    indexableByDefault: true,
  },
  "three-day-itinerary": {
    key: "three-day-itinerary",
    labels: {
      tr: "3 günlük plan",
      en: "3 day itinerary",
    },
    sectionTitle: {
      tr: "3 günde nasıl gezilir?",
      en: "How to see it in 3 days",
    },
    description: {
      tr: "Gün bazlı plan, mahalle dağılımı ve tempo önerisi veren şehir planı bloğu.",
      en: "A city planning block with day-by-day flow, neighborhood split, and pacing.",
    },
    defaultWordRange: [1400, 2200],
    discoverEligible: true,
    requiresMap: true,
    requiresFreshData: false,
    recommendedSchema: ["HowTo", "FAQPage"],
    indexableByDefault: true,
  },
  "walking-route-map": {
    key: "walking-route-map",
    labels: {
      tr: "Yürüyüş rotası",
      en: "Walking route map",
    },
    sectionTitle: {
      tr: "Yürüyerek gezilecek rota",
      en: "Walkable route",
    },
    description: {
      tr: "Durak sırası, mesafe ve harita bindirmesi olan rota bloğu.",
      en: "A route block with stop order, distance, and map overlay.",
    },
    defaultWordRange: [900, 1500],
    discoverEligible: true,
    requiresMap: true,
    requiresFreshData: false,
    recommendedSchema: ["HowTo", "ItemList"],
    indexableByDefault: true,
  },
  "airport-to-center": {
    key: "airport-to-center",
    labels: {
      tr: "Havalimanından şehir merkezine",
      en: "Airport to city center",
    },
    sectionTitle: {
      tr: "Havalimanından merkeze nasıl gidilir?",
      en: "How to get from the airport to the center",
    },
    description: {
      tr: "Ulaşım süresi, fiyat ve transfer türlerini kıyaslayan blok.",
      en: "A transfer block comparing travel time, price, and transfer types.",
    },
    defaultWordRange: [800, 1400],
    discoverEligible: false,
    requiresMap: true,
    requiresFreshData: true,
    recommendedSchema: ["FAQPage", "HowTo"],
    indexableByDefault: true,
  },
  "budget-snapshot": {
    key: "budget-snapshot",
    labels: {
      tr: "Bütçe özeti",
      en: "Budget snapshot",
    },
    sectionTitle: {
      tr: "Bu şehir ne kadar tutar?",
      en: "How much does this city cost?",
    },
    description: {
      tr: "Günlük ortalama harcama, otel ve ulaşım kıyasını sunan bütçe bloğu.",
      en: "A cost block summarizing daily spend, hotel range, and transport expectations.",
    },
    defaultWordRange: [500, 900],
    discoverEligible: true,
    requiresMap: false,
    requiresFreshData: true,
    recommendedSchema: ["FAQPage"],
    indexableByDefault: true,
  },
  "neighborhood-compare": {
    key: "neighborhood-compare",
    labels: {
      tr: "Mahalle karşılaştırması",
      en: "Neighborhood comparison",
    },
    sectionTitle: {
      tr: "Bölgeleri hızlı karşılaştır",
      en: "Compare areas quickly",
    },
    description: {
      tr: "Yürünebilirlik, gürültü, bütçe ve erişim farkını yan yana veren blok.",
      en: "A comparison block showing walkability, noise, budget, and access side by side.",
    },
    defaultWordRange: [450, 850],
    discoverEligible: false,
    requiresMap: true,
    requiresFreshData: false,
    recommendedSchema: ["ItemList", "FAQPage"],
    indexableByDefault: true,
  },
  "visa-free-angle": {
    key: "visa-free-angle",
    labels: {
      tr: "Vizesiz açı",
      en: "Visa-free angle",
    },
    sectionTitle: {
      tr: "Vizesizse neden mantıklı?",
      en: "Why it works as visa-free travel",
    },
    description: {
      tr: "Vizesiz karar kolaylığını ve pasaport yükünü azaltan avantajları açıklayan blok.",
      en: "A block explaining the ease and reduced friction of visa-free travel.",
    },
    defaultWordRange: [220, 420],
    discoverEligible: true,
    requiresMap: false,
    requiresFreshData: true,
    recommendedSchema: ["FAQPage"],
    indexableByDefault: false,
  },
  "weekend-escape": {
    key: "weekend-escape",
    labels: {
      tr: "Hafta sonu kaçamağı",
      en: "Weekend escape",
    },
    sectionTitle: {
      tr: "Hafta sonuna uyuyor mu?",
      en: "Does it fit a weekend trip?",
    },
    description: {
      tr: "Cuma çıkış, Pazar dönüş ve uçuş süresi penceresiyle karar veren blok.",
      en: "A block evaluating Friday departure, Sunday return, and total flight time fit.",
    },
    defaultWordRange: [300, 520],
    discoverEligible: true,
    requiresMap: false,
    requiresFreshData: true,
    recommendedSchema: ["FAQPage"],
    indexableByDefault: false,
  },
  "hotel-shortlist": {
    key: "hotel-shortlist",
    labels: {
      tr: "Otel kısa listesi",
      en: "Hotel shortlist",
    },
    sectionTitle: {
      tr: "Hangi otel tipine bakılmalı?",
      en: "Which hotel type should you consider?",
    },
    description: {
      tr: "Bölge, bütçe ve profil bazında otel filtresi sunan affiliate bloğu.",
      en: "An affiliate-ready hotel block filtered by area, budget, and traveler profile.",
    },
    defaultWordRange: [250, 500],
    discoverEligible: false,
    requiresMap: false,
    requiresFreshData: true,
    recommendedSchema: ["ItemList"],
    indexableByDefault: false,
  },
};

export const editorialQualityGates = [
  {
    key: "original_value",
    label: {
      tr: "Özgün değer",
      en: "Original value",
    },
    description: {
      tr: "Blok sadece yeniden yazım değil, özgün karar kolaylığı veya veri sunmalı.",
      en: "The block must offer original decision support or data, not just a rewrite.",
    },
  },
  {
    key: "entity_alignment",
    label: {
      tr: "Varlık uyumu",
      en: "Entity alignment",
    },
    description: {
      tr: "Başlık, görsel, harita ve veri aynı şehir/rota varlığına oturmalı.",
      en: "Headline, imagery, map, and data must align to the same city/route entity.",
    },
  },
  {
    key: "freshness_or_evergreen",
    label: {
      tr: "Tazelik veya evergreen gerekçesi",
      en: "Freshness or evergreen rationale",
    },
    description: {
      tr: "Blok ya güncel veriyle beslenmeli ya da açık evergreen bir değeri olmalı.",
      en: "The block must be backed by current data or have a clear evergreen purpose.",
    },
  },
  {
    key: "affiliate_after_value",
    label: {
      tr: "Değer önce, affiliate sonra",
      en: "Value first, affiliate second",
    },
    description: {
      tr: "Affiliate CTA karar bölümünden sonra gelmeli, önce bilgi sunulmalı.",
      en: "Affiliate CTAs should come after the decision section, not before the value.",
    },
  },
  {
    key: "index_gate",
    label: {
      tr: "İndeks kapısı",
      en: "Index gate",
    },
    description: {
      tr: "Zayıf veya tekrarlı blok kümeleri publish yerine draft/noindex kalmalı.",
      en: "Weak or repetitive block sets should remain draft/noindex instead of published.",
    },
  },
] as const;

export function getContentBlockDefinition(blockType: ContentBlockType) {
  return contentBlockDefinitions[blockType];
}

export function getContentBlockLabel(
  blockType: ContentBlockType,
  locale: Locale,
) {
  return contentBlockDefinitions[blockType].labels[locale];
}

export function getContentBlockSectionTitle(
  blockType: ContentBlockType,
  locale: Locale,
) {
  return contentBlockDefinitions[blockType].sectionTitle[locale];
}

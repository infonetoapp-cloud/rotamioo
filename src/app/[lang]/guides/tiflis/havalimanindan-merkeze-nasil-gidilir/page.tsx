import type { Metadata } from "next";
import { Fraunces, Instrument_Sans } from "next/font/google";
import { notFound } from "next/navigation";
import {
  TbilisiAirportGuideContent,
  type ArrivalStep,
  type ComparisonRow,
  type ESimCard,
  type GalleryImage,
  type GuideFaq,
  type GuideHeroMeta,
  type RelatedLink,
  type RouteCheckpoint,
  type ScenarioCard,
  type TransportOption,
} from "@/components/guides/tbilisi-airport-guide-content";
import type { GuideCurrencyConfig } from "@/components/guides/guide-currency-tools";
import { getAirportImage } from "@/lib/city-images";
import { getOfficialFxSnapshot } from "@/lib/fx-rates";
import {
  absoluteUrl,
  assetUrl,
} from "@/lib/site";
import { createGuideArticleJsonLd, createGuideMetadata } from "@/lib/guide-seo";
import { tbilisiAirportGuideMeta } from "@/lib/guide-registry";
import {
  getLocalizedPath,
  isActiveLocale,
  type ActiveLocale,
} from "@/lib/i18n";
import { createTravelpayoutsPartnerLinks } from "@/lib/travel-affiliates";

export const revalidate = 86400;

const fraunces = Fraunces({
  display: "swap",
  subsets: ["latin", "latin-ext"],
  weight: ["500", "600", "700"],
});

const instrumentSans = Instrument_Sans({
  display: "swap",
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600", "700"],
});

const guidePath = "/guides/tiflis/havalimanindan-merkeze-nasil-gidilir";
const officialTransportationUrl = "https://airport.ge/transportation/";
const guideImage =
  getAirportImage("TBS", "wide", 0)?.src ??
  assetUrl("/images/cities/tbilisi/tbilisi-wide-01.jpeg");

const galleryImages: ReadonlyArray<GalleryImage> = [
  {
    src:
      getAirportImage("TBS", "card", 0)?.src ??
      assetUrl("/images/cities/tbilisi/tbilisi-card-01.jpeg"),
    alt: "Old Tbilisi sokakları ve tarihi doku",
    label: "Old Tbilisi aksı",
  },
  {
    src:
      getAirportImage("TBS", "card", 1)?.src ??
      assetUrl("/images/cities/tbilisi/tbilisi-card-02.jpeg"),
    alt: "Rustaveli ve merkez aksını hissettiren Tiflis kareleri",
    label: "Rustaveli hissi",
  },
  {
    src:
      getAirportImage("TBS", "card", 2)?.src ??
      assetUrl("/images/cities/tbilisi/tbilisi-card-03.jpeg"),
    alt: "Tiflis şehir merkezi atmosferi ve yürünebilir alanlar",
    label: "Merkez atmosferi",
  },
] as const;

const sourceLinks = {
  airalo: "https://www.airalo.com/georgia-esim",
  gettransfer: "https://gettransfer.com/en",
  welcomepickups: "https://www.welcomepickups.com/tbilisi/airport-transfer/",
  yesim: "https://yesim.app/countries/georgia-esim",
} as const;

const fallbackAffiliateLinks = {
  "tbilisi-airport-transfer-welcome":
    "https://tp.media/r?campaign_id=627&marker=708646&p=8919&trs=505282&u=https%3A%2F%2Fwww.welcomepickups.com%2Ftbilisi%2Fairport-transfer%2F",
  "tbilisi-airport-transfer-gettransfer":
    "https://tp.media/r?campaign_id=147&marker=708646&p=4439&trs=505282&u=https%3A%2F%2Fgettransfer.com%2Fen",
  "tbilisi-esim-airalo":
    "https://tp.media/r?campaign_id=541&marker=708646&p=8310&trs=505282&u=https%3A%2F%2Fwww.airalo.com%2Fgeorgia-esim",
  "tbilisi-esim-yesim":
    "https://tp.media/r?campaign_id=224&marker=708646&p=5998&trs=505282&u=https%3A%2F%2Fyesim.app%2Fcountries%2Fgeorgia-esim",
} as const;

const scenarioCards: ReadonlyArray<ScenarioCard> = [
  { title: "Gece 23:00 sonrası", body: "Toplu taşımayı ana plan yapma. Taksi veya önceden ayarlanmış transfer burada daha güvenli karar." },
  { title: "İlk kez Tiflis", body: "Adres, ödeme ve internet kararını tek noktaya indirmek istiyorsan transfer daha az yorar." },
  { title: "Hafif bagaj + gündüz", body: "Merkez aksına gidiyorsan 337 otobüsü fiyat/işlev dengesi açısından hâlâ güçlü." },
  { title: "Tren saatine uyuyorsa", body: "Fiyat avantajı çok yüksek; ama sadece iki sefer mantığıyla yedek değil, planlı bir çözüm." },
] as const;

const comparisonRows: ReadonlyArray<ComparisonRow> = [
  {
    name: "Önceden ayarlanmış transfer",
    price: "Rezervasyona göre / sabit fiyat",
    duration: "25-35 dk",
    lateNight: "Evet",
    luggage: "Rahat",
    bestFor: "İlk kez gelenler, aileler, gece varışı",
    note: "Bagaj, adres ve sürücü koordinasyonunu tek noktada çözer.",
  },
  {
    name: "Resmî taksi",
    price: "30-50 GEL",
    money: {
      currency: "GEL",
      min: 30,
      max: 50,
    },
    duration: "20-30 dk",
    lateNight: "Evet",
    luggage: "Rahat",
    bestFor: "Hızlı ve spontan geçiş",
    note: "Resmî havaalanı sayfasındaki merkez fiyat aralığı; trafik ve rota ile oynayabilir.",
  },
  {
    name: "337 belediye otobüsü",
    price: "1 GEL",
    money: {
      currency: "GEL",
      amount: 1,
    },
    duration: "45-70 dk",
    lateNight: "Hayır",
    luggage: "Sınırlı",
    bestFor: "Gündüz varışı, hafif bagaj, bütçe odaklı gezgin",
    note: "Freedom Square ve Station Square aksı için mantıklı; durak ve trafik etkisi yüksek.",
  },
  {
    name: "Havalimanı treni",
    price: "0.50 GEL",
    money: {
      currency: "GEL",
      amount: 0.5,
    },
    duration: "40 dk",
    lateNight: "Hayır",
    luggage: "Orta",
    bestFor: "Saati trene uyanlar",
    note: "Resmî sayfada günde iki sefer veriliyor; bu yüzden ana omurga değil niş seçenek.",
  },
] as const;

const routeCheckpoints: ReadonlyArray<RouteCheckpoint> = [
  { title: "TBS çıkışı", detail: "İlk internet, ödeme ve ulaşım kararını burada veriyorsun.", emphasis: "Başlangıç" },
  { title: "Kakheti Highway koridoru", detail: "Taksi ve transferin merkeze en temiz geçtiği ana aks.", emphasis: "En hızlı hat" },
  { title: "Freedom Square / Rustaveli", detail: "İlk kez gelenlerin çoğu için gerçek merkez hissi burada başlıyor.", emphasis: "Merkez" },
  { title: "Station Square 1", detail: "337 otobüsünün resmi uç noktası ve aktarma potansiyeli yüksek düğüm.", emphasis: "Toplu taşıma" },
] as const;

const arrivalSteps: ReadonlyArray<ArrivalStep> = [
  { title: "eSIM’i uçuş öncesinde kur", body: "Uçaktan iner inmez harita, sürücü mesajı ve otel check-in için veriyi hazır tut." },
  { title: "Gece inişinde 337’ye güvenme", body: "Mart 2026’da erişilebilen resmî sayfada son otobüs 22:59 görünüyor." },
  { title: "Adresini merkez aksı olarak netleştir", body: "Freedom Square, Rustaveli veya Old Tbilisi olduğunu önceden biliyorsan doğru seçimi daha hızlı yaparsın." },
  { title: "Temassız ödeme veya yerel ödeme planın hazır olsun", body: "Özellikle bütçe modunda toplu taşımayı kullanacaksan ödeme sürtünmesini azaltır." },
  { title: "Sadece şehir merkezi için araç kiralamayı şart sanma", body: "Kazbegi veya Kakheti yoksa merkez içi akışta çoğu gezgin için gereksiz kalır." },
] as const;

const eSimCards = (affiliateLinks: Record<string, string>): ReadonlyArray<ESimCard> => [
  {
    name: "Airalo",
    badge: "Dengeli başlangıç",
    body: "Şehir merkezine geçerken harita, mesajlaşma ve temel kullanım için temiz ve risksiz bir ilk tercih.",
    note: "Kısa ve orta süreli şehir odaklı kullanım için mantıklı başlangıç çizgisi.",
    href: affiliateLinks["tbilisi-esim-airalo"],
    accent: "warm",
  },
  {
    name: "Yesim",
    badge: "Esnek alternatif",
    body: "Kurulum sadeliği ve hızlı karar ekranı isteyenler için doğal bir ikinci seçenek.",
    note: "Kısa konaklama veya daha esnek paket mantığı arayanlar için iyi alternatif.",
    href: affiliateLinks["tbilisi-esim-yesim"],
    accent: "cool",
  },
] as const;

const faqItems: ReadonlyArray<GuideFaq> = [
  {
    question: "337 otobüsü gece çalışıyor mu?",
    answer:
      "Mart 2026'da erişilebilen Tiflis Havalimanı ulaşım sayfasında 337 belediye otobüsü 06:59-22:59 arasında görünüyor. Bu yüzden gece geç inişte ana plan olarak düşünmek riskli.",
  },
  {
    question: "Tiflis Havalimanından merkeze taksi ne kadar?",
    answer:
      "Airport.ge üzerindeki ulaşım bilgisinde şehir merkezi için resmî taksi aralığı 30-50 GEL olarak veriliyor. Nihai tutar trafik ve bırakılacağın noktaya göre değişebilir.",
  },
  {
    question: "Tren mantıklı mı, yoksa sadece ucuz mu?",
    answer:
      "Tren fiyat açısından çok güçlü ama çoğu gezgin için ana çözüm değil; çünkü resmî sayfada günde iki sefer yer alıyor. Saatin tam uyuyorsa değerli, aksi halde yedek plan sayılmaz.",
  },
  {
    question: "İlk kez gidiyorsam transfer mi yoksa taksi mi seçmeliyim?",
    answer:
      "Gece inişi, ağır bagaj veya adres stresini azaltmak istiyorsan transfer daha temiz karar. Gündüz indiysen ve hızlıca geçmek istiyorsan resmî taksi daha spontane bir alternatif olur.",
  },
  {
    question: "Tiflis’e inmeden önce eSIM almak gerçekten gerekli mi?",
    answer:
      "Zorunlu değil ama ilk 15 dakikadaki sürtünmeyi ciddi biçimde azaltıyor. Harita açmak, sürücüye yazmak veya yedek plan görmek istiyorsan eSIM'i uçuş öncesinde kurmak mantıklı.",
  },
] as const;

async function getAffiliateLinks() {
  try {
    const links = await createTravelpayoutsPartnerLinks([
      { campaign: "tbilisi-airport-transfer-welcome", sourceUrl: sourceLinks.welcomepickups },
      { campaign: "tbilisi-airport-transfer-gettransfer", sourceUrl: sourceLinks.gettransfer },
      { campaign: "tbilisi-esim-airalo", sourceUrl: sourceLinks.airalo },
      { campaign: "tbilisi-esim-yesim", sourceUrl: sourceLinks.yesim },
    ]);

    return Object.fromEntries(
      links.map((link) => [link.campaign ?? link.sourceUrl, link.affiliateUrl]),
    ) as Record<string, string>;
  } catch {
    return fallbackAffiliateLinks as Record<string, string>;
  }
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;

  if (!isActiveLocale(lang)) {
    return {};
  }

  return createGuideMetadata(lang as ActiveLocale, tbilisiAirportGuideMeta, guideImage);
}

export default async function TbilisiAirportGuidePage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;

  if (!isActiveLocale(lang)) {
    notFound();
  }

  const locale = lang as ActiveLocale;
  const [affiliateLinks, initialFxSnapshot] = await Promise.all([
    getAffiliateLinks(),
    getOfficialFxSnapshot("GEL"),
  ]);
  const localizedPath = getLocalizedPath(locale, guidePath);
  const homepagePath = getLocalizedPath(locale, "/");
  const guidesPath = getLocalizedPath(locale, "/guides");
  const routePath = getLocalizedPath(locale, "/rota/ist-tbs");
  const methodologyPath = getLocalizedPath(locale, "/metodoloji");
  const affiliateDisclosurePath = getLocalizedPath(locale, "/affiliate-aciklama");
  const editorialPolicyPath = getLocalizedPath(locale, "/editorial-politika");
  const heroMeta: GuideHeroMeta = {
    author: tbilisiAirportGuideMeta.author.name,
    authorPath: getLocalizedPath(locale, `/yazar/${tbilisiAirportGuideMeta.author.slug}`),
    authorRole: tbilisiAirportGuideMeta.author.role,
    publishedLabel: tbilisiAirportGuideMeta.publishedLabel,
    updatedLabel: tbilisiAirportGuideMeta.updatedLabel,
    readTime: tbilisiAirportGuideMeta.readTime,
    location: tbilisiAirportGuideMeta.location,
    shareUrl: absoluteUrl(localizedPath),
  };

  const transportOptions: ReadonlyArray<TransportOption> = [
    {
      name: "Önceden ayarlanmış transfer",
      subtitle: "En rahat çizgi",
      price: "Rezervasyona göre / sabit fiyat",
      duration: "25-35 dk",
      availability: "24 saat",
      bestFor: "İlk kez gelenler, gece varışı, aileler",
      body: "Kapıdan çıkar çıkmaz araca geçersin; adres, valiz ve ilk internet stresini aynı anda çözmek zorunda kalmazsın.",
      ctaLabel: "Transferi gör",
      ctaHref: affiliateLinks["tbilisi-airport-transfer-welcome"],
      ctaVariant: "primary",
    },
    {
      name: "Resmî taksi",
      subtitle: "En hızlı spontan çözüm",
      price: "30-50 GEL",
      money: {
        currency: "GEL",
        min: 30,
        max: 50,
      },
      duration: "20-30 dk",
      availability: "24 saat",
      bestFor: "Merkeze hızlı geçmek isteyenler",
      body: "Airport.ge ulaşım bilgisinde şehir merkezi için 30-50 GEL aralığı veriliyor. Gece inişinde güvenli yedek plan olarak güçlü.",
    },
    {
      name: "337 belediye otobüsü",
      subtitle: "En düşük maliyet",
      price: "1 GEL",
      money: {
        currency: "GEL",
        amount: 1,
      },
      duration: "45-70 dk",
      availability: "06:59-22:59",
      bestFor: "Gündüz varışı, hafif bagaj, merkez aksı",
      body: "Freedom Square ve Station Square aksı için gerçekten ekonomik. Ama durak, trafik ve bagaj nedeniyle sürtünmesi daha yüksek.",
    },
    {
      name: "Havalimanı treni",
      subtitle: "Niş seçenek",
      price: "0.50 GEL",
      money: {
        currency: "GEL",
        amount: 0.5,
      },
      duration: "40 dk",
      availability: "Günde 2 sefer",
      bestFor: "Saati trene tam uyanlar",
      body: "Çok ucuz ama frekansı düşük. Bu yüzden çoğu yolcu için ana plan değil, planlı ve sınırlı bir alternatif.",
    },
  ];

  const relatedLinks: ReadonlyArray<RelatedLink> = [
    {
      eyebrow: "Rota dosyası",
      title: "İstanbul → Tiflis rota dosyası",
      description: "Uçuş fiyatı, rota bağlamı ve Tiflis kararını aynı çerçevede okumak için.",
      href: routePath,
      image: getAirportImage("TBS", "wide", 1)?.src ?? guideImage,
    },
    {
      eyebrow: "Rehberler",
      title: "Tüm Rotamio rehberleri",
      description: "Aynı utility-first mantıkla hazırlanmış diğer karar rehberlerine geç.",
      href: guidesPath,
      image: galleryImages[0]?.src ?? guideImage,
    },
    {
      eyebrow: "Metodoloji",
      title: "Rotamio nasıl karar veriyor?",
      description: "Affiliate yerleşimini ve editoryal çerçeveyi nasıl kurduğumuzu net biçimde gör.",
      href: methodologyPath,
      image: galleryImages[2]?.src ?? guideImage,
    },
  ];

  const articleJsonLd = createGuideArticleJsonLd(locale, tbilisiAirportGuideMeta, guideImage);

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqItems.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Ana sayfa", item: absoluteUrl(homepagePath) },
      { "@type": "ListItem", position: 2, name: "Rehberler", item: absoluteUrl(guidesPath) },
      { "@type": "ListItem", position: 3, name: "Tiflis Havalimanından Merkeze Nasıl Gidilir", item: absoluteUrl(localizedPath) },
    ],
  };

  const itemListJsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: transportOptions.map((option, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: option.name,
      description: option.body,
    })),
  };

  const sourceNote =
    "337 otobüsü çalışma saatleri, resmî taksi fiyat aralığı ve tren sefer özeti Tiflis Havalimanı'nın Mart 2026'da erişilebilen ulaşım sayfasına göre güncellendi.";

  const currencyConfig: GuideCurrencyConfig = {
    baseCurrency: "GEL",
    baseLabel: "Gürcistan larisi",
    countryLabel: "Gürcistan",
    defaultTargets: ["TRY", "EUR", "USD"],
    quickAmounts: [10, 20, 50, 100],
    sourceLabel: "Gürcistan Merkez Bankası",
    sourceUrl: "https://nbg.gov.ge/en/monetary-policy/currency",
    initialSnapshot: initialFxSnapshot,
    storageKey: "guide-currency:tbilisi-airport-to-center",
  };

  return (
    <main className="min-h-screen bg-white text-slate-950">
      <script
        type="application/ld+json"
        suppressHydrationWarning
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      <script
        type="application/ld+json"
        suppressHydrationWarning
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <script
        type="application/ld+json"
        suppressHydrationWarning
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        suppressHydrationWarning
        dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListJsonLd) }}
      />

      <TbilisiAirportGuideContent
        affiliateDisclosurePath={affiliateDisclosurePath}
        affiliateLinks={affiliateLinks}
        arrivalSteps={arrivalSteps}
        bodyFontClass={instrumentSans.className}
        comparisonRows={comparisonRows}
        currencyConfig={currencyConfig}
        editorialPolicyPath={editorialPolicyPath}
        displayFontClass={fraunces.className}
        eSimCards={eSimCards(affiliateLinks)}
        faqItems={faqItems}
        galleryImages={galleryImages}
        guideImage={guideImage}
        guidesPath={guidesPath}
        heroMeta={heroMeta}
        homepagePath={homepagePath}
        methodologyPath={methodologyPath}
        officialTransportationUrl={officialTransportationUrl}
        relatedLinks={relatedLinks}
        routeCheckpoints={routeCheckpoints}
        routePath={routePath}
        scenarioCards={scenarioCards}
        sourceNote={sourceNote}
        transportOptions={transportOptions}
      />
    </main>
  );
}

import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  Bus,
  Clock3,
  ExternalLink,
  Landmark,
  LocateFixed,
  LucideIcon,
  MapPinned,
  PlaneLanding,
  ShieldCheck,
  Smartphone,
  TrainFront,
  Wallet,
} from "lucide-react";
import {
  GuideConvertedAmount,
  GuideCurrencyPanel,
  GuideCurrencyProvider,
  type GuideCurrencyConfig,
  type GuideMoney,
} from "@/components/guides/guide-currency-tools";
import { GuideShareActions } from "@/components/guides/guide-share-actions";
import { GuideTrustStrip } from "@/components/guides/guide-trust-strip";

export interface ScenarioCard {
  title: string;
  body: string;
}

export interface TransportOption {
  name: string;
  subtitle: string;
  price: string;
  money?: GuideMoney;
  duration: string;
  availability: string;
  bestFor: string;
  body: string;
  ctaLabel?: string;
  ctaHref?: string;
  ctaVariant?: "primary" | "secondary";
}

export interface ComparisonRow {
  name: string;
  price: string;
  money?: GuideMoney;
  duration: string;
  lateNight: string;
  luggage: string;
  bestFor: string;
  note: string;
}

export interface GalleryImage {
  src: string;
  alt: string;
  label: string;
}

export interface RouteCheckpoint {
  title: string;
  detail: string;
  emphasis: string;
}

export interface ArrivalStep {
  title: string;
  body: string;
}

export interface ESimCard {
  name: string;
  badge: string;
  body: string;
  note: string;
  href: string;
  accent: "warm" | "cool";
}

export interface GuideFaq {
  question: string;
  answer: string;
}

export interface RelatedLink {
  eyebrow: string;
  title: string;
  description: string;
  href: string;
  image: string;
}

export interface GuideHeroMeta {
  author: string;
  authorPath: string;
  authorRole: string;
  publishedLabel: string;
  updatedLabel: string;
  readTime: string;
  location: string;
  shareUrl: string;
}

interface Props {
  affiliateDisclosurePath: string;
  affiliateLinks: Record<string, string>;
  arrivalSteps: ReadonlyArray<ArrivalStep>;
  bodyFontClass: string;
  comparisonRows: ReadonlyArray<ComparisonRow>;
  currencyConfig: GuideCurrencyConfig;
  editorialPolicyPath: string;
  displayFontClass: string;
  eSimCards: ReadonlyArray<ESimCard>;
  faqItems: ReadonlyArray<GuideFaq>;
  galleryImages: ReadonlyArray<GalleryImage>;
  guideImage: string;
  guidesPath: string;
  heroMeta: GuideHeroMeta;
  homepagePath: string;
  methodologyPath: string;
  officialTransportationUrl: string;
  relatedLinks: ReadonlyArray<RelatedLink>;
  routeCheckpoints: ReadonlyArray<RouteCheckpoint>;
  routePath: string;
  scenarioCards: ReadonlyArray<ScenarioCard>;
  sourceNote: string;
  transportOptions: ReadonlyArray<TransportOption>;
}

function cx(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

type IconComponent = LucideIcon;

function getTransportIconElement(name: string, className?: string) {
  const lower = name.toLowerCase();

  if (lower.includes("otob")) {
    return <Bus className={className} strokeWidth={1.9} />;
  }

  if (lower.includes("tren")) {
    return <TrainFront className={className} strokeWidth={1.9} />;
  }

  if (lower.includes("taksi")) {
    return <LocateFixed className={className} strokeWidth={1.9} />;
  }

  return <PlaneLanding className={className} strokeWidth={1.9} />;
}

function EditorialNote({
  title,
  body,
  icon: Icon,
  tone,
  actionHref,
  actionLabel,
}: {
  title: string;
  body: string;
  icon: IconComponent;
  tone: "warm" | "cool" | "gold";
  actionHref?: string;
  actionLabel?: string;
}) {
  const toneMap = {
    warm: {
      wrap: "border-l-[#d86635] bg-[#fbfbf8]",
      icon: "bg-[#fff3ea] text-[#d86635]",
      action: "text-[#d86635]",
    },
    cool: {
      wrap: "border-l-[#248177] bg-[#f6fbfa]",
      icon: "bg-[#ebf7f4] text-[#248177]",
      action: "text-[#248177]",
    },
    gold: {
      wrap: "border-l-[#b98212] bg-[#fbfbf8]",
      icon: "bg-[#fff5db] text-[#b98212]",
      action: "text-[#b98212]",
    },
  } as const;

  const style = toneMap[tone];

  return (
    <div className={cx("rounded-[1.35rem] border border-slate-200 border-l-[3px] px-5 py-4 shadow-[0_18px_40px_-42px_rgba(15,23,42,0.12)]", style.wrap)}>
      <div className="flex items-start gap-3">
        <span className={cx("mt-0.5 flex h-10 w-10 items-center justify-center rounded-full", style.icon)}>
          <Icon className="h-4 w-4" strokeWidth={1.9} />
        </span>
        <div className="min-w-0">
          <h3 className="text-[1.08rem] font-semibold text-slate-950">{title}</h3>
          <p className="mt-2 text-[0.95rem] leading-7 text-slate-600">{body}</p>
          {actionHref && actionLabel ? (
            <a
              href={actionHref}
              target="_blank"
              rel="noopener noreferrer sponsored"
              className={cx("mt-4 inline-flex items-center gap-1 text-sm font-semibold", style.action)}
            >
              {actionLabel}
              <ArrowUpRight className="h-4 w-4" strokeWidth={1.9} />
            </a>
          ) : null}
        </div>
      </div>
    </div>
  );
}

function TransportCard({
  option,
  displayFontClass,
}: {
  option: TransportOption;
  displayFontClass: string;
}) {
  return (
    <article className="rounded-[1.9rem] border border-slate-200/90 bg-[#fdfefd] p-6 shadow-[0_18px_60px_-54px_rgba(15,23,42,0.16)] transition hover:border-slate-300 md:p-7">
      <div className="grid gap-7 xl:grid-cols-[minmax(0,1fr)_228px] xl:gap-9">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#f0f4f3] text-slate-700">
              {getTransportIconElement(option.name, "h-4 w-4")}
            </span>
            <span className="rounded-full bg-[#f3f2ec] px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#c56739]">
              {option.subtitle}
            </span>
          </div>
          <h3 className={cx(displayFontClass, "mt-5 text-[2rem] leading-[1.02] tracking-[-0.03em] text-slate-950 md:text-[2.15rem]")}>
            {option.name}
          </h3>
          <p className="mt-4 max-w-[42rem] text-[1rem] leading-8 text-slate-600">{option.body}</p>

          <div className="mt-7 grid gap-3 md:grid-cols-[0.9fr_0.9fr_minmax(0,1.2fr)]">
            <div className="rounded-[1.2rem] border border-slate-200 bg-[#fbfdfc] px-4 py-3.5">
              <div className="flex items-center gap-2 text-slate-400">
                <Clock3 className="h-4 w-4" strokeWidth={1.9} />
                <span className="text-[0.72rem] font-semibold uppercase tracking-[0.18em]">Süre</span>
              </div>
              <p className="mt-2 text-[1rem] font-semibold text-slate-950">{option.duration}</p>
            </div>
            <div className="rounded-[1.2rem] border border-slate-200 bg-[#fbfdfc] px-4 py-3.5">
              <div className="flex items-center gap-2 text-slate-400">
                <Clock3 className="h-4 w-4" strokeWidth={1.9} />
                <span className="text-[0.72rem] font-semibold uppercase tracking-[0.18em]">Saat</span>
              </div>
              <p className="mt-2 text-[1rem] font-semibold text-slate-950">{option.availability}</p>
            </div>
            <div className="rounded-[1.2rem] border border-slate-200 bg-[#fbfdfc] px-4 py-3.5">
              <div className="flex items-center gap-2 text-slate-400">
                <ShieldCheck className="h-4 w-4" strokeWidth={1.9} />
                <span className="text-[0.72rem] font-semibold uppercase tracking-[0.18em]">Kime uygun</span>
              </div>
              <p className="mt-2 text-[0.96rem] leading-7 text-slate-700">{option.bestFor}</p>
            </div>
          </div>
        </div>

        <div className="flex flex-col justify-between rounded-[1.55rem] border border-slate-200 bg-[linear-gradient(180deg,#fbfdfc_0%,#f4f8f7_100%)] p-5">
          <div>
            <p className="text-[0.72rem] font-semibold uppercase tracking-[0.2em] text-slate-400">Maliyet</p>
            <p className="mt-3 text-[1.8rem] font-semibold leading-tight tracking-[-0.04em] text-[#d86635] md:text-[1.95rem]">{option.price}</p>
            <GuideConvertedAmount money={option.money} align="right" className="mt-2" />
            <div className="mt-4 rounded-[1.15rem] border border-white/80 bg-white/80 px-4 py-3">
              <p className="text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-slate-400">Not</p>
              <p className="mt-2 text-[0.92rem] leading-6 text-slate-600">
                Bu seçenek özellikle <span className="font-semibold text-slate-700">{option.subtitle.toLowerCase()}</span> arayanlar için öne çıkıyor.
              </p>
            </div>
          </div>

          {option.ctaHref && option.ctaLabel ? (
            <a
              href={option.ctaHref}
              target="_blank"
              rel="noopener noreferrer sponsored"
              className={cx(
                "mt-5 inline-flex items-center justify-center gap-2 rounded-full px-4 py-3 text-sm font-semibold transition",
                option.ctaVariant === "secondary"
                  ? "border border-slate-200 bg-white text-slate-950 hover:border-slate-300"
                  : "border border-[#df6f3b] bg-[#df6f3b] text-white hover:border-[#cb6233] hover:bg-[#cb6233]",
              )}
            >
              {option.ctaLabel}
              <ExternalLink className="h-4 w-4" strokeWidth={1.9} />
            </a>
          ) : null}
        </div>
      </div>
    </article>
  );
}

function TocCard({
  tocItems,
}: {
  tocItems: Array<{ id: string; label: string; order: string }>;
}) {
  return (
    <nav
      className="rounded-[1.45rem] border border-slate-200/90 bg-[linear-gradient(180deg,rgba(255,255,255,0.96)_0%,rgba(247,250,249,0.96)_100%)] p-4 shadow-[0_16px_30px_-30px_rgba(15,23,42,0.1)]"
      aria-label="İçindekiler"
    >
      <p className="text-[0.72rem] font-semibold uppercase tracking-[0.24em] text-slate-500">İçindekiler</p>
      <ol className="mt-3 space-y-0.5">
        {tocItems.map((item) => (
          <li key={item.id}>
            <a
              href={`#${item.id}`}
              className="flex items-center gap-3 rounded-[0.9rem] px-2.5 py-2 text-[0.92rem] text-slate-600 transition hover:bg-[#f6f8f7] hover:text-slate-950"
            >
              <span className="text-[10px] uppercase tracking-[0.18em] text-[#d27c53]">{item.order}</span>
              <span>{item.label}</span>
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function TbilisiAirportGuideContent({
  affiliateDisclosurePath,
  affiliateLinks,
  arrivalSteps,
  bodyFontClass,
  comparisonRows,
  currencyConfig,
  editorialPolicyPath,
  displayFontClass,
  eSimCards,
  faqItems,
  galleryImages,
  guideImage,
  guidesPath,
  heroMeta,
  homepagePath,
  methodologyPath,
  officialTransportationUrl,
  relatedLinks,
  routeCheckpoints,
  routePath,
  scenarioCards,
  sourceNote,
  transportOptions,
}: Props) {
  const tocItems = [
    { id: "kisa-cevap", label: "Kısa cevap", order: "01" },
    { id: "ulasim-secenekleri", label: "Nasıl gidilir?", order: "02" },
    { id: "karsilastirma", label: "Fiyat ve süre", order: "03" },
    { id: "rota-ozeti", label: "Merkez aksı", order: "04" },
    { id: "gece-varisi", label: "Gece varışı", order: "05" },
    { id: "esim-internet", label: "eSIM ve internet", order: "06" },
    { id: "ilk-kez-gelenler", label: "İlk kez gelenler", order: "07" },
    { id: "sss", label: "Sık sorulan sorular", order: "08" },
  ];

  const mapEmbedSrc =
    "https://maps.google.com/maps?q=Tbilisi%20International%20Airport%20Freedom%20Square%20Tbilisi&z=11&output=embed";
  return (
    <GuideCurrencyProvider config={currencyConfig}>
      <div className={cx(bodyFontClass, "min-h-screen bg-[linear-gradient(180deg,#fcfefd_0%,#f6f8f7_58%,#eef2f1_100%)] text-slate-950")}>
        <section className="relative isolate overflow-hidden border-b border-slate-200 bg-slate-950 text-white">
        <Image
          src={guideImage}
          alt="Tiflis şehir merkezi ve havalimanı ulaşım rehberi için kapak görseli"
          fill
          priority
          sizes="100vw"
          className="object-cover brightness-[1.04] saturate-[1.06] contrast-[1.02]"
        />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(246,252,253,0.18)_0%,rgba(255,255,255,0.05)_34%,rgba(15,23,42,0.06)_62%,rgba(15,23,42,0.16)_100%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_18%,rgba(196,227,234,0.16),transparent_22%),radial-gradient(circle_at_82%_14%,rgba(219,240,235,0.12),transparent_20%)]" />
        <div className="absolute inset-x-0 bottom-0 h-[42%] bg-[linear-gradient(180deg,rgba(11,18,28,0)_0%,rgba(11,18,28,0.18)_38%,rgba(11,18,28,0.54)_100%)]" />
        <div className="absolute inset-x-0 bottom-0 h-[20%] bg-[linear-gradient(180deg,rgba(8,12,20,0)_0%,rgba(8,12,20,0.22)_18%,rgba(8,12,20,0.44)_54%,rgba(8,12,20,0.66)_100%)]" />

        <div className="relative mx-auto flex min-h-[72svh] w-full max-w-[1320px] flex-col px-6 pb-16 pt-6 sm:px-8 lg:px-10">
          <div className="flex items-center justify-between gap-4">
            <Link href={homepagePath} className="text-sm font-semibold tracking-[0.14em] text-white/92">
              Rotamio
            </Link>
            <div className="flex items-center gap-5 text-sm text-white/72">
              <Link href={guidesPath} className="transition hover:text-white">
                Rehberler
              </Link>
              <Link href={routePath} className="transition hover:text-white">
                Rota
              </Link>
            </div>
          </div>

          <div className="mt-auto max-w-[68rem] pt-28 lg:pb-4">
            <div className="inline-flex rounded-full border border-white/24 bg-black/14 px-4 py-2 text-[11px] font-bold uppercase tracking-[0.24em] text-white/96">
              Airport-to-center rehberi
            </div>

            <h1
              className={cx(
                displayFontClass,
                "mt-6 max-w-4xl text-5xl font-semibold leading-[0.98] tracking-[-0.045em] text-white [text-shadow:0_10px_30px_rgba(15,23,42,0.28)] md:text-[4.9rem]",
              )}
            >
              Tiflis Havalimanından merkeze nasıl gidilir?
            </h1>

            <p className="mt-6 max-w-[46rem] text-[1.03rem] font-medium leading-8 text-white/92 [text-shadow:0_3px_18px_rgba(15,23,42,0.24)] md:text-[1.08rem]">
              Tiflis’te doğru seçim tek bir cevaptan çıkmıyor. Gündüz ve hafif bagajda 337 otobüsü güçlü; gece inişi,
              ilk geliş veya ağır valizde ise transfer ile resmî taksi daha temiz akıyor.
            </p>

            <div className="mt-8 flex flex-col gap-4 border-t border-white/14 pt-5 text-[0.95rem] font-medium text-white/88 [text-shadow:0_2px_10px_rgba(15,23,42,0.18)] md:flex-row md:items-center md:justify-between">
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2.5">
                <Link href={heroMeta.authorPath} className="font-semibold text-white underline-offset-4 hover:underline">
                  {heroMeta.author}
                </Link>
                <span className="hidden text-white/30 md:inline">•</span>
                <span>{heroMeta.publishedLabel}</span>
                <span className="hidden text-white/30 md:inline">•</span>
                <span>Güncellendi: {heroMeta.updatedLabel}</span>
                <span className="hidden text-white/30 md:inline">•</span>
                <span>{heroMeta.readTime}</span>
                <span className="hidden text-white/30 md:inline">•</span>
                <span>{heroMeta.location}</span>
              </div>
              <GuideShareActions
                shareTitle="Tiflis Havalimanından merkeze nasıl gidilir?"
                shareUrl={heroMeta.shareUrl}
              />
            </div>
          </div>
        </div>
        </section>
        <div className="mx-auto w-full max-w-[1480px] px-6 py-12 sm:px-8 lg:px-10 lg:py-16">
          <nav aria-label="Breadcrumb" className="text-sm text-slate-500">
          <ol className="flex flex-wrap items-center gap-2">
            <li>
              <Link href={homepagePath} className="transition hover:text-slate-950">
                Ana sayfa
              </Link>
            </li>
            <li>›</li>
            <li>
              <Link href={guidesPath} className="transition hover:text-slate-950">
                Rehberler
              </Link>
            </li>
            <li>›</li>
            <li className="text-slate-950">Tiflis Havalimanından Merkeze</li>
          </ol>
          </nav>

          <GuideTrustStrip
            authorName={heroMeta.author}
            authorRole={heroMeta.authorRole}
            updatedLabel={heroMeta.updatedLabel}
            sourceNote={sourceNote}
            methodologyPath={methodologyPath}
            editorialPolicyPath={editorialPolicyPath}
            officialSourceUrl={officialTransportationUrl}
          />

          <div className="mt-10 grid gap-14 lg:grid-cols-[minmax(0,1.18fr)_220px] lg:gap-12 xl:grid-cols-[minmax(0,1.24fr)_224px]">
            <article className="min-w-0 space-y-24">
              <div className="space-y-3 lg:hidden">
                <TocCard tocItems={tocItems} />
                <GuideCurrencyPanel className="mb-2" />
              </div>

            <section id="kisa-cevap" className="scroll-mt-28">
              <p className="text-[0.78rem] font-semibold uppercase tracking-[0.24em] text-[#c56739]">Editoryal özet</p>
              <h2
                className={cx(
                  displayFontClass,
                  "mt-4 text-[2.7rem] leading-[1.08] tracking-[-0.032em] text-slate-950 md:text-[3rem]",
                )}
              >
                Kısa cevap: hangi durumda hangi seçenek mantıklı?
              </h2>
              <div className="mt-6 max-w-[44rem] space-y-6 text-[1.02rem] leading-8 text-slate-600 md:text-[1.05rem]">
                <p>
                  Tiflis Havalimanı’ndan merkeze giderken tek mesele fiyat değil; <strong>varış saati</strong>,{" "}
                  <strong>ilk geliş stresi</strong> ve <strong>bagaj yükü</strong> aynı anda devreye giriyor. Bu yüzden
                  337 otobüsü her zaman “en iyi” değil; sadece doğru senaryoda en mantıklı seçim.
                </p>
                <p>
                  Hedefin Freedom Square, Rustaveli veya Old Tbilisi ise 337 hâlâ güçlü bir bütçe çözümü. Ama gece
                  geç indiğinde, otel adresini ilk kez çözerken veya ağır valizle geliyorsan transfer ile resmî taksi
                  çok daha akıcı bir başlangıç sunuyor.
                </p>
              </div>

              <div className="mt-8 max-w-4xl">
                <EditorialNote
                  title="Veri notu"
                  body={`${sourceNote} Bu yüzden burada fiyat ve saat bilgilerini yorum değil, resmî veri merkezli okuyoruz.`}
                  icon={Landmark}
                  tone="warm"
                />
              </div>

              <div className="mt-12 grid gap-x-14 gap-y-10 border-t border-slate-200/80 pt-10 sm:grid-cols-2">
                {scenarioCards.map((card, index) => (
                  <article key={card.title} className="grid grid-cols-[auto_1fr] gap-4">
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#faf7f3] text-sm font-semibold text-[#c56739]">
                        {String(index + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <h3 className={cx(displayFontClass, "text-[1.72rem] leading-[1.02] tracking-[-0.02em] text-slate-950 md:text-[1.85rem]")}>
                        {card.title}
                      </h3>
                      <p className="mt-3 max-w-[30rem] text-[0.98rem] leading-8 text-slate-600">{card.body}</p>
                    </div>
                  </article>
                ))}
              </div>
            </section>

            <section aria-label="Tiflis şehir kareleri" className="grid gap-4 md:grid-cols-2">
              {galleryImages.slice(0, 2).map((image) => (
                <figure
                  key={image.label}
                  className="group overflow-hidden rounded-[1.65rem] border border-slate-200 bg-white"
                >
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <Image
                      src={image.src}
                      alt={image.alt}
                      fill
                      sizes="(min-width: 1280px) 440px, (min-width: 768px) 34vw, 100vw"
                      className="object-cover transition duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(15,23,42,0.02),rgba(15,23,42,0.26))]" />
                    <figcaption className="absolute inset-x-0 bottom-0 px-5 py-4 text-sm font-medium text-white">
                      {image.label}
                    </figcaption>
                  </div>
                </figure>
              ))}

              {galleryImages[2] ? (
                <figure className="group overflow-hidden rounded-[1.65rem] border border-slate-200 bg-white md:col-span-2">
                  <div className="relative aspect-[16/8] overflow-hidden">
                    <Image
                      src={galleryImages[2].src}
                      alt={galleryImages[2].alt}
                      fill
                      sizes="(min-width: 1280px) 940px, (min-width: 768px) 68vw, 100vw"
                      className="object-cover transition duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(15,23,42,0.04),rgba(15,23,42,0.28))]" />
                    <figcaption className="absolute inset-x-0 bottom-0 px-5 py-4 text-sm font-medium text-white">
                      {galleryImages[2].label}
                    </figcaption>
                  </div>
                </figure>
              ) : null}
            </section>

            <section id="ulasim-secenekleri" className="scroll-mt-28">
              <p className="text-[0.78rem] font-semibold uppercase tracking-[0.24em] text-[#c56739]">Nasıl gidilir?</p>
              <h2
                className={cx(
                  displayFontClass,
                  "mt-4 text-4xl leading-[1.04] tracking-[-0.035em] text-slate-950 md:text-[3.15rem]",
                )}
              >
                Tiflis Havalimanından merkeze ulaşım seçenekleri
              </h2>
              <div className="mt-6 max-w-[44rem] space-y-6 text-[1.02rem] leading-8 text-slate-600 md:text-[1.05rem]">
                <p>
                  Dört ana çizgi var: önceden ayarlanmış transfer, resmî taksi, 337 belediye otobüsü ve havalimanı
                  treni. Buradaki fark “hangi seçenek mevcut?” değil; <strong>hangi sürtünmeyi azaltıyor?</strong>
                </p>
                <p>
                  Aşağıdaki kartları fiyat tablosu gibi değil, kullanım senaryosu gibi düşün. Böylece sadece en ucuz
                  seçeneği değil, senin iniş tipine uyan seçeneği ayıklamak kolaylaşıyor.
                </p>
              </div>

              <div className="mt-8 space-y-4">
                {transportOptions.map((option) => (
                  <TransportCard key={option.name} option={option} displayFontClass={displayFontClass} />
                ))}
              </div>

              <div className="mt-6 grid gap-4 md:grid-cols-2">
                <EditorialNote
                  title="337 çizgisi hâlâ değerli"
                  body="Gündüz varışı, hafif bagaj ve merkeze yakın konaklama kombinasyonunda 337 fiyat/işlev dengesiyle hâlâ çok iyi. Ama gece ve ilk gelişte aynı şeyi söylemek zor."
                  icon={Bus}
                  tone="cool"
                />
                <EditorialNote
                  title="Resmî fiyat avantajı"
                  body="Airport.ge üzerinde şehir merkezi için 30-50 GEL aralığı verilmesi, taksiyi özellikle spontane karar anında güvenli bir alternatif yapıyor."
                  icon={Wallet}
                  tone="gold"
                />
              </div>
            </section>

            <section id="karsilastirma" className="scroll-mt-28">
              <p className="text-[0.78rem] font-semibold uppercase tracking-[0.24em] text-[#c56739]">Fiyat ve süre</p>
              <h2
                className={cx(
                  displayFontClass,
                  "mt-4 text-4xl leading-[1.04] tracking-[-0.035em] text-slate-950 md:text-[3.15rem]",
                )}
              >
                Karşılaştırma tablosu
              </h2>
              <div className="mt-8 grid gap-4 xl:grid-cols-2">
                {comparisonRows.map((row) => (
                  <article
                    key={row.name}
                    className="rounded-[1.55rem] border border-slate-200/90 bg-[linear-gradient(180deg,rgba(255,255,255,0.98)_0%,rgba(248,251,250,0.98)_100%)] px-5 py-5 shadow-[0_16px_34px_-34px_rgba(15,23,42,0.1)]"
                  >
                    <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
                      <div className="min-w-0">
                        <p className="text-[1.06rem] font-semibold text-slate-950">{row.name}</p>
                        <p className="mt-2 max-w-[34rem] text-[0.94rem] leading-7 text-slate-500">{row.note}</p>
                      </div>
                      <div className="rounded-[1.15rem] border border-slate-200 bg-white px-4 py-3 sm:min-w-[176px]">
                        <p className="text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-slate-400">Maliyet</p>
                        <p className="mt-2 text-[1.18rem] font-semibold leading-tight tracking-[-0.03em] text-[#d86635]">
                          {row.price}
                        </p>
                        <GuideConvertedAmount money={row.money} className="mt-1" />
                      </div>
                    </div>

                    <div className="mt-5 grid gap-3 sm:grid-cols-3">
                      <div className="rounded-[1rem] border border-slate-200 bg-[#fbfdfc] px-4 py-3">
                        <p className="text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-slate-400">Süre</p>
                        <p className="mt-1.5 text-[0.95rem] font-semibold text-slate-900">{row.duration}</p>
                      </div>
                      <div className="rounded-[1rem] border border-slate-200 bg-[#fbfdfc] px-4 py-3">
                        <p className="text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-slate-400">Gece</p>
                        <span
                          className={cx(
                            "mt-1.5 inline-flex rounded-full px-3 py-1 text-[0.78rem] font-semibold",
                            row.lateNight === "Evet"
                              ? "bg-[#eef7f5] text-[#248177]"
                              : "bg-[#f4f1ee] text-slate-600",
                          )}
                        >
                          {row.lateNight}
                        </span>
                      </div>
                      <div className="rounded-[1rem] border border-slate-200 bg-[#fbfdfc] px-4 py-3">
                        <p className="text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-slate-400">Bagaj</p>
                        <p className="mt-1.5 text-[0.95rem] font-semibold text-slate-900">{row.luggage}</p>
                      </div>
                    </div>

                    <div className="mt-4 rounded-[1rem] bg-[#f5f8f7] px-4 py-3">
                      <p className="text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-slate-400">Kim için</p>
                      <p className="mt-1.5 text-[0.94rem] leading-7 text-slate-700">{row.bestFor}</p>
                    </div>
                  </article>
                ))}
              </div>
            </section>

            <section id="rota-ozeti" className="scroll-mt-28">
              <p className="text-[0.78rem] font-semibold uppercase tracking-[0.24em] text-[#c56739]">Merkez aksı</p>
              <h2
                className={cx(
                  displayFontClass,
                  "mt-4 text-4xl leading-[1.04] tracking-[-0.035em] text-slate-950 md:text-[3.15rem]",
                )}
              >
                Havalimanı → merkez aksını nasıl okumalı?
              </h2>
              <p className="mt-6 max-w-[44rem] text-[1.02rem] leading-8 text-slate-600 md:text-[1.05rem]">
                Çoğu gezginin asıl sorusu “şehir merkezine nasıl giderim?” oluyor. Burada merkez dediğin yer
                genellikle Freedom Square, Rustaveli veya Old Tbilisi çevresi. 337 otobüsü ile Station Square aksı bu
                omurganın toplu taşıma tarafı; taksi ve transfer ise Kakheti Highway hattı üzerinden daha düz akıyor.
              </p>

              <div className="mt-10 grid gap-8 lg:grid-cols-[0.86fr_1.14fr] lg:items-start">
                <div>
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#eef7f5] text-[#248177]">
                      <MapPinned className="h-4 w-4" strokeWidth={1.9} />
                    </span>
                    <div>
                      <p className="text-[0.78rem] font-semibold uppercase tracking-[0.2em] text-slate-500">Rota katmanları</p>
                      <p className="text-sm text-slate-500">Merkez hissi nerede başlıyor?</p>
                    </div>
                  </div>

                  <div className="mt-5 space-y-4">
                    {routeCheckpoints.map((checkpoint, index) => (
                      <div key={checkpoint.title} className="border-l border-slate-200 pl-4">
                        <div className="flex items-center gap-3">
                          <span className="inline-flex h-7 min-w-7 items-center justify-center rounded-full bg-[#faf7f3] px-2 text-[0.72rem] font-semibold text-[#c56739]">
                            {String(index + 1).padStart(2, "0")}
                          </span>
                          <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#c56739]">
                            {checkpoint.emphasis}
                          </p>
                        </div>
                        <h3 className="mt-2 text-[1.04rem] font-semibold text-slate-950">{checkpoint.title}</h3>
                        <p className="mt-1.5 max-w-[31rem] text-[0.95rem] leading-7 text-slate-600">{checkpoint.detail}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="overflow-hidden rounded-[1.6rem] border border-slate-200/90 bg-[linear-gradient(180deg,rgba(255,255,255,0.98)_0%,rgba(248,251,250,0.98)_100%)] shadow-[0_16px_34px_-34px_rgba(15,23,42,0.1)]">
                  <div className="flex items-center justify-between gap-3 px-5 py-4">
                    <div className="flex items-center gap-3">
                      <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#fff3ea] text-[#d86635]">
                        <LocateFixed className="h-4 w-4" strokeWidth={1.9} />
                      </span>
                      <div>
                        <p className="text-sm font-semibold text-slate-950">Merkez aksı görünümü</p>
                        <p className="text-xs text-slate-500">Havalimanı, Freedom Square ve çevre hatları</p>
                      </div>
                    </div>
                    <a
                      href={officialTransportationUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-sm font-semibold text-[#d86635]"
                    >
                      Kaynağı aç
                      <ArrowUpRight className="h-4 w-4" strokeWidth={1.9} />
                    </a>
                  </div>
                  <div className="aspect-[16/9] w-full bg-slate-100 px-4 pb-4">
                    <div className="h-full overflow-hidden rounded-[1.25rem] border border-slate-200">
                      <iframe
                        src={mapEmbedSrc}
                        title="Tiflis Havalimanı ve merkez aksı haritası"
                        className="h-full w-full border-0"
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                      />
                    </div>
                  </div>
                  <p className="px-5 pb-5 text-sm leading-7 text-slate-600">
                    Bu haritayı ana içerik değil, karar destek katmanı gibi oku: merkeze gidiyorsan Freedom Square ve
                    Rustaveli çizgisi; aktarma tarafında ise Station Square omurgası daha belirleyici oluyor.
                  </p>
                </div>
              </div>
            </section>

            <section id="gece-varisi" className="scroll-mt-28">
              <p className="text-[0.78rem] font-semibold uppercase tracking-[0.24em] text-[#c56739]">Gece varışı</p>
              <h2
                className={cx(
                  displayFontClass,
                  "mt-4 text-4xl leading-[1.04] tracking-[-0.035em] text-slate-950 md:text-[3.15rem]",
                )}
              >
                Gece varışı için en mantıklı akış hangisi?
              </h2>
              <div className="mt-8 grid gap-5 lg:grid-cols-[1.02fr_0.98fr]">
                <EditorialNote
                  title="En az sürtünmeli karar"
                  body="Gece geç inişte ilk hedef merkeze temiz geçmek olsun. 337’nin resmî saatleri gece geç çizgiye uymadığı için burada transfer veya resmî taksi daha mantıklı omurga."
                  icon={ShieldCheck}
                  tone="cool"
                  actionHref={affiliateLinks["tbilisi-airport-transfer-welcome"]}
                  actionLabel="Transferi aç"
                />

                <div className="rounded-[1.8rem] border border-slate-200/90 bg-[#fdfefd] p-6 shadow-[0_18px_44px_-48px_rgba(15,23,42,0.12)]">
                  <p className="text-[0.78rem] font-semibold uppercase tracking-[0.2em] text-slate-500">Kısa gece checklist</p>
                  <div className="mt-4 space-y-3">
                      <div className="rounded-[1.2rem] border border-slate-200 bg-[#fbfdfc] px-4 py-3 text-sm leading-6 text-slate-700">
                      1. İnişten önce eSIM’i aktif et ve otel adresini tek formatta hazır tut.
                    </div>
                      <div className="rounded-[1.2rem] border border-slate-200 bg-[#fbfdfc] px-4 py-3 text-sm leading-6 text-slate-700">
                      2. Eğer ilk gelişinse, sabit fiyatlı transfer gecede hata payını azaltır.
                    </div>
                      <div className="rounded-[1.2rem] border border-slate-200 bg-[#fbfdfc] px-4 py-3 text-sm leading-6 text-slate-700">
                      3. Spontane gidiyorsan resmî taksi, 337’ye göre daha güvenli ikinci çizgi.
                    </div>
                  </div>
                </div>
              </div>
            </section>

            <section id="esim-internet" className="scroll-mt-28">
              <p className="text-[0.78rem] font-semibold uppercase tracking-[0.24em] text-[#c56739]">eSIM ve internet</p>
              <h2
                className={cx(
                  displayFontClass,
                  "mt-4 text-4xl leading-[1.04] tracking-[-0.035em] text-slate-950 md:text-[3.15rem]",
                )}
              >
                Varıştan önce interneti hazırlamak mantıklı mı?
              </h2>
              <div className="mt-6 max-w-[44rem] space-y-6 text-[1.02rem] leading-8 text-slate-600 md:text-[1.05rem]">
                <p>
                  Tiflis’e ilk kez gidiyorsan internet lüks değil, karar sürtünmesini azaltan bir katman. Harita
                  açmak, sürücüye yazmak ve yedek plan görmek için uçuş öncesi kurulan eSIM en rahat çizgi.
                </p>
              </div>

              <div className="mt-10 overflow-hidden rounded-[1.75rem] border border-slate-200/90 bg-[linear-gradient(180deg,rgba(255,255,255,0.94)_0%,rgba(248,251,250,0.96)_100%)] shadow-[0_18px_42px_-50px_rgba(15,23,42,0.12)]">
                <div className="flex flex-col gap-4 border-b border-slate-200/90 px-5 py-5 md:flex-row md:items-end md:justify-between md:px-6">
                  <div className="flex items-start gap-4">
                    <span className="mt-0.5 flex h-11 w-11 items-center justify-center rounded-full bg-[#e8f4f1] text-[#248177]">
                      <Smartphone className="h-4 w-4" strokeWidth={1.9} />
                    </span>
                    <div>
                      <p className="text-[0.72rem] font-semibold uppercase tracking-[0.2em] text-slate-500">Önerilen paketler</p>
                      <h3 className={cx(displayFontClass, "mt-2 text-[1.75rem] leading-tight tracking-[-0.03em] text-slate-950 md:text-[1.95rem]")}>
                        Gürcistan eSIM seçenekleri
                      </h3>
                      <p className="mt-2 max-w-[34rem] text-sm leading-7 text-slate-600">
                        Fiziksel SIM aramadan, inişten önce veri hattını kurup ilk dakikayı daha akıcı geçir.
                      </p>
                    </div>
                  </div>
                  <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white/80 px-3.5 py-2 text-[0.82rem] text-slate-600">
                    <Clock3 className="h-4 w-4 text-slate-400" strokeWidth={1.9} />
                    Uçuş öncesi kur, inişte aç
                  </div>
                </div>

                <div className="divide-y divide-slate-200/90">
                  {eSimCards.map((card) => (
                    <a
                      key={card.name}
                      href={card.href}
                      target="_blank"
                      rel="noopener noreferrer sponsored"
                      className="group grid gap-4 px-5 py-5 transition hover:bg-white/70 md:grid-cols-[minmax(0,1fr)_auto] md:items-center md:px-6"
                    >
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2.5">
                          <span
                            className={cx(
                              "inline-flex h-8 w-8 items-center justify-center rounded-full",
                              card.accent === "cool" ? "bg-[#e8f4f1] text-[#248177]" : "bg-[#fff2e8] text-[#d86635]",
                            )}
                          >
                            <Smartphone className="h-3.5 w-3.5" strokeWidth={1.9} />
                          </span>
                          <span
                            className={cx(
                              "rounded-full px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em]",
                              card.accent === "cool"
                                ? "bg-[#eef8f5] text-[#248177]"
                                : "bg-[#fff4ec] text-[#d86635]",
                            )}
                          >
                            {card.badge}
                          </span>
                          <h3 className="text-[1rem] font-semibold text-slate-950">{card.name}</h3>
                        </div>
                        <p className="mt-3 max-w-[40rem] text-[0.98rem] leading-7 text-slate-700">{card.body}</p>
                        <p className="mt-2 text-sm leading-6 text-slate-500">{card.note}</p>
                      </div>

                      <div className="flex items-center gap-3 text-sm">
                        <span className="text-slate-400">Hazır kurulum</span>
                        <span className="inline-flex items-center gap-1 font-semibold text-[#d86635] transition group-hover:translate-x-0.5">
                          Paketi aç
                          <ArrowUpRight className="h-4 w-4" strokeWidth={1.9} />
                        </span>
                      </div>
                    </a>
                  ))}
                </div>

                <div className="border-t border-slate-200/90 px-5 py-3 text-xs leading-6 text-slate-500 md:px-6">
                  Bu bölüm affiliate bağlantı içerir. Detaylı açıklama için{" "}
                  <Link href={affiliateDisclosurePath} className="font-semibold text-slate-950 underline underline-offset-4">
                    affiliate sayfasını
                  </Link>{" "}
                  açabilirsin.
                </div>
              </div>

              <div className="mt-6 grid gap-4 md:grid-cols-2">
                <div className="rounded-[1.35rem] border border-slate-200/90 bg-white/70 px-5 py-4 shadow-[0_14px_28px_-34px_rgba(15,23,42,0.08)]">
                  <p className="text-sm font-semibold text-slate-950">Neden işe yarıyor?</p>
                  <p className="mt-2 text-sm leading-7 text-slate-600">
                    İlk 15 dakikada harita, sürücü mesajı, otel check-in ve ödeme uygulamaları aynı anda açılabiliyor. eSIM tam burada değer yaratıyor.
                  </p>
                </div>
                <div className="rounded-[1.35rem] border border-slate-200/90 bg-white/70 px-5 py-4 shadow-[0_14px_28px_-34px_rgba(15,23,42,0.08)]">
                  <p className="text-sm font-semibold text-slate-950">Kurulum akışı</p>
                  <p className="mt-2 text-sm leading-7 text-slate-600">
                    Paketi uçuş öncesi satın al, QR kurulumunu tamamla ve ana veri hattını inişten sonra aç. Böylece ilk dakika sürtünmesi ciddi biçimde azalıyor.
                  </p>
                </div>
              </div>
            </section>

            <section id="ilk-kez-gelenler" className="scroll-mt-28">
              <p className="text-[0.78rem] font-semibold uppercase tracking-[0.24em] text-[#c56739]">İlk kez gelenler</p>
              <h2
                className={cx(
                  displayFontClass,
                  "mt-4 text-4xl leading-[1.04] tracking-[-0.035em] text-slate-950 md:text-[3.15rem]",
                )}
              >
                İlk kez gelenler için en temiz akış
              </h2>
              <div className="mt-6 max-w-[44rem] space-y-6 text-[1.02rem] leading-8 text-slate-600 md:text-[1.05rem]">
                <p>
                  Buradaki hata genelde “en ucuz seçeneği bulmak” değil, ilk 20 dakikada fazla karar vermeye çalışmak.
                  Aşağıdaki akış, ilk kez gelenler için sürtünmeyi azaltan temel kontrol listesi gibi düşünülmeli.
                </p>
              </div>

              <div className="mt-10 divide-y divide-slate-200 border-y border-slate-200/80">
                {arrivalSteps.map((step, index) => (
                  <div key={step.title} className="grid gap-4 py-6 md:grid-cols-[auto_1fr]">
                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#faf7f3] text-sm font-semibold text-[#c56739]">
                      {index + 1}
                    </span>
                    <div>
                      <h3 className="text-[1.06rem] font-semibold text-slate-950">{step.title}</h3>
                      <p className="mt-2 text-[0.98rem] leading-8 text-slate-600">{step.body}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section id="sss" className="scroll-mt-28">
              <p className="text-[0.78rem] font-semibold uppercase tracking-[0.24em] text-[#c56739]">Sık sorulan sorular</p>
              <h2
                className={cx(
                  displayFontClass,
                  "mt-4 text-4xl leading-[1.04] tracking-[-0.035em] text-slate-950 md:text-[3.15rem]",
                )}
              >
                Kalan karar düğümleri
              </h2>

              <div className="mt-8 space-y-3.5">
                {faqItems.map((faq) => (
                  <details
                    key={faq.question}
                    className="group rounded-[1.55rem] border border-slate-200/90 bg-[#fdfefd] px-5 py-4 shadow-[0_16px_34px_-40px_rgba(15,23,42,0.08)] open:bg-white"
                  >
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-[1rem] font-semibold text-slate-950">
                      <span>{faq.question}</span>
                      <span className="text-[#d86635] transition group-open:rotate-45">+</span>
                    </summary>
                    <p className="mt-4 max-w-4xl text-sm leading-7 text-slate-600">{faq.answer}</p>
                  </details>
                ))}
              </div>
            </section>

            <section className="border-t border-slate-200/80 pt-10">
              <p className="text-[0.78rem] font-semibold uppercase tracking-[0.24em] text-[#c56739]">Şeffaflık</p>
              <p className="mt-3 max-w-[42rem] text-sm leading-7 text-slate-600">
                Bu rehberdeki bazı bağlantılar affiliate olabilir. Bu, senin için ek maliyet üretmez; sadece Rotamio’nun
                bu tür utility-first rehberleri üretmesine destek olur. Karar mantığımızı daha detaylı görmek istersen{" "}
                <Link href={methodologyPath} className="font-semibold text-slate-950 underline underline-offset-4">
                  metodoloji sayfasını
                </Link>{" "}
                ,{" "}
                <Link href={editorialPolicyPath} className="font-semibold text-slate-950 underline underline-offset-4">
                  editoryal politikayı
                </Link>{" "}
                ve{" "}
                <Link href={affiliateDisclosurePath} className="font-semibold text-slate-950 underline underline-offset-4">
                  affiliate açıklamasını
                </Link>{" "}
                açabilirsin.
              </p>
            </section>

            <section>
              <p className="text-[0.78rem] font-semibold uppercase tracking-[0.24em] text-[#c56739]">Devam et</p>
              <h2
                className={cx(
                  displayFontClass,
                  "mt-4 text-4xl leading-[1.04] tracking-[-0.035em] text-slate-950 md:text-[3.15rem]",
                )}
              >
                Bunları da oku
              </h2>
              <div className="mt-8 grid gap-5 md:grid-cols-3">
                {relatedLinks.map((link) => (
                  <Link
                    key={link.title}
                    href={link.href}
                    className="group overflow-hidden rounded-[1.65rem] border border-slate-200/90 bg-[#fdfefd] transition hover:-translate-y-0.5 hover:shadow-[0_20px_52px_-42px_rgba(15,23,42,0.14)]"
                  >
                    <div className="relative aspect-[4/3] overflow-hidden">
                      <Image
                        src={link.image}
                        alt={link.title}
                        fill
                        sizes="(min-width: 1280px) 300px, (min-width: 768px) 28vw, 100vw"
                        className="object-cover transition duration-700 group-hover:scale-105"
                      />
                      <div className="absolute left-4 top-4 rounded-full bg-[#df6f3b] px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-white">
                        {link.eyebrow}
                      </div>
                    </div>
                    <div className="p-5">
                      <h3 className={cx(displayFontClass, "text-[1.85rem] leading-tight tracking-[-0.025em] text-slate-950")}>
                        {link.title}
                      </h3>
                      <p className="mt-3 text-sm leading-7 text-slate-600">{link.description}</p>
                      <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-[#d86635]">
                        Oku
                        <ArrowUpRight className="h-4 w-4" strokeWidth={1.9} />
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            </section>
            </article>

            <aside className="hidden lg:block">
              <div className="sticky top-8 ml-auto w-full max-w-[224px] space-y-3">
                <TocCard tocItems={tocItems} />
                <GuideCurrencyPanel />
              </div>
            </aside>
          </div>
        </div>
      </div>
    </GuideCurrencyProvider>
  );
}

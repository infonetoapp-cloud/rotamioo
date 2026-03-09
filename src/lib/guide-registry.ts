import type { SiteAuthor } from "@/lib/authors";
import { sinanCanAuthor } from "@/lib/authors";

export interface GuidePublishingMeta {
  slug: string;
  path: string;
  eyebrow: string;
  title: string;
  description: string;
  socialTitle: string;
  socialDescription: string;
  cardDescription: string;
  author: SiteAuthor;
  publishedAt: string;
  updatedAt: string;
  publishedLabel: string;
  updatedLabel: string;
  readTime: string;
  location: string;
  keywords: readonly string[];
}

export const tbilisiAirportGuideMeta: GuidePublishingMeta = {
  slug: "tbilisi-airport-to-center",
  path: "/guides/tiflis/havalimanindan-merkeze-nasil-gidilir",
  eyebrow: "Airport-to-center",
  title: "Tiflis Havalimanından Merkeze Nasıl Gidilir? 2026 Karar Rehberi",
  description:
    "337 otobüsü, resmî taksi, transfer ve tren seçeneklerini gece varışı, bagaj ve süreye göre karşılaştıran güncel Tiflis karar rehberi.",
  socialTitle: "Tiflis Havalimanından Merkeze Nasıl Gidilir? 2026 Güncel Rehber",
  socialDescription:
    "337 otobüsü, resmî taksi, transfer ve tren seçeneklerini gece varışı, bagaj ve hız açısından karşılaştıran Tiflis karar rehberi.",
  cardDescription:
    "Gece varışı, bagaj, konfor ve bütçe açısından en mantıklı ulaşım seçimini yapan ilk utility rehberimiz.",
  author: sinanCanAuthor,
  publishedAt: "2026-03-08T10:00:00.000Z",
  updatedAt: "2026-03-08T10:00:00.000Z",
  publishedLabel: "8 Mart 2026",
  updatedLabel: "8 Mart 2026",
  readTime: "8 dk okuma",
  location: "Tiflis, Gürcistan",
  keywords: [
    "tiflis havalimanından merkeze nasıl gidilir",
    "tiflis havalimanı 337 otobüs",
    "tiflis havalimanı taksi",
    "tiflis airport to city center",
    "tiflis airport transfer",
  ],
};

export const guideDirectory: readonly GuidePublishingMeta[] = [tbilisiAirportGuideMeta];

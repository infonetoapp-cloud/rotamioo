import type { Metadata } from "next";
import { notFound } from "next/navigation";
import DataSourcePage from "@/app/veri-kaynagi/page";
import { getLocalizedAlternates, isActiveLocale } from "@/lib/i18n";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;

  if (!isActiveLocale(lang)) {
    notFound();
  }

  return {
    title: "Veri Kaynağı",
    description:
      "Rotamio’da kullanılan fiyat sinyallerinin kaynağını, cache mantığını ve güncelleme yapısını açıklar.",
    alternates: getLocalizedAlternates("/veri-kaynagi"),
  };
}

export default async function LocalizedDataSourcePage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;

  if (!isActiveLocale(lang)) {
    notFound();
  }

  return <DataSourcePage />;
}

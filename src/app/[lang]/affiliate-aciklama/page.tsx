import type { Metadata } from "next";
import { notFound } from "next/navigation";
import AffiliateDisclosurePage from "@/app/affiliate-aciklama/page";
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
    title: "Affiliate Açıklama",
    description:
      "Rotamio’nun affiliate gelir modelini ve kullanıcıya nasıl şeffaf kaldığını açıklar.",
    alternates: getLocalizedAlternates("/affiliate-aciklama"),
  };
}

export default async function LocalizedAffiliateDisclosurePage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;

  if (!isActiveLocale(lang)) {
    notFound();
  }

  return <AffiliateDisclosurePage />;
}

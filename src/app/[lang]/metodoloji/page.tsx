import type { Metadata } from "next";
import { notFound } from "next/navigation";
import MethodologyPage from "@/app/metodoloji/page";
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
    title: "Metodoloji",
    description:
      "Rotamio rota sayfalarının hangi veri, yayın eşiği ve kalite sinyaliyle açıldığını açıklar.",
    alternates: getLocalizedAlternates("/metodoloji"),
  };
}

export default async function LocalizedMethodologyPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;

  if (!isActiveLocale(lang)) {
    notFound();
  }

  return <MethodologyPage />;
}

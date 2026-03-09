import type { Metadata } from "next";
import { notFound } from "next/navigation";
import EditorialPolicyPage from "@/app/editorial-politika/page";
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
    title: "Editoryal Politika",
    description:
      "Rotamio rehberlerinin kim tarafından, hangi veri mantığıyla ve hangi şeffaflık ilkeleriyle yazıldığını açıklar.",
    alternates: getLocalizedAlternates("/editorial-politika"),
  };
}

export default async function LocalizedEditorialPolicyPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;

  if (!isActiveLocale(lang)) {
    notFound();
  }

  return <EditorialPolicyPage />;
}

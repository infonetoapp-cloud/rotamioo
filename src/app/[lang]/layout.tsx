import type { ReactNode } from "react";
import { notFound } from "next/navigation";
import { activeLocales, isActiveLocale } from "@/lib/i18n";

export const dynamicParams = false;

export function generateStaticParams() {
  return activeLocales.map((lang) => ({ lang }));
}

export default async function LocalizedLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;

  if (!isActiveLocale(lang)) {
    notFound();
  }

  return children;
}

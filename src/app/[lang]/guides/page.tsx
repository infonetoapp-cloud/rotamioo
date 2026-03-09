import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  getLocalizedAlternates,
  getLocalizedPath,
  isActiveLocale,
  localeMeta,
} from "@/lib/i18n";
import { guideDirectory } from "@/lib/guide-registry";
import { absoluteUrl } from "@/lib/site";

const guidesPath = "/guides";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;

  if (!isActiveLocale(lang)) {
    return {};
  }

  return {
    title: "Rotamio Rehberleri",
    description:
      "Havalimanından merkeze ulaşım, 1 günlük planlar ve karar yardımı veren Rotamio seyahat rehberleri.",
    alternates: getLocalizedAlternates(guidesPath),
    openGraph: {
      title: "Rotamio Rehberleri",
      description:
        "Havalimanından merkeze ulaşım, 1 günlük planlar ve karar yardımı veren Rotamio seyahat rehberleri.",
      url: absoluteUrl(getLocalizedPath(lang, guidesPath)),
      locale: localeMeta[lang].ogLocale,
    },
  };
}

export default async function GuidesIndexPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;

  if (!isActiveLocale(lang)) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-[var(--surface)] px-6 py-16 text-slate-950 md:px-10">
      <div className="mx-auto max-w-5xl">
        <p className="text-xs uppercase tracking-[0.36em] text-slate-500">
          Rehberler
        </p>
        <h1 className="mt-5 font-serif text-5xl leading-none tracking-tight md:text-7xl">
          Karar verdiren seyahat rehberleri
        </h1>
        <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-600">
          Gezi blogu gibi uzayan içerikler değil; gerçekten karar vermeyi
          hızlandıran utility-first rehberler.
        </p>

        <section className="mt-12 grid gap-5">
          {guideDirectory.map((guide) => (
            <article
              key={guide.slug}
              className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-[0_28px_100px_-56px_rgba(15,23,42,0.38)] transition hover:-translate-y-0.5"
            >
              <p className="text-xs uppercase tracking-[0.32em] text-slate-500">
                {guide.eyebrow}
              </p>
              <h2 className="mt-4 font-serif text-4xl leading-tight">
                <Link href={getLocalizedPath(lang, guide.path)} className="transition hover:text-slate-700">
                  {guide.title}
                </Link>
              </h2>
              <p className="mt-4 max-w-3xl text-base leading-8 text-slate-600">
                {guide.cardDescription}
              </p>
              <div className="mt-5 flex flex-wrap gap-x-4 gap-y-2 text-sm text-slate-500">
                <span>
                  Yazan:{" "}
                  <span className="font-medium text-slate-700">
                    <Link href={getLocalizedPath(lang, `/yazar/${guide.author.slug}`)} className="underline-offset-4 hover:underline">
                      {guide.author.name}
                    </Link>
                  </span>
                </span>
                <span>Güncellendi: {guide.updatedLabel}</span>
                <span>{guide.readTime}</span>
              </div>
            </article>
          ))}
        </section>
      </div>
    </main>
  );
}

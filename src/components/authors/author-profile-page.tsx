import Link from "next/link";
import { ArrowUpRight, CheckCircle2, Route, ShieldCheck } from "lucide-react";
import type { SiteAuthor } from "@/lib/authors";
import type { GuidePublishingMeta } from "@/lib/guide-registry";

interface AuthorProfilePageProps {
  author: SiteAuthor;
  guides: readonly GuidePublishingMeta[];
  guidesPath: string;
  methodologyPath: string;
  editorialPolicyPath: string;
  affiliateDisclosurePath: string;
  localeAuthorPath: (slug: string) => string;
  localeGuidePath: (path: string) => string;
}

export function AuthorProfilePage({
  author,
  guides,
  guidesPath,
  methodologyPath,
  editorialPolicyPath,
  affiliateDisclosurePath,
  localeAuthorPath,
  localeGuidePath,
}: AuthorProfilePageProps) {
  return (
    <main className="min-h-screen bg-[linear-gradient(180deg,#fcfefd_0%,#f4f8f7_58%,#eef3f2_100%)] px-6 py-12 text-slate-950 sm:px-8 lg:px-10">
      <div className="mx-auto max-w-6xl">
        <nav aria-label="Breadcrumb" className="text-sm text-slate-500">
          <ol className="flex flex-wrap items-center gap-2">
            <li>
              <Link href={guidesPath} className="transition hover:text-slate-950">
                Rehberler
              </Link>
            </li>
            <li>›</li>
            <li className="text-slate-950">{author.name}</li>
          </ol>
        </nav>

        <section className="mt-8 grid gap-8 lg:grid-cols-[minmax(0,1.2fr)_340px]">
          <div className="rounded-[2rem] border border-slate-200 bg-white px-7 py-8 shadow-[0_28px_90px_-60px_rgba(15,23,42,0.2)] sm:px-9 sm:py-10">
            <p className="text-[0.78rem] font-semibold uppercase tracking-[0.26em] text-[#c56739]">
              Yazar profili
            </p>
            <h1 className="mt-4 font-serif text-5xl leading-[0.96] tracking-[-0.04em] text-slate-950 sm:text-6xl">
              {author.name}
            </h1>
            <p className="mt-4 text-lg font-medium text-slate-700">{author.role}</p>
            <p className="mt-6 max-w-3xl text-[1.03rem] leading-8 text-slate-600">
              {author.longBio}
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="rounded-[1.35rem] border border-slate-200 bg-[#fbfdfc] p-5">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#eef7f5] text-[#248177]">
                    <Route className="h-4 w-4" strokeWidth={1.9} />
                  </span>
                  <h2 className="text-base font-semibold text-slate-950">Odak alanları</h2>
                </div>
                <ul className="mt-4 space-y-2 text-sm leading-6 text-slate-600">
                  {author.focusAreas.map((area) => (
                    <li key={area} className="flex gap-2">
                      <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-[#248177]" strokeWidth={1.9} />
                      <span>{area}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-[1.35rem] border border-slate-200 bg-[#fbfdfc] p-5">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#fff0e5] text-[#d86635]">
                    <ShieldCheck className="h-4 w-4" strokeWidth={1.9} />
                  </span>
                  <h2 className="text-base font-semibold text-slate-950">Yazım ilkeleri</h2>
                </div>
                <ul className="mt-4 space-y-2 text-sm leading-6 text-slate-600">
                  {author.editorialPrinciples.map((principle) => (
                    <li key={principle} className="flex gap-2">
                      <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-[#d86635]" strokeWidth={1.9} />
                      <span>{principle}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <aside className="space-y-4">
            <section className="rounded-[1.7rem] border border-slate-200 bg-white p-6 shadow-[0_20px_60px_-54px_rgba(15,23,42,0.18)]">
              <p className="text-[0.75rem] font-semibold uppercase tracking-[0.22em] text-slate-400">
                Hızlı erişim
              </p>
              <div className="mt-4 space-y-2">
                <Link
                  href={methodologyPath}
                  className="flex items-center justify-between rounded-[1rem] border border-slate-200 bg-[#fbfdfc] px-4 py-3 text-sm font-semibold text-slate-950 transition hover:border-slate-300"
                >
                  Metodoloji
                  <ArrowUpRight className="h-4 w-4" strokeWidth={1.9} />
                </Link>
                <Link
                  href={editorialPolicyPath}
                  className="flex items-center justify-between rounded-[1rem] border border-slate-200 bg-[#fbfdfc] px-4 py-3 text-sm font-semibold text-slate-950 transition hover:border-slate-300"
                >
                  Editoryal politika
                  <ArrowUpRight className="h-4 w-4" strokeWidth={1.9} />
                </Link>
                <Link
                  href={affiliateDisclosurePath}
                  className="flex items-center justify-between rounded-[1rem] border border-slate-200 bg-[#fbfdfc] px-4 py-3 text-sm font-semibold text-slate-950 transition hover:border-slate-300"
                >
                  Affiliate açıklaması
                  <ArrowUpRight className="h-4 w-4" strokeWidth={1.9} />
                </Link>
              </div>
            </section>

            <section className="rounded-[1.7rem] border border-slate-200 bg-white p-6 shadow-[0_20px_60px_-54px_rgba(15,23,42,0.18)]">
              <p className="text-[0.75rem] font-semibold uppercase tracking-[0.22em] text-slate-400">
                Kısa bio
              </p>
              <p className="mt-3 text-sm leading-7 text-slate-600">{author.shortBio}</p>
              <p className="mt-4 text-sm leading-7 text-slate-600">
                Bu profil sayfası şimdilik temel trust yüzeyi olarak kuruldu. İleride sosyal profiller ve daha detaylı
                biyografi de eklenebilir.
              </p>
            </section>
          </aside>
        </section>

        <section className="mt-10 rounded-[2rem] border border-slate-200 bg-white px-7 py-8 shadow-[0_28px_90px_-60px_rgba(15,23,42,0.2)] sm:px-9 sm:py-10">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-[0.78rem] font-semibold uppercase tracking-[0.26em] text-[#c56739]">
                Yazdığı rehberler
              </p>
              <h2 className="mt-3 font-serif text-4xl leading-[0.98] tracking-[-0.03em] text-slate-950">
                {author.name} imzalı içerikler
              </h2>
            </div>
            <Link href={guidesPath} className="inline-flex items-center gap-1 text-sm font-semibold text-[#d86635]">
              Tüm rehberler
              <ArrowUpRight className="h-4 w-4" strokeWidth={1.9} />
            </Link>
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {guides.map((guide) => (
              <article
                key={guide.slug}
                className="rounded-[1.5rem] border border-slate-200 bg-[#fbfdfc] p-5 transition hover:border-slate-300"
              >
                <p className="text-[0.72rem] font-semibold uppercase tracking-[0.2em] text-slate-400">
                  {guide.eyebrow}
                </p>
                <h3 className="mt-3 font-serif text-[2rem] leading-[1.02] tracking-[-0.03em] text-slate-950">
                  <Link href={localeGuidePath(guide.path)} className="transition hover:text-slate-700">
                    {guide.title}
                  </Link>
                </h3>
                <p className="mt-3 text-sm leading-7 text-slate-600">{guide.cardDescription}</p>
                <div className="mt-4 flex flex-wrap gap-x-4 gap-y-2 text-sm text-slate-500">
                  <span>{guide.updatedLabel}</span>
                  <span>{guide.readTime}</span>
                </div>
              </article>
            ))}
          </div>
        </section>

        {author.profileLinks.length ? (
          <section className="mt-10 rounded-[2rem] border border-slate-200 bg-white px-7 py-8 shadow-[0_28px_90px_-60px_rgba(15,23,42,0.2)] sm:px-9 sm:py-10">
            <p className="text-[0.78rem] font-semibold uppercase tracking-[0.26em] text-[#c56739]">
              Profiller
            </p>
            <h2 className="mt-3 font-serif text-4xl leading-[0.98] tracking-[-0.03em] text-slate-950">
              Doğrulanabilir bağlantılar
            </h2>
            <div className="mt-6 flex flex-wrap gap-3">
              {author.profileLinks.map((profile) => (
                <a
                  key={profile.url}
                  href={profile.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-[#fbfdfc] px-4 py-2 text-sm font-semibold text-slate-950 transition hover:border-slate-300"
                >
                  {profile.label}
                  <ArrowUpRight className="h-4 w-4" strokeWidth={1.9} />
                </a>
              ))}
            </div>
          </section>
        ) : null}

        <section className="mt-10 text-sm leading-7 text-slate-500">
          <p>
            Bu profil, site içi byline ve schema author sinyalini desteklemek için açık tutulur. Daha fazla profil detayı
            eklendikçe aynı URL korunur:{" "}
            <Link href={localeAuthorPath(author.slug)} className="font-semibold text-slate-700 underline underline-offset-4">
              {localeAuthorPath(author.slug)}
            </Link>
          </p>
        </section>
      </div>
    </main>
  );
}

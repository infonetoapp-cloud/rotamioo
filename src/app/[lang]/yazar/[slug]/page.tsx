import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AuthorProfilePage } from "@/components/authors/author-profile-page";
import { getAuthorBySlug } from "@/lib/authors";
import { guideDirectory } from "@/lib/guide-registry";
import { getLocalizedAlternates, getLocalizedPath, isActiveLocale, type ActiveLocale } from "@/lib/i18n";
import { absoluteUrl, siteConfig } from "@/lib/site";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string; slug: string }>;
}): Promise<Metadata> {
  const { lang, slug } = await params;

  if (!isActiveLocale(lang)) {
    return {};
  }

  const author = getAuthorBySlug(slug);

  if (!author) {
    return {};
  }

  const authorPath = `/yazar/${author.slug}`;
  const localizedPath = getLocalizedPath(lang as ActiveLocale, authorPath);

  return {
    title: `${author.name} | Yazar Profili`,
    description: author.shortBio,
    alternates: getLocalizedAlternates(authorPath),
    openGraph: {
      title: `${author.name} | Rotamio`,
      description: author.shortBio,
      url: absoluteUrl(localizedPath),
      type: "profile",
    },
  };
}

export default async function AuthorPage({
  params,
}: {
  params: Promise<{ lang: string; slug: string }>;
}) {
  const { lang, slug } = await params;

  if (!isActiveLocale(lang)) {
    notFound();
  }

  const author = getAuthorBySlug(slug);

  if (!author) {
    notFound();
  }

  const locale = lang as ActiveLocale;
  const authoredGuides = guideDirectory.filter((guide) => guide.author.slug === author.slug);
  const authorPath = getLocalizedPath(locale, `/yazar/${author.slug}`);
  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: author.name,
    url: absoluteUrl(authorPath),
    ...(author.profileLinks.length
      ? { sameAs: author.profileLinks.map((profile) => profile.url) }
      : {}),
    jobTitle: author.role,
    description: author.longBio,
    worksFor: {
      "@type": "Organization",
      name: siteConfig.name,
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        suppressHydrationWarning
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
      />
      <AuthorProfilePage
        author={author}
        guides={authoredGuides}
        guidesPath={getLocalizedPath(locale, "/guides")}
        methodologyPath={getLocalizedPath(locale, "/metodoloji")}
        editorialPolicyPath={getLocalizedPath(locale, "/editorial-politika")}
        affiliateDisclosurePath={getLocalizedPath(locale, "/affiliate-aciklama")}
        localeAuthorPath={(authorSlug) => getLocalizedPath(locale, `/yazar/${authorSlug}`)}
        localeGuidePath={(path) => getLocalizedPath(locale, path)}
      />
    </>
  );
}

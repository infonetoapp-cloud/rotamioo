import type { Metadata } from "next";
import type { ActiveLocale } from "@/lib/i18n";
import { getLocalizedAlternates, getLocalizedPath, localeMeta } from "@/lib/i18n";
import { absoluteUrl, siteConfig } from "@/lib/site";
import type { GuidePublishingMeta } from "@/lib/guide-registry";

export function createGuideMetadata(
  locale: ActiveLocale,
  guide: GuidePublishingMeta,
  imageUrl: string,
): Metadata {
  const localizedPath = getLocalizedPath(locale, guide.path);

  return {
    title: guide.title,
    description: guide.description,
    alternates: getLocalizedAlternates(guide.path),
    openGraph: {
      title: guide.socialTitle,
      description: guide.socialDescription,
      url: absoluteUrl(localizedPath),
      locale: localeMeta[locale].ogLocale,
      type: "article",
      images: [
        {
          url: imageUrl,
          alt: "Rehber için seçilen kapak görseli",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: guide.socialTitle,
      description: guide.socialDescription,
      images: [imageUrl],
    },
  };
}

export function createGuideArticleJsonLd(
  locale: ActiveLocale,
  guide: GuidePublishingMeta,
  imageUrl: string,
) {
  const localizedPath = getLocalizedPath(locale, guide.path);
  const authorPath = getLocalizedPath(locale, `/yazar/${guide.author.slug}`);

  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: guide.title,
    description: guide.description,
    datePublished: guide.publishedAt,
    dateModified: guide.updatedAt,
    inLanguage: localeMeta[locale].languageTag,
    author: {
      "@type": "Person",
      name: guide.author.name,
      url: absoluteUrl(authorPath),
      ...(guide.author.profileLinks.length
        ? { sameAs: guide.author.profileLinks.map((profile) => profile.url) }
        : {}),
      jobTitle: guide.author.role,
      description: guide.author.shortBio,
      worksFor: {
        "@type": "Organization",
        name: siteConfig.name,
      },
    },
    publisher: {
      "@type": "Organization",
      name: siteConfig.name,
      logo: {
        "@type": "ImageObject",
        url: absoluteUrl("/brand/rotamio-logo-primary.png"),
      },
    },
    mainEntityOfPage: absoluteUrl(localizedPath),
    image: [imageUrl],
    articleSection: "Airport transfer guide",
    keywords: [...guide.keywords],
  };
}

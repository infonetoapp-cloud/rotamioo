export const plannedLocales = ["tr", "en"] as const;
export const activeLocales = ["tr"] as const;

export type Locale = (typeof plannedLocales)[number];
export type ActiveLocale = (typeof activeLocales)[number];

export const defaultLocale: ActiveLocale = "tr";

export const localeMeta = {
  tr: {
    htmlLang: "tr",
    ogLocale: "tr_TR",
    languageTag: "tr-TR",
  },
  en: {
    htmlLang: "en",
    ogLocale: "en_US",
    languageTag: "en-US",
  },
} as const;

export function isLocale(value: string): value is Locale {
  return (plannedLocales as readonly string[]).includes(value);
}

export function isActiveLocale(value: string): value is ActiveLocale {
  return (activeLocales as readonly string[]).includes(value);
}

export function getLocalizedPath(locale: Locale, path = "/") {
  const normalizedPath =
    path === "/"
      ? ""
      : path.startsWith("/")
        ? path.replace(/\/$/, "")
        : `/${path.replace(/\/$/, "")}`;

  return `/${locale}${normalizedPath}` || `/${locale}`;
}

export function getLocalizedAlternates(path = "/") {
  const languages = Object.fromEntries(
    activeLocales.map((locale) => [locale, getLocalizedPath(locale, path)]),
  );

  return {
    canonical: getLocalizedPath(defaultLocale, path),
    languages: {
      ...languages,
      "x-default": getLocalizedPath(defaultLocale, path),
    },
  };
}

export function getDocumentLanguage(locale?: string) {
  if (locale && isLocale(locale)) {
    return localeMeta[locale].htmlLang;
  }

  return localeMeta[defaultLocale].htmlLang;
}

import type { Metadata } from "next";
import type { Locale } from "@/lib/i18n/config";
import { absUrl, languageAlternates, OG_LOCALE, SITE_NAME } from "./site";

interface PageSeo {
  locale: Locale;
  /** path without the locale prefix, e.g. "tools/invoice" or "" for home */
  path?: string;
  title: string;
  description: string;
}

/** Build a complete, consistent Metadata object (canonical, hreflang, OG, Twitter). */
/** Tools whose data could not be verified from official sources: kept reachable, hidden from search. */
export const NOINDEX_TOOLS = new Set<string>(["marketplace-commissions"]);

export function pageMetadata({ locale, path = "", title, description }: PageSeo): Metadata {
  const url = absUrl(locale, path);
  return {
    title,
    description,
    ...(path.startsWith("tools/") && NOINDEX_TOOLS.has(path.slice(6)) ? { robots: { index: false, follow: true } } : {}),
    alternates: {
      canonical: url,
      languages: languageAlternates(path),
    },
    openGraph: {
      type: "website",
      siteName: SITE_NAME,
      title,
      description,
      url,
      locale: OG_LOCALE[locale],
      alternateLocale: Object.entries(OG_LOCALE)
        .filter(([l]) => l !== locale)
        .map(([, code]) => code),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}

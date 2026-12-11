import type { Metadata } from "next";
import { localeInfo, localePath, locales, type Locale } from "@/lib/i18n/config";

/** Public site origin, used for canonical and Open Graph URLs. Set NEXT_PUBLIC_SITE_URL in production. */
export const siteUrl = new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000");

/**
 * Per-page metadata with canonical URL, language alternates and Open Graph.
 * `path` is the locale-free path, e.g. "/doctors".
 */
export function pageMetadata({
  locale,
  path,
  title,
  description,
  siteName,
  absoluteTitle = false,
}: {
  locale: Locale;
  path: string;
  title: string;
  description: string;
  siteName: string;
  absoluteTitle?: boolean;
}): Metadata {
  const languages = Object.fromEntries(locales.map((l) => [l, localePath(l, path)]));
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: {
      canonical: localePath(locale, path),
      languages: { ...languages, "x-default": localePath("en", path) },
    },
    openGraph: {
      type: "website",
      siteName,
      title,
      description,
      url: localePath(locale, path),
      locale: localeInfo[locale].ogLocale,
    },
  };
}

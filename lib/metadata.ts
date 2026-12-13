import type { Metadata } from "next";
import type { Locale } from "@/lib/i18n/config";

/** Public site origin, used for canonical and Open Graph URLs. Set NEXT_PUBLIC_SITE_URL in production. */
export const siteUrl = new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000");

/**
 * Per-page metadata with canonical URL and Open Graph. `path` is e.g. "/doctors".
 */
export function pageMetadata({
  path,
  title,
  description,
  siteName,
  absoluteTitle = false,
}: {
  /** Ignored: kept for older call sites from the bilingual version. */
  locale?: Locale;
  path: string;
  title: string;
  description: string;
  siteName: string;
  absoluteTitle?: boolean;
}): Metadata {
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName,
      title,
      description,
      url: path,
      locale: "en_US",
    },
  };
}

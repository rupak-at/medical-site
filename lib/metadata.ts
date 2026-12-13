import type { Metadata } from "next";

/** Public site origin, used for canonical and Open Graph URLs. Set NEXT_PUBLIC_SITE_URL in production. */
export const siteUrl = new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000");

export const siteName = "Neel";

/** Per-page metadata with a canonical URL and Open Graph. `path` is e.g. "/doctors". */
export function pageMetadata({
  path,
  title,
  description,
  absoluteTitle = false,
}: {
  path: string;
  title: string;
  description: string;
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

export const locales = ["en", "ne"] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "en";

/** Cookie that remembers a visitor's explicit language choice. */
export const localeCookie = "NEXT_LOCALE";

export function hasLocale(value: string | undefined): value is Locale {
  return value !== undefined && (locales as readonly string[]).includes(value);
}

export const localeInfo: Record<
  Locale,
  { label: string; htmlLang: string; ogLocale: string }
> = {
  en: { label: "English", htmlLang: "en", ogLocale: "en_US" },
  ne: { label: "नेपाली", htmlLang: "ne", ogLocale: "ne_NP" },
};

/** Builds a locale-prefixed path, e.g. localePath("ne", "/doctors") → "/ne/doctors". */
export function localePath(locale: Locale, path = "/"): string {
  const clean = path === "/" ? "" : path.startsWith("/") ? path : `/${path}`;
  return `/${locale}${clean}`;
}

/** Swaps the locale segment of a pathname, keeping the rest of the path. */
export function switchLocalePath(pathname: string, to: Locale): string {
  const parts = pathname.split("/");
  if (hasLocale(parts[1])) {
    parts[1] = to;
    return parts.join("/") || `/${to}`;
  }
  return localePath(to, pathname);
}

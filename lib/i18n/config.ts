/**
 * The site is English only. These helpers are a temporary stub so pages built
 * before that decision still compile; rebuilt pages shouldn't use them.
 */
export type Locale = "en";

export const siteLang = "en";

/** Kept for older call sites: paths no longer carry a language prefix. */
export function localePath(_locale: Locale, path = "/"): string {
  return path.startsWith("/") ? path : `/${path}`;
}

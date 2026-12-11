"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  localeCookie,
  localeInfo,
  locales,
  switchLocalePath,
  type Locale,
} from "@/lib/i18n/config";

/** नेपाली / English switch. Keeps the visitor on the same page and remembers the choice. */
export function LanguageSwitcher({ current, label }: { current: Locale; label: string }) {
  const pathname = usePathname();

  return (
    <div
      role="group"
      aria-label={label}
      className="inline-flex shrink-0 overflow-hidden rounded-pill border-[1.5px] border-stone-500 text-sm"
    >
      {locales.map((locale) => {
        const active = locale === current;
        return (
          <Link
            key={locale}
            href={switchLocalePath(pathname, locale)}
            lang={localeInfo[locale].htmlLang}
            hrefLang={localeInfo[locale].htmlLang}
            aria-current={active ? "true" : undefined}
            onClick={() => {
              document.cookie = `${localeCookie}=${locale}; path=/; max-age=31536000; samesite=lax`;
            }}
            className={`inline-flex min-h-9 items-center px-3 no-underline transition-colors duration-[var(--duration-quick)] ${
              active ? "bg-primary font-semibold text-on-primary" : "text-ink hover:bg-primary-tint"
            }`}
          >
            {localeInfo[locale].label}
          </Link>
        );
      })}
    </div>
  );
}

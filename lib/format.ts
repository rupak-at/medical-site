import { localeInfo, type Locale } from "@/lib/i18n/config";

/** Locale-aware number: Devanagari digits in Nepali (१,५००), Latin in English (1,500). */
export function formatNumber(locale: Locale, value: number): string {
  return new Intl.NumberFormat(localeInfo[locale].htmlLang).format(value);
}

/** Consultation fee in Nepali rupees, e.g. "Rs 1,500" / "रु १,५००". */
export function formatFee(locale: Locale, amount: number): string {
  const prefix = locale === "ne" ? "रु" : "Rs";
  return `${prefix} ${formatNumber(locale, amount)}`;
}

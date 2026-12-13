import { siteLang, type Locale } from "@/lib/i18n/config";

/** Number with thousands separators, e.g. 1,500. (`locale` kept for older call sites.) */
export function formatNumber(_locale: Locale, value: number): string {
  return new Intl.NumberFormat(siteLang).format(value);
}

/** Fee in Nepali rupees, e.g. "Rs 1,500". */
export function formatFee(locale: Locale, amount: number): string {
  return `Rs ${formatNumber(locale, amount)}`;
}

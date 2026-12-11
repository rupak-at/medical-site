/**
 * Shared form helpers. Pure functions: safe to use on the server and the client.
 *
 * PRIVACY: these forms are previews. Nothing is stored, sent or logged. A secure
 * backend (encrypted storage, access control, retention policy) must be connected
 * before launch. Never add console.log of form values.
 */

export const timesOfDay = ["morning", "afternoon", "evening"] as const;
export type TimeOfDay = (typeof timesOfDay)[number];

/** Result of a form Server Action. `attempt` changes on every submit so the form can remount with returned values. */
export type FormState<Field extends string, ErrorKey extends string> =
  | { status: "idle"; attempt: 0 }
  | {
      status: "invalid";
      attempt: number;
      errors: Partial<Record<Field, ErrorKey>>;
      values: Partial<Record<Field, string>>;
    }
  | { status: "preview"; attempt: number };

const MAX_TEXT = 100;

/** A trimmed, length-limited text value from FormData. Files and missing fields become "". */
export function text(data: FormData, name: string): string {
  const value = data.get(name);
  return typeof value === "string" ? value.trim().slice(0, MAX_TEXT) : "";
}

/** Converts Devanagari digits (०-९) to ASCII, so "९८..." is accepted. */
export function toAsciiDigits(value: string): string {
  return value.replace(/[०-९]/g, (d) => String(d.charCodeAt(0) - 0x0966));
}

/**
 * Returns a 10-digit Nepal mobile number (starting 97 or 98), or null.
 * Accepts spaces, dashes and an optional +977 / 977 prefix.
 */
export function nepalMobile(raw: string): string | null {
  const digits = toAsciiDigits(raw).replace(/[\s\-()]/g, "").replace(/^\+?977/, "");
  return /^9[78]\d{8}$/.test(digits) ? digits : null;
}

/** Today's date in Nepal as YYYY-MM-DD. */
export function todayInNepal(now = new Date()): string {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kathmandu" }).format(now);
}

/** Adds days to a YYYY-MM-DD date string. */
export function addDays(isoDate: string, days: number): string {
  const d = new Date(`${isoDate}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0, 10);
}

export function isIsoDate(value: string): boolean {
  return /^\d{4}-\d{2}-\d{2}$/.test(value) && !Number.isNaN(Date.parse(`${value}T00:00:00Z`));
}

export function oneOf<T extends string>(options: readonly T[], value: string): value is T {
  return (options as readonly string[]).includes(value);
}

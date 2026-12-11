/**
 * SAMPLE CONTACT DETAILS. Replace with Neel's real details before launch.
 *
 * Chosen so they can never reach a real person:
 * - Phone numbers use the Kathmandu area code (01) with a local number starting
 *   with 0. Local numbers never start with 0, so these are never assigned.
 *   Don't swap in a random 97/98 mobile number: it almost certainly belongs to someone.
 * - Emails use example.com, a domain reserved for examples (RFC 2606).
 */
export const siteContact = {
  phone: "01-0123456",
  email: "hello@example.com",
} as const;

/** Sample clinic phone for listed doctor n, e.g. 01-0100009. Same unassignable range as above. */
export function sampleClinicPhone(n: number): string {
  return `01-01${String(n).padStart(5, "0")}`;
}

/** Turns a display number like "01-0123456" into a tel: href with Nepal's country code. */
export function telHref(phone: string): string {
  return `tel:+977${phone.replace(/\D/g, "").replace(/^0/, "")}`;
}

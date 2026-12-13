/**
 * SAMPLE CONTACT DETAILS for the demo. Replace with the client's real details before launch.
 *
 * - whatsapp: international format without "+" or spaces, e.g. "977XXXXXXXXXX".
 *   While it is null, WhatsApp links open WhatsApp with the message ready and no
 *   recipient. Never put in a random real-looking number: it would belong to someone.
 * - phone: Kathmandu area code (01) with a local number starting with 0, which is never
 *   assigned, so it can't reach a real person.
 * - email: example.com is reserved for examples (RFC 2606).
 */
export const siteContact = {
  whatsapp: null as string | null,
  phone: "01-0123456",
  email: "hello@example.com",
  hours: "[HOURS PLACEHOLDER]",
} as const;

/** Turns a display number like "01-0123456" into a tel: href with Nepal's country code. */
export function telHref(phone: string): string {
  return `tel:+977${phone.replace(/\D/g, "").replace(/^0/, "")}`;
}

/** Nepal's ambulance number, shown in the emergency notice. */
export const emergencyNumber = "102";

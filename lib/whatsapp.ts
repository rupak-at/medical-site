import { siteContact } from "@/lib/data/contact";

/** Ready-made first messages, so a visitor only has to press send. */
export const whatsappMessages = {
  general: "Hello Neel, I'd like to arrange a home visit.",
  question: "Hello Neel, I have a question about your services.",
  parents: "Hello Neel, I'd like to arrange care for my parents.",
} as const;

/**
 * Builds a click-to-chat link: https://wa.me/<number>?text=<message>.
 * Without a number (see lib/data/contact.ts) WhatsApp asks who to send it to.
 */
export function whatsappHref(message: string = whatsappMessages.general): string {
  const base = siteContact.whatsapp ? `https://wa.me/${siteContact.whatsapp}` : "https://wa.me/";
  return `${base}?text=${encodeURIComponent(message)}`;
}

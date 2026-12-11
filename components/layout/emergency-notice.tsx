import { Headset, Phone } from "lucide-react";
import { Container } from "@/components/ui/container";
import { siteContact, telHref } from "@/lib/data/contact";
import type { Dictionary } from "@/lib/i18n/get-dictionary";

/**
 * Top bar: always-visible emergency signposting (calm, not an alarm), plus the booking
 * help line on wider screens, as Nepali health sites usually show.
 */
export function EmergencyNotice({ t }: { t: Dictionary["emergency"] }) {
  return (
    <div className="border-b border-stone-200 bg-rice text-sm">
      <Container className="flex items-center justify-between gap-6 py-2">
        <p className="flex items-center gap-2.5">
          <Phone aria-hidden="true" className="size-4 shrink-0 text-error" strokeWidth={2} />
          <span>
            {t.before}{" "}
            <a href="tel:102" className="font-semibold text-ink underline">
              {t.number}
            </a>{" "}
            {t.after} <span className="text-stone-600">{t.notService}</span>
          </span>
        </p>
        <p className="hidden shrink-0 items-center gap-2 md:flex">
          <Headset aria-hidden="true" className="size-4 text-primary" />
          {t.helpline}{" "}
          <a href={telHref(siteContact.phone)} className="font-semibold text-ink underline">
            {siteContact.phone}
          </a>
        </p>
      </Container>
    </div>
  );
}

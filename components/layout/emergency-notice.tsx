import { Phone } from "lucide-react";
import { Container } from "@/components/ui/container";
import type { Dictionary } from "@/lib/i18n/get-dictionary";

/** Calm, always-visible emergency signposting. Deliberately not styled as an alarm. */
export function EmergencyNotice({ t }: { t: Dictionary["emergency"] }) {
  return (
    <div className="border-b border-stone-200 bg-rice text-sm">
      <Container className="flex items-center gap-2.5 py-2">
        <Phone aria-hidden="true" className="size-4 shrink-0 text-error" strokeWidth={2} />
        <p>
          {t.before}{" "}
          <a href="tel:102" className="font-semibold text-ink underline">
            {t.number}
          </a>{" "}
          {t.after} <span className="text-stone-600">{t.notService}</span>
        </p>
      </Container>
    </div>
  );
}

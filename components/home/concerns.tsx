import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { Container } from "@/components/ui/container";
import { concerns } from "@/lib/data/directory";
import { localePath, type Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/get-dictionary";
import { paths } from "@/lib/navigation";

/** Plain-language entry points: "what's bothering you" instead of specialty names. */
export function Concerns({ locale, t }: { locale: Locale; t: Dictionary["home"]["symptoms"] }) {
  return (
    <section aria-labelledby="concerns-title" className="border-t border-stone-200 py-section">
      <Container>
        <h2 id="concerns-title" className="text-3xl">
          {t.title}
        </h2>
        <p className="mt-3 max-w-measure text-stone-600">{t.lead}</p>
        <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {concerns.map((c) => (
            <li key={c.specialty}>
              <Link
                href={`${localePath(locale, paths.doctors)}?specialty=${c.specialty}`}
                className="flex h-full min-h-tap items-center justify-between gap-3 rounded-control border border-stone-200 bg-paper px-4 py-3 font-semibold text-ink no-underline transition-colors duration-[var(--duration-quick)] hover:border-primary hover:bg-primary-tint"
              >
                {c.label[locale]}
                <ChevronRight aria-hidden="true" className="size-5 shrink-0 text-primary" />
              </Link>
            </li>
          ))}
        </ul>
        <p className="mt-6 max-w-measure text-stone-600">{t.notSure}</p>
      </Container>
    </section>
  );
}

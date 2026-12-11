import Link from "next/link";
import { Container } from "@/components/ui/container";
import { concerns, specialtyLabel } from "@/lib/data/directory";
import { localePath, type Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/get-dictionary";
import { paths } from "@/lib/navigation";

/**
 * Plain-language entry points. Each row says how you feel and, quietly, which kind of
 * doctor it leads to, so people learn the specialist names as they go.
 */
export function Concerns({ locale, t }: { locale: Locale; t: Dictionary["home"]["symptoms"] }) {
  return (
    <section aria-labelledby="concerns-title" className="py-section">
      <Container className="grid gap-10 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
        <div>
          <h2 id="concerns-title" className="text-4xl">
            {t.title}
          </h2>
          <p className="mt-4 max-w-[36ch] text-lg text-stone-600">{t.lead}</p>
          <p className="mt-6 max-w-[40ch] border-l-4 border-accent pl-4 text-stone-600">{t.notSure}</p>
        </div>

        <ul className="border-t border-stone-200">
          {concerns.map((c) => (
            <li key={c.specialty} className="border-b border-stone-200">
              <Link
                href={`${localePath(locale, paths.doctors)}?specialty=${c.specialty}`}
                className="group flex min-h-tap flex-wrap items-baseline justify-between gap-x-6 gap-y-1 py-4 no-underline"
              >
                <span className="text-xl font-semibold text-ink group-hover:text-primary group-hover:underline">
                  {c.label[locale]}
                </span>
                <span className="text-stone-600">{specialtyLabel(c.specialty, locale)}</span>
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

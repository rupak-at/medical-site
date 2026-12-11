import Link from "next/link";
import { BadgeCheck, MapPin, UserRound } from "lucide-react";
import { buttonClasses } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { partnerDoctors } from "@/lib/data/doctors";
import { cityLabel, specialtyLabel } from "@/lib/data/directory";
import { formatFee } from "@/lib/format";
import { localePath, type Locale } from "@/lib/i18n/config";
import { fill } from "@/lib/i18n/fill";
import type { Dictionary } from "@/lib/i18n/get-dictionary";
import { paths } from "@/lib/navigation";

/** A few sample partner doctors. Placeholder avatars only: stock faces are never shown as doctors. */
export function FeaturedDoctors({
  locale,
  t,
  labels,
}: {
  locale: Locale;
  t: Dictionary["home"]["doctors"];
  labels: Dictionary["doctors"];
}) {
  const doctorsPath = localePath(locale, paths.doctors);
  return (
    <section aria-labelledby="featured-title" className="bg-neel-25 py-section">
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 id="featured-title" className="text-4xl">
              {t.title}
            </h2>
            <p className="mt-3 max-w-[60ch] text-stone-600">{t.lead}</p>
          </div>
          <Link href={doctorsPath} className="font-semibold text-primary underline">
            {t.all}
          </Link>
        </div>
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {partnerDoctors.slice(0, 4).map((d) => {
            const name = d.name[locale];
            return (
              <li key={d.slug} className="flex flex-col rounded-card bg-paper p-5 shadow-raised">
                <div className="flex items-start justify-between">
                  <span className="flex size-16 items-center justify-center rounded-pill bg-neel-50 text-primary">
                    <UserRound aria-hidden="true" className="size-8" strokeWidth={1.5} />
                  </span>
                  <span className="rounded-pill bg-warning-bg px-2.5 py-0.5 text-xs font-semibold text-warning">
                    {labels.card.sampleBadge}
                  </span>
                </div>
                <h3 className="mt-4 text-xl">
                  <Link href={`${doctorsPath}/${d.slug}`} className="text-ink no-underline hover:underline">
                    {name}
                  </Link>
                </h3>
                <p className="font-semibold text-primary">{specialtyLabel(d.specialty, locale)}</p>
                <p className="mt-2 flex items-center gap-1.5 text-sm text-stone-600">
                  <MapPin aria-hidden="true" className="size-4 shrink-0" />
                  {cityLabel(d.city, locale)}
                </p>
                <p className="mt-1 mb-5 flex items-center gap-1.5 text-sm text-stone-600">
                  <BadgeCheck aria-hidden="true" className="size-4 shrink-0 text-secondary" />
                  {labels.card.nmc} {d.nmcNumber}
                </p>
                <div className="mt-auto flex items-center justify-between gap-3 border-t border-stone-200 pt-4">
                  <p>
                    <span className="block text-xs text-stone-600">{labels.card.fee}</span>
                    <span className="font-heading text-xl">{formatFee(locale, d.fee)}</span>
                  </p>
                  <Link
                    href={`${localePath(locale, paths.book)}?doctor=${d.slug}`}
                    aria-label={fill(labels.card.bookWith, { name })}
                    className={buttonClasses("primary", "px-4")}
                  >
                    {labels.card.book}
                  </Link>
                </div>
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}

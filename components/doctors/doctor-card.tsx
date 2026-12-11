import Link from "next/link";
import { BadgeCheck, Building2, MapPin, UserRound, Video } from "lucide-react";
import { buttonClasses } from "@/components/ui/button-link";
import { spokenLanguages, type Doctor } from "@/lib/data/doctors";
import { cityLabel, specialtyLabel } from "@/lib/data/directory";
import { formatFee } from "@/lib/format";
import { localePath, type Locale } from "@/lib/i18n/config";
import { fill } from "@/lib/i18n/fill";
import type { Dictionary } from "@/lib/i18n/get-dictionary";
import { paths } from "@/lib/navigation";

const modeIcons = { clinic: Building2, video: Video } as const;

export function DoctorCard({ doctor, locale, t }: { doctor: Doctor; locale: Locale; t: Dictionary["doctors"] }) {
  const name = doctor.name[locale];
  const profile = localePath(locale, `${paths.doctors}/${doctor.slug}`);
  const book = `${localePath(locale, paths.book)}?doctor=${doctor.slug}`;
  const headingId = `doctor-${doctor.slug}`;

  return (
    <article
      aria-labelledby={headingId}
      className="flex flex-col gap-5 rounded-card border border-stone-200 bg-paper p-5 sm:p-6 md:flex-row md:items-start"
    >
      {/* No photos for placeholder profiles; a neutral icon keeps the layout honest. */}
      <div className="flex size-16 shrink-0 items-center justify-center rounded-pill bg-neel-50 text-primary">
        <UserRound aria-hidden="true" className="size-8" strokeWidth={1.5} />
      </div>

      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
          <h3 id={headingId} className="text-xl">
            <Link href={profile} className="text-ink no-underline hover:underline">
              {name}
            </Link>
          </h3>
          {doctor.placeholder && (
            <span className="rounded-pill bg-warning-bg px-2.5 py-0.5 text-xs font-semibold text-warning">
              {t.card.sampleBadge}
            </span>
          )}
        </div>
        <p className="mt-1 font-semibold text-primary">{specialtyLabel(doctor.specialty, locale)}</p>
        <p className="text-sm text-stone-600">{doctor.qualifications}</p>

        <dl className="mt-4 grid gap-2 text-sm">
          <div>
            <dt className="sr-only">{t.filters.city}</dt>
            <dd className="flex gap-2">
              <MapPin aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-stone-500" />
              <span>
                {doctor.clinic[locale]}, {cityLabel(doctor.city, locale)}
              </span>
            </dd>
          </div>
          <div className="flex gap-2">
            <BadgeCheck aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-secondary" />
            <dt>{t.card.nmc}</dt>
            <dd>{doctor.nmcNumber}</dd>
          </div>
          <div className="flex gap-2">
            <dt className="text-stone-600">{t.card.languages}:</dt>
            <dd>{doctor.languages.map((l) => spokenLanguages[l][locale]).join(", ")}</dd>
          </div>
        </dl>

        <ul className="mt-4 flex flex-wrap gap-2" aria-label={t.filters.mode}>
          {doctor.modes.map((m) => {
            const Icon = modeIcons[m];
            return (
              <li
                key={m}
                className="inline-flex items-center gap-1.5 rounded-pill bg-rice px-3 py-1 text-sm text-ink"
              >
                <Icon aria-hidden="true" className="size-4 text-primary" />
                {t.modes[m]}
              </li>
            );
          })}
        </ul>
      </div>

      <div className="flex flex-col gap-3 border-t border-stone-200 pt-4 md:w-48 md:shrink-0 md:border-t-0 md:border-l md:pt-0 md:pl-6">
        <p>
          <span className="block text-sm text-stone-600">{t.card.fee}</span>
          <span className="font-heading text-2xl text-ink">{formatFee(locale, doctor.fee)}</span>
        </p>
        <div className="flex flex-col gap-3 sm:flex-row md:flex-col">
          <Link href={book} aria-label={fill(t.card.bookWith, { name })} className={buttonClasses("primary", "flex-1")}>
            {t.card.book}
          </Link>
          <Link
            href={profile}
            aria-label={fill(t.card.viewProfileOf, { name })}
            className={buttonClasses("secondary", "flex-1")}
          >
            {t.card.viewProfile}
          </Link>
        </div>
      </div>
    </article>
  );
}

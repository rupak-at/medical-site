import Link from "next/link";
import { BadgeCheck, Building2, IdCard, MapPin, UserRound, Video } from "lucide-react";
import { buttonClasses } from "@/components/ui/button-link";
import { spokenLanguages, type Doctor } from "@/lib/data/doctors";
import { cityLabel, specialtyLabel } from "@/lib/data/directory";
import { formatFee } from "@/lib/format";
import { localePath, type Locale } from "@/lib/i18n/config";
import { fill } from "@/lib/i18n/fill";
import type { Dictionary } from "@/lib/i18n/get-dictionary";
import { paths } from "@/lib/navigation";

const modeIcons = { clinic: Building2, video: Video } as const;
const badge = "rounded-pill px-2.5 py-0.5 text-xs font-semibold";

/**
 * One doctor in the directory. Partner doctors show a fee and a Book button;
 * listed (non-affiliated) doctors are labelled as such and point to the clinic instead.
 */
export function DoctorCard({ doctor, locale, t }: { doctor: Doctor; locale: Locale; t: Dictionary["doctors"] }) {
  const name = doctor.name[locale];
  const profile = localePath(locale, `${paths.doctors}/${doctor.slug}`);
  const headingId = `doctor-${doctor.slug}`;
  const isPartner = doctor.affiliation === "partner";

  return (
    <article
      aria-labelledby={headingId}
      className={`flex flex-col gap-5 rounded-card border p-5 sm:p-6 md:flex-row md:items-start ${isPartner ? "border-stone-200 bg-paper shadow-raised transition-shadow duration-(--duration-quick) hover:shadow-overlay" : "border-dashed border-stone-500 bg-rice"}`}
    >
      {/* No photos for placeholder profiles; a neutral icon keeps the layout honest. */}
      <div
        className={`flex size-16 shrink-0 items-center justify-center rounded-pill ${isPartner ? "bg-neel-50 text-primary" : "bg-stone-100 text-stone-600"}`}
      >
        <UserRound aria-hidden="true" className="size-8" strokeWidth={1.5} />
      </div>

      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
          <h3 id={headingId} className="text-xl">
            <Link href={profile} className="text-ink no-underline hover:underline">
              {name}
            </Link>
          </h3>
          {!isPartner && <span className={`${badge} bg-stone-200 text-ink`}>{t.card.notAffiliated}</span>}
          {doctor.placeholder && <span className={`${badge} bg-warning-bg text-warning`}>{t.card.sampleBadge}</span>}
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
            {/* The check mark means "verified by Neel", so only partners get it. */}
            {isPartner ? (
              <BadgeCheck aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-secondary" />
            ) : (
              <IdCard aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-stone-500" />
            )}
            <dt className="shrink-0">{t.card.nmc}</dt>
            <dd>
              {doctor.nmcNumber}
              {!isPartner && <span className="text-stone-600"> {t.card.nmcUnchecked}</span>}
            </dd>
          </div>
          {doctor.languages.length > 0 && (
            <div className="flex gap-2">
              <dt className="shrink-0 text-stone-600">{t.card.languages}:</dt>
              <dd>{doctor.languages.map((l) => spokenLanguages[l][locale]).join(", ")}</dd>
            </div>
          )}
        </dl>

        {isPartner && (
          <ul className="mt-4 flex flex-wrap gap-2" aria-label={t.filters.mode}>
            {doctor.modes.map((m) => {
              const Icon = modeIcons[m];
              return (
                <li key={m} className="inline-flex items-center gap-1.5 rounded-pill bg-rice px-3 py-1 text-sm text-ink">
                  <Icon aria-hidden="true" className="size-4 text-primary" />
                  {t.modes[m]}
                </li>
              );
            })}
          </ul>
        )}
      </div>

      <div className="flex flex-col gap-3 border-t border-stone-200 pt-4 md:w-48 md:shrink-0 md:border-t-0 md:border-l md:pt-0 md:pl-6">
        {isPartner ? (
          <>
            <p>
              <span className="block text-sm text-stone-600">{t.card.fee}</span>
              <span className="font-heading text-2xl text-ink">{formatFee(locale, doctor.fee)}</span>
            </p>
            <div className="flex flex-col gap-3 sm:flex-row md:flex-col">
              <Link
                href={`${localePath(locale, paths.book)}?doctor=${doctor.slug}`}
                aria-label={fill(t.card.bookWith, { name })}
                className={buttonClasses("primary", "flex-1")}
              >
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
          </>
        ) : (
          <>
            <p>
              <span className="block font-semibold text-ink">{t.card.notBookable}</span>
              <span className="mt-1 block text-sm text-stone-600">{t.card.contactClinic}</span>
            </p>
            <Link
              href={profile}
              aria-label={fill(t.card.viewProfileOf, { name })}
              className={buttonClasses("secondary")}
            >
              {t.card.viewProfile}
            </Link>
          </>
        )}
      </div>
    </article>
  );
}

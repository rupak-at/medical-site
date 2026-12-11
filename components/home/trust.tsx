import Link from "next/link";
import { BadgeCheck, Building2, UserRound, Video } from "lucide-react";
import { Container } from "@/components/ui/container";
import { partnerDoctors } from "@/lib/data/doctors";
import { cityLabel, specialtyLabel } from "@/lib/data/directory";
import { formatFee, formatNumber } from "@/lib/format";
import { localePath, type Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/get-dictionary";
import { paths } from "@/lib/navigation";

/** Numbered marker that ties a part of the sample profile to its note. */
function Marker({ n, locale }: { n: number; locale: Locale }) {
  return (
    <span
      aria-hidden="true"
      className="flex size-7 shrink-0 items-center justify-center rounded-pill bg-accent font-heading text-base text-ink"
    >
      {formatNumber(locale, n)}
    </span>
  );
}

const modeIcons = { clinic: Building2, video: Video } as const;

/**
 * Trust shown, not claimed: a sample profile with notes on the parts that matter.
 * The profile is a placeholder and labelled as one.
 */
export function Trust({
  locale,
  t,
  labels,
}: {
  locale: Locale;
  t: Dictionary["home"]["trust"];
  labels: Dictionary["doctors"];
}) {
  const doctor = partnerDoctors[0];
  const notes = [t.notes.nmc, t.notes.fee, t.notes.modes];

  return (
    <section aria-labelledby="trust-title" className="bg-neel-25 py-section">
      <Container className="grid gap-12 lg:grid-cols-[1fr_1.25fr] lg:items-start lg:gap-16">
        <div>
          <h2 id="trust-title" className="text-4xl">
            {t.title}
          </h2>
          <p className="mt-4 max-w-[36ch] text-lg text-stone-600">{t.lead}</p>
          <ol className="mt-8 grid gap-5">
            {notes.map((note, i) => (
              <li key={note} className="flex gap-4">
                <Marker n={i + 1} locale={locale} />
                <p className="max-w-[40ch]">{note}</p>
              </li>
            ))}
          </ol>
          <p className="mt-8 flex flex-wrap gap-x-6 gap-y-2">
            <Link href={localePath(locale, paths.howWeVerify)} className="font-semibold text-primary underline">
              {t.verifyLink}
            </Link>
            <Link href={localePath(locale, paths.privacy)} className="font-semibold text-primary underline">
              {t.privacyLink}
            </Link>
          </p>
          <p className="mt-3 max-w-[44ch] text-sm text-stone-600">{t.privacy}</p>
        </div>

        <figure>
          {/* A picture of the profile UI, so its parts are decorative; the notes carry the meaning. */}
          <div aria-hidden="true" className="rounded-sheet bg-paper p-6 shadow-overlay sm:p-8">
            <div className="flex items-center gap-4">
              <div className="flex size-16 shrink-0 items-center justify-center rounded-pill bg-neel-50 text-primary">
                <UserRound className="size-8" strokeWidth={1.5} />
              </div>
              <div>
                <p className="font-heading text-2xl font-semibold">{doctor.name[locale]}</p>
                <p className="font-semibold text-primary">{specialtyLabel(doctor.specialty, locale)}</p>
                <p className="text-sm text-stone-600">
                  {doctor.clinic[locale]}, {cityLabel(doctor.city, locale)}
                </p>
              </div>
            </div>

            <div className="mt-6 grid gap-3">
              <div className="flex items-center justify-between gap-4 rounded-control bg-secondary-tint px-4 py-3">
                <span className="flex items-center gap-2">
                  <BadgeCheck className="size-5 shrink-0 text-secondary" />
                  {labels.card.nmc} {doctor.nmcNumber}
                </span>
                <Marker n={1} locale={locale} />
              </div>
              <div className="flex items-center justify-between gap-4 rounded-control bg-rice px-4 py-3">
                <span>
                  <span className="text-stone-600">{labels.card.fee} </span>
                  <span className="font-heading text-2xl">{formatFee(locale, doctor.fee)}</span>
                </span>
                <Marker n={2} locale={locale} />
              </div>
              <div className="flex items-center justify-between gap-4 rounded-control bg-rice px-4 py-3">
                <span className="flex flex-wrap gap-x-4 gap-y-1">
                  {doctor.modes.map((m) => {
                    const Icon = modeIcons[m];
                    return (
                      <span key={m} className="inline-flex items-center gap-1.5">
                        <Icon className="size-4 text-primary" />
                        {labels.modes[m]}
                      </span>
                    );
                  })}
                </span>
                <Marker n={3} locale={locale} />
              </div>
            </div>
          </div>
          <figcaption className="mt-3 text-sm text-stone-600">{t.sampleNote}</figcaption>
        </figure>
      </Container>
    </section>
  );
}

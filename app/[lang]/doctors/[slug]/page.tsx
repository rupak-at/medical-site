import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, BadgeCheck, Building2, Languages, MapPin, UserRound, Video } from "lucide-react";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { Notice } from "@/components/ui/notice";
import { doctors, getDoctor, spokenLanguages } from "@/lib/data/doctors";
import { cityLabel, specialtyLabel } from "@/lib/data/directory";
import { formatFee } from "@/lib/format";
import { localePath } from "@/lib/i18n/config";
import { fill } from "@/lib/i18n/fill";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { pageMetadata } from "@/lib/metadata";
import { paths } from "@/lib/navigation";

export function generateStaticParams() {
  return doctors.map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/doctors/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const doctor = getDoctor(slug);
  if (!doctor) return {};
  const { locale, t } = await getDictionary();
  const name = doctor.name[locale];
  return pageMetadata({
    locale,
    path: `${paths.doctors}/${doctor.slug}`,
    title: name,
    description: fill(t.doctor.metaDescription, {
      name,
      specialty: specialtyLabel(doctor.specialty, locale),
      city: cityLabel(doctor.city, locale),
    }),
    siteName: t.meta.siteName,
  });
}

const modeIcons = { clinic: Building2, video: Video } as const;

export default async function DoctorPage({ params }: PageProps<"/[lang]/doctors/[slug]">) {
  const { slug } = await params;
  const doctor = getDoctor(slug);
  if (!doctor) notFound();

  const { locale, t } = await getDictionary();
  const name = doctor.name[locale];
  const sectionTitle = "text-xl";

  return (
    <Container className="py-8 md:py-12">
      <Link
        href={localePath(locale, paths.doctors)}
        className="inline-flex min-h-tap items-center gap-2 font-semibold text-primary"
      >
        <ArrowLeft aria-hidden="true" className="size-5" />
        {t.doctor.back}
      </Link>

      {doctor.placeholder && (
        <Notice title={t.doctors.sample.title} tone="warning" className="mt-4">
          <p>{t.doctors.sample.body}</p>
        </Notice>
      )}

      {/* DOM order is name → booking → details, which is also the mobile order.
          On large screens the booking card moves to the right-hand column. */}
      <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_20rem] lg:items-start lg:gap-x-10">
        <header className="flex flex-col gap-5 sm:flex-row sm:items-center lg:col-start-1">
          <div className="flex size-24 shrink-0 items-center justify-center rounded-pill bg-neel-50 text-primary">
            <UserRound aria-hidden="true" className="size-12" strokeWidth={1.25} />
          </div>
          <div>
            <h1 id="doctor-name" className="text-4xl">
              {name}
            </h1>
            <p className="mt-2 text-lg font-semibold text-primary">{specialtyLabel(doctor.specialty, locale)}</p>
          </div>
        </header>
        <aside aria-labelledby="fee-title" className="rounded-sheet bg-primary-tint p-6 lg:sticky lg:top-6 lg:col-start-2 lg:row-span-2 lg:row-start-1">
          <h2 id="fee-title" className="text-base font-semibold text-stone-600">
            {t.doctor.fee.title}
          </h2>
          <p className="mt-1 font-heading text-4xl text-ink">{formatFee(locale, doctor.fee)}</p>
          <p className="mt-3 text-sm text-stone-600">{t.doctor.fee.note}</p>
          <ButtonLink href={`${localePath(locale, paths.book)}?doctor=${doctor.slug}`} className="mt-6 w-full">
            {t.doctor.book}
          </ButtonLink>
          <p className="mt-6 border-t border-stone-200 pt-4 text-sm text-stone-600">{t.doctor.disclaimer}</p>
        </aside>
        <div className="lg:col-start-1">
          <p className="max-w-measure text-stone-600">{t.doctor.bio}</p>

          <div className="mt-10 grid gap-8 sm:grid-cols-2">
            <section aria-labelledby="registration-title" className="rounded-card bg-secondary-tint p-5 sm:col-span-2">
              <h2 id="registration-title" className={`flex items-center gap-2 ${sectionTitle}`}>
                <BadgeCheck aria-hidden="true" className="size-6 text-secondary" />
                {t.doctor.registration.title}
              </h2>
              <p className="mt-2">
                {t.doctor.registration.body} <strong>{doctor.nmcNumber}</strong>
              </p>
              <p className="mt-2">
                <Link href={localePath(locale, paths.howWeVerify)} className="font-semibold text-primary underline">
                  {t.doctor.registration.link}
                </Link>
              </p>
            </section>

            <section aria-labelledby="qualifications-title">
              <h2 id="qualifications-title" className={sectionTitle}>
                {t.doctor.qualifications}
              </h2>
              <p className="mt-2">{doctor.qualifications}</p>
            </section>

            <section aria-labelledby="location-title">
              <h2 id="location-title" className={sectionTitle}>
                {t.doctor.location}
              </h2>
              <p className="mt-2 flex gap-2">
                <MapPin aria-hidden="true" className="mt-1 size-5 shrink-0 text-stone-500" />
                <span>
                  {doctor.clinic[locale]}, {cityLabel(doctor.city, locale)}
                </span>
              </p>
            </section>

            <section aria-labelledby="modes-title">
              <h2 id="modes-title" className={sectionTitle}>
                {t.doctor.visitTypes}
              </h2>
              <ul className="mt-3 grid gap-2">
                {doctor.modes.map((m) => {
                  const Icon = modeIcons[m];
                  return (
                    <li key={m} className="flex items-center gap-2">
                      <Icon aria-hidden="true" className="size-5 text-primary" />
                      {t.doctors.modes[m]}
                    </li>
                  );
                })}
              </ul>
            </section>

            <section aria-labelledby="languages-title">
              <h2 id="languages-title" className={sectionTitle}>
                {t.doctor.languages}
              </h2>
              <p className="mt-2 flex gap-2">
                <Languages aria-hidden="true" className="mt-1 size-5 shrink-0 text-stone-500" />
                <span>{doctor.languages.map((l) => spokenLanguages[l][locale]).join(", ")}</span>
              </p>
            </section>
          </div>
        </div>
      </div>
    </Container>
  );
}

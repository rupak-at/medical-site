import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BadgeCheck, Building2, GraduationCap, IdCard, Languages, MapPin, Phone, UserRound, Video } from "lucide-react";
import type { ReactNode } from "react";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { Notice } from "@/components/ui/notice";
import { PageBanner } from "@/components/ui/page-banner";
import { telHref } from "@/lib/data/contact";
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
    description: fill(doctor.affiliation === "partner" ? t.doctor.metaDescription : t.doctor.listed.metaDescription, {
      name,
      specialty: specialtyLabel(doctor.specialty, locale),
      city: cityLabel(doctor.city, locale),
    }),
    siteName: t.meta.siteName,
  });
}

const modeIcons = { clinic: Building2, video: Video } as const;

/** One white detail card with an icon heading. */
function DetailCard({ id, icon: Icon, title, children }: { id: string; icon: typeof MapPin; title: string; children: ReactNode }) {
  return (
    <section aria-labelledby={id} className="rounded-card border border-stone-200 bg-paper p-5 sm:p-6">
      <h2 id={id} className="flex items-center gap-2.5 text-xl">
        <span className="flex size-9 items-center justify-center rounded-pill bg-neel-50 text-primary">
          <Icon aria-hidden="true" className="size-5" />
        </span>
        {title}
      </h2>
      <div className="mt-3">{children}</div>
    </section>
  );
}

export default async function DoctorPage({ params }: PageProps<"/[lang]/doctors/[slug]">) {
  const { slug } = await params;
  const doctor = getDoctor(slug);
  if (!doctor) notFound();

  const { locale, t } = await getDictionary();
  const name = doctor.name[locale];
  const isPartner = doctor.affiliation === "partner";
  const listed = t.doctor.listed;

  return (
    <>
      <PageBanner
        trail={[
          { label: t.common.home, href: localePath(locale) },
          { label: t.doctors.title, href: localePath(locale, paths.doctors) },
          { label: name },
        ]}
        breadcrumbLabel={t.common.breadcrumb}
        title={name}
        lead={specialtyLabel(doctor.specialty, locale)}
        leading={
          <span
            className={`flex size-16 shrink-0 sm:size-24 items-center justify-center rounded-pill shadow-raised ${isPartner ? "bg-paper text-primary" : "bg-stone-100 text-stone-600"}`}
          >
            <UserRound aria-hidden="true" className="size-8 sm:size-12" strokeWidth={1.25} />
          </span>
        }
      >
        <p className="mt-4 flex flex-wrap gap-2">
          {isPartner ? (
            <span className="inline-flex items-center gap-1.5 rounded-pill bg-secondary-tint px-3 py-1 text-sm font-semibold text-secondary">
              <BadgeCheck aria-hidden="true" className="size-4" />
              {t.doctor.checkedBadge}
            </span>
          ) : (
            <span className="rounded-pill bg-stone-200 px-3 py-1 text-sm font-semibold text-ink">{t.doctors.card.notAffiliated}</span>
          )}
          {doctor.placeholder && (
            <span className="rounded-pill bg-warning-bg px-3 py-1 text-sm font-semibold text-warning">
              {t.doctors.card.sampleBadge}
            </span>
          )}
        </p>
      </PageBanner>

      <Container className="py-8 md:py-12">
        {doctor.placeholder && (
          <Notice title={t.doctors.sample.title} tone="warning">
            <p>{t.doctors.sample.body}</p>
          </Notice>
        )}
        {!isPartner && (
          <Notice title={listed.noticeTitle} className="mt-4">
            <p>{listed.noticeBody}</p>
          </Notice>
        )}

        {/* DOM order is booking → details, which is also the mobile order.
            On large screens the booking card moves to the right-hand column. */}
        <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_21rem] lg:items-start lg:gap-8">
          {isPartner ? (
            <aside
              aria-labelledby="fee-title"
              className="rounded-sheet border border-stone-200 bg-paper p-6 shadow-overlay lg:sticky lg:top-6 lg:col-start-2 lg:row-start-1"
            >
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
          ) : (
            <aside
              aria-labelledby="booking-title"
              className="rounded-sheet border border-dashed border-stone-500 bg-rice p-6 lg:sticky lg:top-6 lg:col-start-2 lg:row-start-1"
            >
              <h2 id="booking-title" className="text-xl">
                {listed.bookingTitle}
              </h2>
              <p className="mt-2">{listed.bookingBody}</p>
              <p className="mt-4 flex items-center gap-2">
                <Phone aria-hidden="true" className="size-5 text-primary" />
                <span className="sr-only">{listed.clinicPhone}: </span>
                <a href={telHref(doctor.clinicPhone)} className="font-semibold text-primary underline">
                  {doctor.clinicPhone}
                </a>
              </p>
              <div className="mt-6 border-t border-stone-200 pt-4">
                <h2 className="text-base font-semibold">{listed.claimTitle}</h2>
                <p className="mt-1 text-sm text-stone-600">{listed.claimBody}</p>
                <Link
                  href={localePath(locale, paths.contact)}
                  className="mt-2 inline-block text-sm font-semibold text-primary underline"
                >
                  {listed.claimLink}
                </Link>
              </div>
              <p className="mt-6 border-t border-stone-200 pt-4 text-sm text-stone-600">{t.doctor.disclaimer}</p>
            </aside>
          )}

          <div className="grid gap-4 lg:col-start-1 lg:row-start-1">
            {isPartner && <p className="max-w-measure text-stone-600">{t.doctor.bio}</p>}

            <section
              aria-labelledby="registration-title"
              className={`rounded-card p-5 sm:p-6 ${isPartner ? "bg-secondary-tint" : "border border-stone-200 bg-rice"}`}
            >
              <h2 id="registration-title" className="flex items-center gap-2.5 text-xl">
                {/* The check mark means "verified by Neel", so only partners get it. */}
                {isPartner ? (
                  <BadgeCheck aria-hidden="true" className="size-7 text-secondary" />
                ) : (
                  <IdCard aria-hidden="true" className="size-7 text-stone-500" />
                )}
                {t.doctor.registration.title}
              </h2>
              <p className="mt-2">
                {isPartner ? t.doctor.registration.body : listed.registrationBody} <strong>{doctor.nmcNumber}</strong>
              </p>
              {isPartner && (
                <p className="mt-2">
                  <Link href={localePath(locale, paths.howWeVerify)} className="font-semibold text-primary underline">
                    {t.doctor.registration.link}
                  </Link>
                </p>
              )}
            </section>

            <div className="grid gap-4 sm:grid-cols-2">
              <DetailCard id="qualifications-title" icon={GraduationCap} title={t.doctor.qualifications}>
                <p>{doctor.qualifications}</p>
              </DetailCard>
              <DetailCard id="location-title" icon={MapPin} title={t.doctor.location}>
                <p>
                  {doctor.clinic[locale]}, {cityLabel(doctor.city, locale)}
                </p>
              </DetailCard>
              {isPartner && (
                <DetailCard id="modes-title" icon={Video} title={t.doctor.visitTypes}>
                  <ul className="grid gap-2">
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
                </DetailCard>
              )}
              {doctor.languages.length > 0 && (
                <DetailCard id="languages-title" icon={Languages} title={t.doctor.languages}>
                  <p>{doctor.languages.map((l) => spokenLanguages[l][locale]).join(", ")}</p>
                </DetailCard>
              )}
            </div>
          </div>
        </div>
      </Container>
    </>
  );
}

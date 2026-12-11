import type { Metadata } from "next";
import Link from "next/link";
import { CalendarCheck, Headset, Siren } from "lucide-react";
import { Suspense } from "react";
import { BookingForm } from "@/components/forms/booking-form";
import { Container } from "@/components/ui/container";
import { Notice } from "@/components/ui/notice";
import { PageBanner } from "@/components/ui/page-banner";
import { siteContact, telHref } from "@/lib/data/contact";
import { getPartnerDoctor, partnerDoctors } from "@/lib/data/doctors";
import { specialtyLabel } from "@/lib/data/directory";
import { formatNumber } from "@/lib/format";
import { BOOKING_WINDOW_DAYS } from "@/lib/forms/book";
import { addDays, todayInNepal } from "@/lib/forms/validation";
import { localePath, type Locale } from "@/lib/i18n/config";
import { getDictionary, type Dictionary } from "@/lib/i18n/get-dictionary";
import { pageMetadata } from "@/lib/metadata";
import { paths } from "@/lib/navigation";

export async function generateMetadata(): Promise<Metadata> {
  const { locale, t } = await getDictionary();
  return pageMetadata({
    locale,
    path: paths.book,
    title: t.book.metaTitle,
    description: t.book.metaDescription,
    siteName: t.meta.siteName,
  });
}

export default async function BookPage({ searchParams }: PageProps<"/[lang]/book">) {
  const { locale, t } = await getDictionary();
  const b = t.book;
  return (
    <>
      <PageBanner
        trail={[{ label: t.common.home, href: localePath(locale) }, { label: b.title }]}
        breadcrumbLabel={t.common.breadcrumb}
        title={b.title}
        lead={b.lead}
        icon={CalendarCheck}
      />

      <Container className="grid gap-8 py-10 md:py-14 lg:grid-cols-[1fr_20rem] lg:items-start">
        <div className="rounded-sheet border border-stone-200 bg-paper p-5 shadow-raised sm:p-8">
          <Notice title={t.forms.preview.title} tone="warning">
            <p>{t.forms.preview.body}</p>
          </Notice>
          <div className="mt-8">
            <Suspense>
              <Booking locale={locale} t={t} searchParams={searchParams} />
            </Suspense>
          </div>
        </div>

        <aside className="grid gap-4" aria-label={b.next.title}>
          <section aria-labelledby="next-title" className="rounded-card bg-neel-25 p-6">
            <h2 id="next-title" className="text-xl">
              {b.next.title}
            </h2>
            <ol className="mt-4 grid gap-4">
              {b.next.steps.map((step, i) => (
                <li key={step} className="flex gap-3">
                  <span
                    aria-hidden="true"
                    className="flex size-8 shrink-0 items-center justify-center rounded-pill bg-accent font-heading text-ink"
                  >
                    {formatNumber(locale, i + 1)}
                  </span>
                  <span className="pt-0.5">{step}</span>
                </li>
              ))}
            </ol>
          </section>

          <section aria-labelledby="help-title" className="rounded-card border border-stone-200 bg-paper p-6">
            <h2 id="help-title" className="flex items-center gap-2.5 text-xl">
              <Headset aria-hidden="true" className="size-6 text-primary" />
              {b.helpTitle}
            </h2>
            <p className="mt-2 text-stone-600">{b.helpBody}</p>
            <p className="mt-3">
              <a href={telHref(siteContact.phone)} className="font-heading text-2xl text-primary underline">
                {siteContact.phone}
              </a>
            </p>
            <p className="mt-2">
              <Link href={localePath(locale, paths.callback)} className="font-semibold text-primary underline">
                {b.helpLink}
              </Link>
            </p>
          </section>

          <section className="flex gap-3 rounded-card bg-error-bg p-5" aria-label={t.emergency.notService}>
            <Siren aria-hidden="true" className="mt-0.5 size-6 shrink-0 text-error" />
            <p>
              {t.emergency.before} <strong>{t.emergency.number}</strong> {t.emergency.after} {t.emergency.notService}
            </p>
          </section>
        </aside>
      </Container>
    </>
  );
}

/** Reads ?doctor= so a "Book" link from a profile pre-selects that doctor. */
async function Booking({
  locale,
  t,
  searchParams,
}: {
  locale: Locale;
  t: Dictionary;
  searchParams: PageProps<"/[lang]/book">["searchParams"];
}) {
  const { doctor } = await searchParams;
  const preselected = typeof doctor === "string" ? getPartnerDoctor(doctor)?.slug : undefined;
  const today = todayInNepal();

  return (
    <BookingForm
      doctors={partnerDoctors.map((d) => ({
        slug: d.slug,
        label: `${d.name[locale]} · ${specialtyLabel(d.specialty, locale)}`,
      }))}
      defaultDoctor={preselected}
      minDate={today}
      maxDate={addDays(today, BOOKING_WINDOW_DAYS)}
      links={{ doctors: localePath(locale, paths.doctors), privacy: localePath(locale, paths.privacy) }}
      t={{ book: t.book, forms: t.forms, modes: t.doctors.modes }}
    />
  );
}

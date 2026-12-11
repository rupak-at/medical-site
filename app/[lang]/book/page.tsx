import type { Metadata } from "next";
import { Suspense } from "react";
import { BookingForm } from "@/components/forms/booking-form";
import { Container } from "@/components/ui/container";
import { Notice } from "@/components/ui/notice";
import { PageHeader } from "@/components/ui/page-header";
import { getPartnerDoctor, partnerDoctors } from "@/lib/data/doctors";
import { specialtyLabel } from "@/lib/data/directory";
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
  return (
    <Container className="py-10 md:py-14">
      <div className="max-w-2xl">
        <PageHeader title={t.book.title} lead={t.book.lead} />
        <Notice title={t.forms.preview.title} tone="warning" className="mt-8">
          <p>{t.forms.preview.body}</p>
        </Notice>
        <div className="mt-10">
          <Suspense>
            <Booking locale={locale} t={t} searchParams={searchParams} />
          </Suspense>
        </div>
      </div>
    </Container>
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

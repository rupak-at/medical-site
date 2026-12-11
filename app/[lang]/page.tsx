import type { Metadata } from "next";
import { BookingHelp } from "@/components/home/booking-help";
import { CareModes } from "@/components/home/care-modes";
import { Concerns } from "@/components/home/concerns";
import { Hero } from "@/components/home/hero";
import { HowItWorks } from "@/components/home/how-it-works";
import { Trust } from "@/components/home/trust";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { pageMetadata } from "@/lib/metadata";

export async function generateMetadata(): Promise<Metadata> {
  const { locale, t } = await getDictionary();
  return pageMetadata({
    locale,
    path: "/",
    title: t.meta.defaultTitle,
    description: t.meta.description,
    siteName: t.meta.siteName,
    absoluteTitle: true,
  });
}

export default async function HomePage() {
  const { locale, t } = await getDictionary();
  return (
    <>
      <Hero locale={locale} t={t.home} />
      <Concerns locale={locale} t={t.home.symptoms} />
      <CareModes locale={locale} t={t.home.modes} />
      <HowItWorks locale={locale} t={t.home.steps} />
      <Trust locale={locale} t={t.home.trust} />
      <BookingHelp locale={locale} t={t.home.help} />
    </>
  );
}

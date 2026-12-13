import type { Metadata } from "next";
import { BookingHelp } from "@/components/home/booking-help";
import { FeaturedDoctors } from "@/components/home/featured-doctors";
import { Hero } from "@/components/home/hero";
import { HowItWorks } from "@/components/home/how-it-works";
import { ServiceShortcuts } from "@/components/home/service-shortcuts";
import { Specialties } from "@/components/home/specialties";
import { Trust } from "@/components/home/trust";
import { VideoConsultation } from "@/components/home/video-consultation";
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
      <ServiceShortcuts locale={locale} t={t.home.shortcuts} />
      <Specialties locale={locale} t={t.home.specialties} />
      <VideoConsultation locale={locale} t={t.home.video} />
      <FeaturedDoctors locale={locale} t={t.home.doctors} labels={t.doctors} />
      <HowItWorks locale={locale} t={t.home.steps} />
      <Trust locale={locale} t={t.home.trust} labels={t.doctors} />
      <BookingHelp locale={locale} t={t.home.help} />
    </>
  );
}

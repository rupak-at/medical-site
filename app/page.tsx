import type { Metadata } from "next";
import { Areas } from "@/components/home/areas";
import { DoctorsPreview } from "@/components/home/doctors-preview";
import { Facts } from "@/components/home/facts";
import { Hero } from "@/components/home/hero";
import { ServicesSection } from "@/components/home/services-section";
import { Statement } from "@/components/home/statement";
import { PageTransition } from "@/components/motion/page-transition";
import { ProcessStory } from "@/components/motion/process-story";
import { ClosingCta } from "@/components/sections/closing-cta";
import { Faq } from "@/components/sections/faq";
import { faqs, homeVisitSteps } from "@/lib/data/site";
import { pageMetadata, siteName } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  path: "/",
  title: `${siteName}: doctors who come to you in Kathmandu Valley`,
  description:
    "Home doctor visits, same-day urgent visits, nursing and lab tests at home across Kathmandu Valley, arranged in one WhatsApp chat.",
  absoluteTitle: true,
});

export default function HomePage() {
  return (
    <PageTransition>
      <Hero />
      <Facts />
      <Statement />
      <ServicesSection />
      <ProcessStory id="how" title="How a home visit works" steps={homeVisitSteps} />
      <DoctorsPreview />
      <Areas />
      <Faq items={faqs} className="py-section" />
      <ClosingCta />
    </PageTransition>
  );
}

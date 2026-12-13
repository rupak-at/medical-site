import type { Metadata } from "next";
import Image from "next/image";
import { Check } from "lucide-react";
import { ImageReveal } from "@/components/motion/image-reveal";
import { PageTransition } from "@/components/motion/page-transition";
import { Reveal } from "@/components/motion/reveal";
import { ClosingCta } from "@/components/sections/closing-cta";
import { PageIntro } from "@/components/sections/page-intro";
import { WhatsAppButton } from "@/components/ui/whatsapp-button";
import { services } from "@/lib/data/services";
import { disclaimer } from "@/lib/data/site";
import { pageMetadata } from "@/lib/metadata";
import { paths } from "@/lib/navigation";

export const metadata: Metadata = pageMetadata({
  path: paths.services,
  title: "Services",
  description:
    "Home doctor visits, same-day urgent visits, nursing, lab tests at home, care for older parents and video consultations across Kathmandu Valley.",
});

export default function ServicesPage() {
  return (
    <PageTransition>
      <PageIntro
        title="Care that comes to the door"
        lead="Six ways we look after families across Kathmandu Valley. Each one starts with a WhatsApp message, and a real person replies."
      />

      <div className="wrap mt-20 grid gap-16 pb-section lg:mt-28 lg:grid-cols-[3fr_9fr] lg:gap-12">
        {/* Index of services: sticky on wide screens, a simple list above the content on small ones. */}
        <nav aria-label="Services on this page" className="lg:sticky lg:top-28 lg:self-start">
          <ol className="grid gap-1 border-l border-line pl-5 text-sm">
            {services.map((service) => (
              <li key={service.slug}>
                <a href={`#${service.slug}`} className="link-grow py-1 text-muted hover:text-ink">
                  {service.title}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <div className="grid gap-24 lg:gap-32">
          {services.map((service, i) => (
            <section
              key={service.slug}
              id={service.slug}
              aria-labelledby={`${service.slug}-title`}
              className="grid scroll-mt-28 gap-8 md:grid-cols-2 md:items-center md:gap-12"
            >
              <ImageReveal className={`aspect-[4/5] rounded-photo ${i % 2 ? "md:order-2" : ""}`}>
                <Image
                  src={service.photo.src}
                  alt={service.photo.alt}
                  fill
                  sizes="(min-width: 960px) 36vw, (min-width: 768px) 46vw, 92vw"
                  className="object-cover"
                />
              </ImageReveal>
              <div>
                <Reveal as="h2" id={`${service.slug}-title`} className="text-[clamp(2rem,3.4vw,3rem)] leading-[1.05] tracking-[-0.03em]">
                  {service.title}
                </Reveal>
                <Reveal as="p" order={1} className="mt-5 text-lead">
                  {service.summary}
                </Reveal>
                <Reveal as="p" order={2} className="mt-4 text-muted">
                  {service.detail}
                </Reveal>
                <Reveal order={3}>
                  <ul className="mt-7 grid gap-3 border-t border-line pt-7">
                    {service.includes.map((item) => (
                      <li key={item} className="flex gap-3">
                        <Check aria-hidden="true" strokeWidth={1.8} className="mt-1 size-5 shrink-0 text-accent" />
                        {item}
                      </li>
                    ))}
                  </ul>
                  <WhatsAppButton message={service.message} className="mt-8">
                    Ask about {service.title.toLowerCase()}
                  </WhatsAppButton>
                </Reveal>
              </div>
            </section>
          ))}
          <p className="text-xs text-muted">{disclaimer}</p>
        </div>
      </div>

      <ClosingCta title="Not sure which you need?" text="Tell us what's going on and we'll suggest the right kind of visit." />
    </PageTransition>
  );
}

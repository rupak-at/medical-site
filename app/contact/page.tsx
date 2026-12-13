import type { Metadata } from "next";
import Image from "next/image";
import { ImageReveal } from "@/components/motion/image-reveal";
import { PageTransition } from "@/components/motion/page-transition";
import { Reveal } from "@/components/motion/reveal";
import { Faq } from "@/components/sections/faq";
import { PageIntro } from "@/components/sections/page-intro";
import { WhatsAppButton } from "@/components/ui/whatsapp-button";
import { emergencyNumber, siteContact, telHref } from "@/lib/data/contact";
import { photos } from "@/lib/data/photos";
import { areas, faqs } from "@/lib/data/site";
import { pageMetadata } from "@/lib/metadata";
import { paths } from "@/lib/navigation";
import { whatsappMessages } from "@/lib/whatsapp";

export const metadata: Metadata = pageMetadata({
  path: paths.contact,
  title: "Contact us",
  description:
    "Message Neel on WhatsApp to arrange a home visit, nursing, lab tests or a video consultation in Kathmandu Valley.",
});

export default function ContactPage() {
  const details = [
    { term: "Phone", detail: <a href={telHref(siteContact.phone)} className="link-grow">{siteContact.phone}</a> },
    { term: "Email", detail: <a href={`mailto:${siteContact.email}`} className="link-grow">{siteContact.email}</a> },
    { term: "Hours", detail: siteContact.hours },
    { term: "Home visits", detail: new Intl.ListFormat("en-GB", { type: "conjunction" }).format(areas) },
  ];

  return (
    <PageTransition>
      <PageIntro
        title="Talk to us"
        lead="WhatsApp is the quickest way to reach us. Tell us who needs care, where they are and what's worrying you, and a real person will reply."
      >
        <WhatsAppButton />
      </PageIntro>

      <div className="wrap mt-16 grid gap-12 pb-section lg:mt-24 lg:grid-cols-[6fr_5fr] lg:items-start lg:gap-20">
        <ImageReveal className="aspect-[4/3] rounded-photo">
          <Image src={photos.namaste.src} alt={photos.namaste.alt} fill sizes="(min-width: 960px) 50vw, 92vw" className="object-cover" />
        </ImageReveal>

        <div>
          <Reveal>
            <h2 className="text-card">Other ways to reach us</h2>
            <dl className="mt-5 border-t border-line tabular-nums">
              {details.map((item) => (
                <div key={item.term} className="grid gap-1 border-b border-line py-5 sm:grid-cols-[9rem_1fr] sm:gap-6">
                  <dt className="text-sm font-semibold">{item.term}</dt>
                  <dd className="text-muted">{item.detail}</dd>
                </div>
              ))}
            </dl>
          </Reveal>

          <Reveal order={1} className="mt-10 rounded-photo bg-soft p-7">
            <h2 className="text-card">Arranging care for parents?</h2>
            <p className="mt-2 text-muted">
              Many families message us from another city or from abroad. We visit, then keep you updated on the same chat.
            </p>
            <WhatsAppButton variant="outline" size="sm" message={whatsappMessages.parents} className="mt-5">
              Message about your parents
            </WhatsAppButton>
          </Reveal>

          <div role="note" className="mt-10 border-l-2 border-sun pl-5">
            <p className="font-semibold">In a life-threatening emergency, don&apos;t message us.</p>
            <p className="mt-1 text-muted">
              Call{" "}
              <a href={`tel:${emergencyNumber}`} className="font-semibold text-ink underline underline-offset-2">
                {emergencyNumber}
              </a>{" "}
              for an ambulance straight away.
            </p>
          </div>
        </div>
      </div>

      <Faq items={faqs} className="pb-section" />
    </PageTransition>
  );
}

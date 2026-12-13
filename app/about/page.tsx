import type { Metadata } from "next";
import Image from "next/image";
import { ImageReveal } from "@/components/motion/image-reveal";
import { PageTransition } from "@/components/motion/page-transition";
import { Parallax } from "@/components/motion/parallax";
import { Reveal } from "@/components/motion/reveal";
import { ClosingCta } from "@/components/sections/closing-cta";
import { PageIntro } from "@/components/sections/page-intro";
import { emergencyNumber } from "@/lib/data/contact";
import { photos } from "@/lib/data/photos";
import { pageMetadata } from "@/lib/metadata";
import { paths } from "@/lib/navigation";

export const metadata: Metadata = pageMetadata({
  path: paths.about,
  title: "About us",
  description:
    "Why Neel brings doctors, nurses and tests to homes across Kathmandu Valley, how we choose our doctors, and what we don't do.",
});

const promises = [
  { title: "We listen first", text: "Visits aren't rushed. The doctor hears the whole story before deciding anything." },
  { title: "We say when it's an emergency", text: `If something needs a hospital, we tell you plainly and point you to ${emergencyNumber}.` },
  { title: "We tell you the fee first", text: "You know what a visit costs before you confirm it." },
  { title: "We keep the family informed", text: "With permission, updates go to the relatives who need them, wherever they live." },
] as const;

const checks = [
  { title: "Registration", text: "We confirm each doctor's Nepal Medical Council registration before their first visit." },
  { title: "Conversation", text: "A senior doctor meets every new doctor to talk through how they care for patients at home." },
  { title: "Shadowed visits", text: "New doctors' first visits are reviewed together with an experienced colleague." },
  { title: "Feedback", text: "After every visit, families can tell us how it went, and we read every reply." },
] as const;

export default function AboutPage() {
  return (
    <PageTransition>
      <PageIntro
        title="The doctor comes to you"
        lead="When someone is unwell, getting them to a clinic can be the hardest part. So we bring the clinic home. [COMPANY STORY PLACEHOLDER]"
      />

      <div className="wrap mt-16 lg:mt-24">
        <ImageReveal className="aspect-[4/5] rounded-photo sm:aspect-[16/9]">
          <Parallax amount={6} className="size-full">
            <Image src={photos.blueDoor.src} alt={photos.blueDoor.alt} fill sizes="92vw" className="object-cover" />
          </Parallax>
        </ImageReveal>
      </div>

      <section aria-labelledby="promises-title" className="wrap grid gap-12 py-section lg:grid-cols-[4fr_7fr]">
        <Reveal as="h2" id="promises-title" className="text-display">
          What we promise
        </Reveal>
        <dl className="grid gap-x-12 gap-y-10 sm:grid-cols-2">
          {promises.map((promise, i) => (
            <Reveal key={promise.title} order={i} className="border-t border-line pt-6">
              <dt className="text-card font-semibold">{promise.title}</dt>
              <dd className="mt-2 text-muted">{promise.text}</dd>
            </Reveal>
          ))}
        </dl>
      </section>

      <section id="how-we-choose" aria-labelledby="choose-title" className="on-dark bg-ink py-section text-white">
        <div className="wrap grid gap-14 lg:grid-cols-[5fr_6fr] lg:items-center">
          <ImageReveal className="aspect-[4/5] rounded-photo">
            <Image src={photos.stethoscope.src} alt={photos.stethoscope.alt} fill sizes="(min-width: 960px) 40vw, 92vw" className="object-cover" />
          </ImageReveal>
          <div>
            <Reveal as="h2" id="choose-title" className="text-display">
              How we choose our doctors
            </Reveal>
            <ol className="mt-10 grid gap-8">
              {checks.map((check, i) => (
                <Reveal as="li" order={i} key={check.title} className="grid grid-cols-[3rem_1fr] gap-2">
                  <span aria-hidden="true" className="text-step font-semibold text-sun tabular-nums">
                    {i + 1}
                  </span>
                  <div>
                    <h3 className="text-step">{check.title}</h3>
                    <p className="mt-1 max-w-[46ch] text-on-dark-muted">{check.text}</p>
                  </div>
                </Reveal>
              ))}
            </ol>
            <p className="mt-10 text-xs text-on-dark-muted">[PROCESS TO CONFIRM WITH THE CLIENT BEFORE LAUNCH]</p>
          </div>
        </div>
      </section>

      <section aria-labelledby="dont-title" className="wrap grid gap-10 py-section lg:grid-cols-[4fr_7fr]">
        <Reveal as="h2" id="dont-title" className="text-display">
          What we don&apos;t do
        </Reveal>
        <div className="grid gap-6 text-lead">
          <Reveal as="p">
            We&apos;re not an ambulance service. In a life-threatening emergency, call{" "}
            <a href={`tel:${emergencyNumber}`} className="font-semibold underline underline-offset-4">
              {emergencyNumber}
            </a>
            .
          </Reveal>
          <Reveal as="p" order={1}>
            We don&apos;t sell or deliver medicines. When a doctor prescribes something, any pharmacy can fill it.
          </Reveal>
          <Reveal as="p" order={2} className="text-muted">
            The information on this site is general. It doesn&apos;t replace a consultation with a doctor.
          </Reveal>
        </div>
      </section>

      <ClosingCta />
    </PageTransition>
  );
}

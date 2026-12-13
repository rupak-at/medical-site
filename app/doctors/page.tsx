import type { Metadata } from "next";
import { DoctorCard } from "@/components/doctors/doctor-card";
import { PageTransition } from "@/components/motion/page-transition";
import { Reveal } from "@/components/motion/reveal";
import { ClosingCta } from "@/components/sections/closing-cta";
import { PageIntro } from "@/components/sections/page-intro";
import { doctors, sampleDoctorsNote } from "@/lib/data/doctors";
import { pageMetadata } from "@/lib/metadata";
import { paths } from "@/lib/navigation";

export const metadata: Metadata = pageMetadata({
  path: paths.doctors,
  title: "Our doctors",
  description:
    "The doctors who visit homes across Kathmandu Valley. Message any of them on WhatsApp to arrange a visit or a video consultation.",
});

export default function DoctorsPage() {
  return (
    <PageTransition>
      <PageIntro
        title="Our doctors"
        lead="Every doctor's Nepal Medical Council registration is checked before their first visit. Message us about any of them, or ask us to choose."
      >
        <p className="max-w-[34ch] text-xs text-muted">{sampleDoctorsNote}</p>
      </PageIntro>

      <ul className="wrap mt-16 grid grid-cols-2 gap-x-4 gap-y-10 pb-section sm:gap-x-7 lg:mt-24 lg:grid-cols-3">
        {doctors.map((doctor, i) => (
          <Reveal as="li" order={i % 3} key={doctor.slug}>
            <DoctorCard doctor={doctor} headingLevel="h2" />
          </Reveal>
        ))}
      </ul>

      <ClosingCta
        title="Not sure who to see?"
        text="Tell us who needs care and what's going on. We'll suggest the right doctor."
      />
    </PageTransition>
  );
}

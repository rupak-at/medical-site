import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ViewTransition } from "react";
import { ArrowLeft } from "lucide-react";
import { DoctorCard } from "@/components/doctors/doctor-card";
import { PageTransition } from "@/components/motion/page-transition";
import { Reveal } from "@/components/motion/reveal";
import { WhatsAppButton } from "@/components/ui/whatsapp-button";
import { doctorMessage, doctors, getDoctor, sampleDoctorsNote } from "@/lib/data/doctors";
import { disclaimer } from "@/lib/data/site";
import { pageMetadata } from "@/lib/metadata";
import { paths } from "@/lib/navigation";

export function generateStaticParams() {
  return doctors.map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({ params }: PageProps<"/doctors/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const doctor = getDoctor(slug);
  if (!doctor) return {};
  return pageMetadata({
    path: `${paths.doctors}/${doctor.slug}`,
    title: `${doctor.name}, ${doctor.role}`,
    description: `${doctor.summary} Message us on WhatsApp to arrange a visit.`,
  });
}

export default async function DoctorPage({ params }: PageProps<"/doctors/[slug]">) {
  const { slug } = await params;
  const doctor = getDoctor(slug);
  if (!doctor) notFound();

  const others = doctors.filter((d) => d.slug !== doctor.slug).slice(0, 3);
  const facts = [
    { term: "Speaks", detail: new Intl.ListFormat("en-GB", { type: "conjunction" }).format(doctor.languages) },
    { term: "Visits", detail: "Homes across Kathmandu Valley, and video calls anywhere in Nepal" },
    { term: "NMC registration", detail: "[NMC NUMBER PLACEHOLDER]" },
    { term: "Qualifications", detail: "[QUALIFICATIONS PLACEHOLDER]" },
  ];

  return (
    <PageTransition>
      <article className="wrap pt-page-top pb-section">
        <Link href={paths.doctors} className="link-grow inline-flex items-center gap-2 text-sm text-muted hover:text-ink">
          <ArrowLeft aria-hidden="true" strokeWidth={1.8} className="size-4" />
          All doctors
        </Link>

        <div className="mt-10 grid gap-12 md:grid-cols-[5fr_7fr] lg:gap-20">
          <ViewTransition name={`doctor-${doctor.slug}`} share="morph" default="none">
            <div className="relative aspect-[4/5] overflow-hidden rounded-photo bg-soft md:sticky md:top-28 md:self-start">
              <Image
                src={doctor.photo}
                alt={`Sample photo for ${doctor.name}`}
                fill
                priority
                sizes="(min-width: 768px) 40vw, 92vw"
                className="object-cover object-[50%_18%]"
              />
            </div>
          </ViewTransition>

          <div>
            <h1 className="hero-line text-[clamp(2.75rem,5.6vw,5rem)] leading-[0.98] tracking-[-0.04em]">{doctor.name}</h1>
            <p className="hero-line mt-3 text-lead text-muted" style={{ "--i": 1 } as React.CSSProperties}>
              {doctor.role}
            </p>
            <p className="hero-line mt-8 max-w-[36ch] text-statement font-medium" style={{ "--i": 2 } as React.CSSProperties}>
              {doctor.summary}
            </p>
            <div className="hero-line mt-10" style={{ "--i": 3 } as React.CSSProperties}>
              <WhatsAppButton message={doctorMessage(doctor)}>Message about {doctor.name}</WhatsAppButton>
            </div>

            <Reveal className="mt-16">
              <h2 className="text-card">Often helps with</h2>
              <ul className="mt-4 flex flex-wrap gap-x-8 gap-y-2 text-lead">
                {doctor.focus.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </Reveal>

            <Reveal as="div" className="mt-14">
              <dl className="border-t border-line">
                {facts.map((fact) => (
                  <div key={fact.term} className="grid gap-1 border-b border-line py-5 sm:grid-cols-[12rem_1fr] sm:gap-6">
                    <dt className="text-sm font-semibold">{fact.term}</dt>
                    <dd className="text-muted">{fact.detail}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>

            <p className="mt-8 text-xs text-muted">
              {sampleDoctorsNote} {disclaimer}
            </p>
          </div>
        </div>
      </article>

      <section aria-labelledby="others-title" className="bg-soft py-section">
        <div className="wrap">
          <h2 id="others-title" className="text-display">
            Other doctors
          </h2>
          <ul className="mt-12 grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-7 lg:grid-cols-3">
            {others.map((other, i) => (
              <Reveal as="li" order={i} key={other.slug} className={i === 2 ? "max-lg:hidden" : ""}>
                <DoctorCard doctor={other} />
              </Reveal>
            ))}
          </ul>
        </div>
      </section>
    </PageTransition>
  );
}

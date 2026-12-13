import Image from "next/image";
import Link from "next/link";
import { ViewTransition } from "react";
import { WhatsAppButton } from "@/components/ui/whatsapp-button";
import { doctorMessage, type Doctor } from "@/lib/data/doctors";
import { paths } from "@/lib/navigation";

/** Portrait, name and role link to the profile; the photo morphs into the profile photo. */
export function DoctorCard({ doctor, headingLevel = "h3" }: { doctor: Doctor; headingLevel?: "h2" | "h3" }) {
  const Heading = headingLevel;
  const href = `${paths.doctors}/${doctor.slug}`;
  return (
    <article className="flex h-full flex-col">
      <Link href={href} tabIndex={-1} aria-hidden="true" className="group block">
        <ViewTransition name={`doctor-${doctor.slug}`} share="morph" default="none">
          <div className="relative aspect-[4/5] overflow-hidden rounded-photo bg-soft">
            <Image
              src={doctor.photo}
              alt=""
              fill
              sizes="(min-width: 1280px) 22vw, (min-width: 640px) 45vw, 46vw"
              className="object-cover object-[50%_18%] transition-[scale] duration-700 ease-enter group-hover:scale-104"
            />
          </div>
        </ViewTransition>
      </Link>
      <Heading className="mt-4.5 mb-0.5 text-[1.125rem] sm:text-card">
        <Link href={href} className="link-grow">
          {doctor.name}
        </Link>
      </Heading>
      <p className="text-sm text-muted sm:text-base">{doctor.role}</p>
      <p className="mt-0.5 mb-3.5 text-xs text-muted sm:text-[0.9375rem]">Speaks {listFormat(doctor.languages)}</p>
      <WhatsAppButton variant="outline" size="sm" message={doctorMessage(doctor)} className="mt-auto w-full">
        <span className="max-sm:sr-only">Chat on </span>WhatsApp
      </WhatsAppButton>
    </article>
  );
}

const formatter = new Intl.ListFormat("en-GB", { style: "long", type: "conjunction" });
function listFormat(items: readonly string[]): string {
  return formatter.format(items);
}

import Link from "next/link";
import { DoctorCard } from "@/components/doctors/doctor-card";
import { Reveal } from "@/components/motion/reveal";
import { doctors, sampleDoctorsNote } from "@/lib/data/doctors";
import { paths } from "@/lib/navigation";

export function DoctorsPreview() {
  return (
    <section id="doctors" aria-labelledby="doctors-title" className="wrap py-section">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div>
          <Reveal as="h2" id="doctors-title" className="text-display">
            Our doctors
          </Reveal>
          <Reveal as="p" order={1} className="mt-5 max-w-[44ch] text-[1.0625rem] text-muted">
            Registered with the Nepal Medical Council, and chosen for how well they listen.
          </Reveal>
        </div>
        <Link href={paths.doctors} className="link-grow font-semibold">
          Meet all our doctors
        </Link>
      </div>
      <ul className="mt-14 grid grid-cols-2 gap-x-4 gap-y-7 sm:gap-7 xl:grid-cols-4">
        {doctors.slice(0, 4).map((doctor, i) => (
          <Reveal as="li" order={i} key={doctor.slug}>
            <DoctorCard doctor={doctor} />
          </Reveal>
        ))}
      </ul>
      <p className="mt-8 text-xs text-muted">{sampleDoctorsNote}</p>
    </section>
  );
}

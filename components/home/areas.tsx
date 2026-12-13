import Image from "next/image";
import { Parallax } from "@/components/motion/parallax";
import { Reveal } from "@/components/motion/reveal";
import { photos } from "@/lib/data/photos";
import { areas } from "@/lib/data/site";

/** Full-bleed photo band with the places we visit. */
export function Areas() {
  return (
    <section aria-labelledby="areas-title" className="on-dark relative flex min-h-[88vh] items-end overflow-hidden text-white">
      <Parallax amount={6} className="absolute! inset-0">
        <Image
          src={photos.kathmanduOverlook.src}
          alt={photos.kathmanduOverlook.alt}
          fill
          sizes="100vw"
          className="object-cover object-[50%_38%]"
        />
      </Parallax>
      <div aria-hidden="true" className="absolute inset-0 bg-(image:--scrim-bottom)" />
      <div className="wrap relative pb-18">
        <Reveal as="h2" id="areas-title" className="text-display">
          Where we visit
        </Reveal>
        <ul className="mt-7 flex flex-wrap gap-x-7 gap-y-1">
          {areas.map((area, i) => (
            <Reveal as="li" order={i % 3} key={area} className="text-place font-medium">
              {area}
            </Reveal>
          ))}
        </ul>
        <Reveal as="p" order={2} className="mt-6 max-w-[46ch] text-on-dark-soft">
          Outside the valley? Video consultations work anywhere in Nepal.
        </Reveal>
      </div>
    </section>
  );
}

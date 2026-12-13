import Image from "next/image";
import { ImageReveal } from "@/components/motion/image-reveal";
import { Parallax } from "@/components/motion/parallax";
import { Reveal } from "@/components/motion/reveal";
import { ScrubWords } from "@/components/motion/scrub-words";
import { photos } from "@/lib/data/photos";

/** One big statement that lights up as you read, over two photos drifting at different speeds. */
export function Statement() {
  return (
    <section className="overflow-hidden pt-36 pb-30">
      <div className="wrap">
        <ScrubWords
          className="max-w-[28ch] text-statement font-medium"
          text="Care that fits around your family, not the other way round. No queues and no travelling while unwell. A doctor comes home, listens properly, and leaves you with a clear plan."
        />
        <div className="mt-18 grid grid-cols-[5fr_4fr] items-start gap-6 lg:grid-cols-[6fr_3fr_3fr] lg:gap-8">
          <ImageReveal className="aspect-[4/3] rounded-photo">
            <Parallax amount={5} className="size-full">
              <Image src={photos.bedsideCheck.src} alt={photos.bedsideCheck.alt} fill sizes="(min-width: 960px) 50vw, 55vw" className="object-cover" />
            </Parallax>
          </ImageReveal>
          <ImageReveal className="mt-30 aspect-[3/4] rounded-photo lg:mt-45">
            <Parallax amount={10} className="size-full">
              <Image src={photos.holdingHands.src} alt={photos.holdingHands.alt} fill sizes="(min-width: 960px) 25vw, 45vw" className="object-cover" />
            </Parallax>
          </ImageReveal>
          <Reveal as="p" className="mb-2 hidden max-w-[24ch] self-end text-lg text-muted lg:block">
            Most visits are for parents and grandparents. Many are arranged by family living somewhere else.
          </Reveal>
        </div>
      </div>
    </section>
  );
}

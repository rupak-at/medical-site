import Image from "next/image";
import { Parallax } from "@/components/motion/parallax";
import { Reveal } from "@/components/motion/reveal";
import { WhatsAppButton } from "@/components/ui/whatsapp-button";
import { photos } from "@/lib/data/photos";

/** Dark rounded panel with a quiet photo behind: the last ask on every page. */
export function ClosingCta({
  title = "Talk to a real person, today.",
  text = "Send us a message with who needs care and where. We'll take it from there.",
  message,
}: {
  title?: string;
  text?: string;
  message?: string;
}) {
  return (
    <section aria-labelledby="cta-title" className="on-dark relative mx-3 overflow-hidden rounded-panel bg-ink text-white sm:mx-6">
      <Parallax amount={6} className="absolute! inset-0 opacity-35">
        <Image src={photos.namaste.src} alt="" fill sizes="100vw" className="object-cover" />
      </Parallax>
      <div className="wrap relative grid gap-8 py-34 lg:grid-cols-[7fr_4fr] lg:items-end">
        <Reveal as="h2" id="cta-title" className="text-cta">
          {title}
        </Reveal>
        <Reveal order={1}>
          <p className="mb-7 max-w-[36ch] text-lead text-on-dark-soft">{text}</p>
          <WhatsAppButton message={message} />
        </Reveal>
      </div>
    </section>
  );
}

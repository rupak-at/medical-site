import Image from "next/image";
import { WhatsAppButton } from "@/components/ui/whatsapp-button";
import { photos } from "@/lib/data/photos";

/**
 * The approved hero (site-design: don't change without asking). Full-screen valley photo,
 * two-line promise, one WhatsApp action. The entrance is CSS (.hero-line / .hero-image),
 * so it plays before hydration and the LCP image is never hidden.
 */
export function Hero() {
  return (
    <section className="on-dark relative flex h-svh min-h-160 items-end overflow-hidden text-white">
      <Image
        src={photos.heroValley.src}
        alt={photos.heroValley.alt}
        fill
        priority
        sizes="100vw"
        className="hero-image object-cover"
      />
      <div aria-hidden="true" className="absolute inset-0 bg-(image:--scrim-hero)" />
      <div className="wrap relative grid gap-7 pb-18 lg:grid-cols-[7fr_4fr] lg:items-end">
        <h1 className="text-hero">
          <span className="hero-line block">Doctors who</span>
          <span className="hero-line block" style={{ "--i": 1 } as React.CSSProperties}>
            come to you.
          </span>
        </h1>
        <div className="hero-line" style={{ "--i": 2 } as React.CSSProperties}>
          <p className="mb-7 max-w-[34ch] text-lead text-on-dark-soft">
            Home visits, urgent care and nursing across Kathmandu Valley, arranged in one WhatsApp chat.
          </p>
          <WhatsAppButton />
        </div>
      </div>
    </section>
  );
}

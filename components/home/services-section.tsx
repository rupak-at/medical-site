import { ServicesSwap } from "@/components/home/services-swap";
import { Reveal } from "@/components/motion/reveal";
import { services } from "@/lib/data/services";

export function ServicesSection() {
  return (
    <section id="services" aria-labelledby="services-title" className="bg-soft py-section">
      <div className="wrap">
        <Reveal as="h2" id="services-title" className="text-display">
          What we do
        </Reveal>
        <Reveal as="p" order={1} className="mt-5 max-w-[44ch] text-[1.0625rem] text-muted">
          Every visit starts with one WhatsApp message. Not sure which you need? Ask us.
        </Reveal>
        <ServicesSwap services={services} />
      </div>
    </section>
  );
}

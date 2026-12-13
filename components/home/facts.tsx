import { Reveal } from "@/components/motion/reveal";
import { facts } from "@/lib/data/site";

export function Facts() {
  return (
    <section aria-label="Why families choose Neel" className="border-b border-line">
      <ul className="wrap grid sm:grid-cols-2 xl:grid-cols-4">
        {facts.map((fact, i) => (
          <Reveal
            as="li"
            order={i}
            key={fact.title}
            className="py-8 pr-7 xl:[&+&]:border-l xl:[&+&]:border-line xl:[&+&]:pl-7"
          >
            <strong className="block text-[1.3125rem] font-semibold tracking-[-0.02em]">{fact.title}</strong>
            <span className="text-sm text-muted">{fact.text}</span>
          </Reveal>
        ))}
      </ul>
    </section>
  );
}

import { Reveal } from "@/components/motion/reveal";

/** Native details/summary: keyboard and screen-reader friendly with no JavaScript. */
export function Faq({
  items,
  title = "Questions",
  className = "",
}: {
  items: readonly { q: string; a: string }[];
  title?: string;
  className?: string;
}) {
  return (
    <section id="faq" aria-labelledby="faq-title" className={`wrap ${className}`}>
      <div className="grid gap-10 lg:grid-cols-[4fr_7fr]">
        <Reveal as="h2" id="faq-title" className="text-display">
          {title}
        </Reveal>
        <div className="border-t border-line">
          {items.map((item) => (
            <details key={item.q} className="group border-b border-line">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 text-card font-semibold">
                {item.q}
                <span
                  aria-hidden="true"
                  className="relative size-7 flex-none rounded-full border-[1.5px] border-line transition-transform duration-400 ease-enter group-open:rotate-45 before:absolute before:top-1/2 before:left-1/2 before:h-[1.5px] before:w-3 before:-translate-1/2 before:bg-ink after:absolute after:top-1/2 after:left-1/2 after:h-3 after:w-[1.5px] after:-translate-1/2 after:bg-ink"
                />
              </summary>
              <p className="answer mb-6.5 max-w-[60ch] text-muted">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

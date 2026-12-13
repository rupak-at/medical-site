import { Reveal } from "@/components/motion/reveal";

/**
 * Opening block for pages without a photo hero: a large title and one line,
 * set on white below the header. Pages vary what follows it.
 */
export function PageIntro({
  title,
  lead,
  children,
}: {
  title: string;
  lead: string;
  children?: React.ReactNode;
}) {
  return (
    <header className="wrap pt-page-top">
      <h1 className="hero-line max-w-[16ch] text-[clamp(3rem,7vw,6.5rem)] leading-[0.95] tracking-[-0.04em]">
        {title}
      </h1>
      <div className="mt-8 flex flex-wrap items-end justify-between gap-x-12 gap-y-8">
        <Reveal as="p" order={1} className="max-w-[46ch] text-lead text-muted">
          {lead}
        </Reveal>
        {children}
      </div>
    </header>
  );
}

import { PageTransition } from "@/components/motion/page-transition";

/**
 * Outline for a legal page. The text must be written by a lawyer before launch:
 * every section shows a visible placeholder until then.
 */
export function LegalPage({ title, sections }: { title: string; sections: readonly string[] }) {
  const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
  return (
    <PageTransition>
      <div className="wrap grid gap-12 pt-page-top pb-section lg:grid-cols-[4fr_8fr]">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <h1 className="hero-line text-display">{title}</h1>
          <p className="mt-4 text-sm text-muted">Last updated [DATE PLACEHOLDER]</p>
          <nav aria-label="On this page" className="mt-10 hidden lg:block">
            <ol className="grid gap-1.5 text-sm">
              {sections.map((s) => (
                <li key={s}>
                  <a href={`#${slug(s)}`} className="link-grow text-muted hover:text-ink">
                    {s}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        </div>
        <div className="max-w-measure">
          <p role="note" className="border-l-2 border-sun pl-5 text-muted">
            This page is an outline for the demo. Its text must be written by a qualified lawyer for Nepal before
            the site launches.
          </p>
          {sections.map((s, i) => (
            <section key={s} id={slug(s)} aria-labelledby={`${slug(s)}-title`} className="scroll-mt-28 border-b border-line py-10">
              <h2 id={`${slug(s)}-title`} className="text-card">
                <span className="mr-3 text-muted tabular-nums">{i + 1}.</span>
                {s}
              </h2>
              <p className="mt-3 text-muted">[LEGAL TEXT PLACEHOLDER]</p>
            </section>
          ))}
        </div>
      </div>
    </PageTransition>
  );
}

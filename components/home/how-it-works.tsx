import { Container } from "@/components/ui/container";
import { formatNumber } from "@/lib/format";
import type { Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/get-dictionary";

/**
 * A real sequence, so it's an ordered list. The steps sit on one horizon line, like the
 * logo's waterline: horizontal on wide screens, vertical on phones.
 */
export function HowItWorks({ locale, t }: { locale: Locale; t: Dictionary["home"]["steps"] }) {
  return (
    <section aria-labelledby="steps-title" className="bg-rice py-section">
      <Container>
        <h2 id="steps-title" className="text-4xl">
          {t.title}
        </h2>
        <ol className="relative mt-12 grid gap-10 md:grid-cols-3 md:gap-8">
          {/* The line: down the left edge on phones, across the top on wider screens. */}
          <span aria-hidden="true" className="absolute top-2 bottom-2 left-[1.375rem] w-0.5 bg-stone-200 md:top-[1.375rem] md:right-0 md:bottom-auto md:left-0 md:h-0.5 md:w-auto" />
          {t.items.map((step, i) => (
            <li key={step.title} className="relative flex gap-5 md:block">
              <span
                aria-hidden="true"
                className="relative flex size-11 shrink-0 items-center justify-center rounded-pill bg-accent font-heading text-xl text-ink ring-8 ring-rice"
              >
                {formatNumber(locale, i + 1)}
              </span>
              <div className="md:mt-6 md:pr-6">
                <h3 className="text-2xl">{step.title}</h3>
                <p className="mt-2 max-w-[34ch] text-stone-600">{step.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}

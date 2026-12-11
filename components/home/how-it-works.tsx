import { Container } from "@/components/ui/container";
import { localeInfo, type Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/get-dictionary";

/** A real sequence, so it's an ordered list with visible step numbers (Devanagari digits in Nepali). */
export function HowItWorks({ locale, t }: { locale: Locale; t: Dictionary["home"]["steps"] }) {
  const number = new Intl.NumberFormat(localeInfo[locale].htmlLang);
  return (
    <section aria-labelledby="steps-title" className="py-section">
      <Container>
        <h2 id="steps-title" className="text-3xl">
          {t.title}
        </h2>
        <ol className="mt-8 grid gap-8 md:grid-cols-3">
          {t.items.map((step, i) => (
            <li key={step.title} className="flex gap-4 md:flex-col">
              <span
                aria-hidden="true"
                className="flex size-11 shrink-0 items-center justify-center rounded-pill bg-primary font-heading text-xl text-on-primary"
              >
                {number.format(i + 1)}
              </span>
              <div>
                <h3 className="text-xl">{step.title}</h3>
                <p className="mt-2 text-stone-600">{step.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}

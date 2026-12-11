import { Container } from "@/components/ui/container";
import { Notice } from "@/components/ui/notice";
import { PageHeader } from "@/components/ui/page-header";
import { formatNumber } from "@/lib/format";
import type { Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/get-dictionary";

/**
 * Structure for a legal page. Section bodies are placeholders on purpose:
 * the final text must come from a lawyer, not be written by the site's developers.
 */
export function LegalPage({
  locale,
  legal,
  title,
  sections,
}: {
  locale: Locale;
  legal: Dictionary["legal"];
  title: string;
  sections: readonly string[];
}) {
  return (
    <Container className="py-10 md:py-14">
      <div className="max-w-3xl">
        <PageHeader title={title} />
        <Notice title={legal.draft.title} tone="warning" className="mt-8">
          <p>{legal.draft.body}</p>
        </Notice>

        <nav aria-labelledby="contents-title" className="mt-10 rounded-card bg-rice p-5 sm:p-6">
          <h2 id="contents-title" className="text-xl">
            {legal.contents}
          </h2>
          <ol className="mt-3 grid list-none gap-1.5">
            {sections.map((heading, i) => (
              <li key={heading}>
                <a href={`#section-${i + 1}`} className="text-primary underline">
                  {formatNumber(locale, i + 1)}. {heading}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        {sections.map((heading, i) => (
          <section key={heading} id={`section-${i + 1}`} aria-labelledby={`section-${i + 1}-title`} className="mt-10 scroll-mt-6">
            <h2 id={`section-${i + 1}-title`} className="text-2xl">
              {formatNumber(locale, i + 1)}. {heading}
            </h2>
            <p className="mt-3 text-stone-600">{legal.placeholder}</p>
          </section>
        ))}
      </div>
    </Container>
  );
}

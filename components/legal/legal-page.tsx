import { Scale, ShieldCheck } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Notice } from "@/components/ui/notice";
import { PageBanner } from "@/components/ui/page-banner";
import { formatNumber } from "@/lib/format";
import { localePath, type Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/get-dictionary";

/**
 * Structure for a legal page. Section bodies are placeholders on purpose:
 * the final text must come from a lawyer, not be written by the site's developers.
 */
export function LegalPage({
  locale,
  legal,
  common,
  title,
  sections,
  kind,
}: {
  locale: Locale;
  legal: Dictionary["legal"];
  common: Dictionary["common"];
  title: string;
  sections: readonly string[];
  kind: "privacy" | "terms";
}) {
  return (
    <>
      <PageBanner
        trail={[{ label: common.home, href: localePath(locale) }, { label: title }]}
        breadcrumbLabel={common.breadcrumb}
        title={title}
        icon={kind === "privacy" ? ShieldCheck : Scale}
      />
      <Container className="grid gap-8 py-10 md:py-14 lg:grid-cols-[16rem_1fr] lg:items-start">
        <nav aria-labelledby="contents-title" className="rounded-card border border-stone-200 bg-paper p-5 lg:sticky lg:top-6">
          <h2 id="contents-title" className="text-lg">
            {legal.contents}
          </h2>
          <ol className="mt-3 grid list-none gap-1.5 text-sm">
            {sections.map((heading, i) => (
              <li key={heading}>
                <a href={`#section-${i + 1}`} className="text-primary underline">
                  {formatNumber(locale, i + 1)}. {heading}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <div className="min-w-0 rounded-sheet border border-stone-200 bg-paper p-5 shadow-raised sm:p-8">
          <Notice title={legal.draft.title} tone="warning">
            <p>{legal.draft.body}</p>
          </Notice>
          {sections.map((heading, i) => (
            <section
              key={heading}
              id={`section-${i + 1}`}
              aria-labelledby={`section-${i + 1}-title`}
              className="mt-10 max-w-measure scroll-mt-6"
            >
              <h2 id={`section-${i + 1}-title`} className="text-2xl">
                {formatNumber(locale, i + 1)}. {heading}
              </h2>
              <p className="mt-3 text-stone-600">{legal.placeholder}</p>
            </section>
          ))}
        </div>
      </Container>
    </>
  );
}

import type { Metadata } from "next";
import { BadgeCheck } from "lucide-react";
import { Container } from "@/components/ui/container";
import { PageHeader } from "@/components/ui/page-header";
import { formatNumber } from "@/lib/format";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { pageMetadata } from "@/lib/metadata";
import { paths } from "@/lib/navigation";

export async function generateMetadata(): Promise<Metadata> {
  const { locale, t } = await getDictionary();
  return pageMetadata({
    locale,
    path: paths.about,
    title: t.about.metaTitle,
    description: t.about.metaDescription,
    siteName: t.meta.siteName,
  });
}

export default async function AboutPage() {
  const { locale, t } = await getDictionary();
  const a = t.about;

  return (
    <>
      <Container className="py-10 md:py-14">
        <PageHeader title={a.title} lead={a.lead} />

        <section aria-labelledby="why-title" className="mt-12">
          <h2 id="why-title" className="text-3xl">
            {a.why.title}
          </h2>
          {a.why.body.map((para) => (
            <p key={para} className="mt-4 max-w-measure">
              {para}
            </p>
          ))}
        </section>

        <section aria-labelledby="principles-title" className="mt-14">
          <h2 id="principles-title" className="text-3xl">
            {a.principles.title}
          </h2>
          <ul className="mt-8 grid gap-6 sm:grid-cols-2">
            {a.principles.items.map((item) => (
              <li key={item.title} className="border-l-4 border-accent pl-5">
                <h3 className="text-xl">{item.title}</h3>
                <p className="mt-2 text-stone-600">{item.body}</p>
              </li>
            ))}
          </ul>
        </section>
      </Container>

      {/* Linked from the footer, home page and every doctor profile. */}
      <section id="how-we-verify" aria-labelledby="verify-title" className="scroll-mt-6 bg-secondary-tint py-section">
        <Container>
          <h2 id="verify-title" className="flex items-center gap-3 text-3xl">
            <BadgeCheck aria-hidden="true" className="size-8 shrink-0 text-secondary" strokeWidth={1.75} />
            {a.verify.title}
          </h2>
          <p className="mt-4 max-w-measure text-lg">{a.verify.lead}</p>
          <ol className="mt-8 grid gap-6 md:grid-cols-2">
            {a.verify.steps.map((step, i) => (
              <li key={step.title} className="flex gap-4 rounded-card bg-paper p-5 sm:p-6">
                <span
                  aria-hidden="true"
                  className="flex size-10 shrink-0 items-center justify-center rounded-pill bg-secondary font-heading text-lg text-paper"
                >
                  {formatNumber(locale, i + 1)}
                </span>
                <div>
                  <h3 className="text-xl">{step.title}</h3>
                  <p className="mt-2 text-stone-600">{step.body}</p>
                </div>
              </li>
            ))}
          </ol>
          <p className="mt-8 max-w-measure font-semibold">{a.verify.note}</p>
        </Container>
      </section>

      <Container className="py-section">
        <section aria-labelledby="company-title">
          <h2 id="company-title" className="text-3xl">
            {a.company.title}
          </h2>
          <p className="mt-4 max-w-measure text-stone-600">{a.company.body}</p>
        </section>
      </Container>
    </>
  );
}

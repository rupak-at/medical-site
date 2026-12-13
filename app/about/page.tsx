import type { Metadata } from "next";
import Image from "next/image";
import { BadgeCheck, Building, HeartHandshake, Languages, LockKeyhole, ReceiptText, type LucideIcon } from "lucide-react";
import { Container } from "@/components/ui/container";
import { PageBanner } from "@/components/ui/page-banner";
import { formatNumber } from "@/lib/format";
import { localePath } from "@/lib/i18n/config";
import doctorClinic from "@/public/images/doctor-clinic.webp";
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

/** One icon per promise, in the dictionary's order. */
const principleIcons: readonly LucideIcon[] = [BadgeCheck, ReceiptText, Languages, LockKeyhole];

export default async function AboutPage() {
  const { locale, t } = await getDictionary();
  const a = t.about;

  return (
    <>
      <PageBanner
        trail={[{ label: t.common.home, href: localePath(locale) }, { label: t.nav.about }]}
        breadcrumbLabel={t.common.breadcrumb}
        title={a.title}
        lead={a.lead}
        icon={HeartHandshake}
      />

      <Container className="grid items-center gap-10 py-section md:grid-cols-[2fr_3fr] lg:gap-16">
        <Image
          src={doctorClinic}
          alt={a.photoAlt}
          sizes="(min-width: 768px) 40vw, 100vw"
          className="aspect-4/5 w-full max-w-sm rounded-sheet object-cover shadow-raised md:max-w-none"
        />
        <section aria-labelledby="why-title">
          <h2 id="why-title" className="text-4xl">
            {a.why.title}
          </h2>
          {a.why.body.map((para) => (
            <p key={para} className="mt-4 max-w-measure text-lg">
              {para}
            </p>
          ))}
        </section>
      </Container>

      <section aria-labelledby="principles-title" className="bg-neel-25 py-section">
        <Container>
          <h2 id="principles-title" className="text-4xl">
            {a.principles.title}
          </h2>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {a.principles.items.map((item, i) => {
              const Icon = principleIcons[i] ?? BadgeCheck;
              return (
                <li key={item.title} className="rounded-card border border-stone-200 bg-paper p-6 shadow-raised">
                  <span className="flex size-12 items-center justify-center rounded-pill bg-neel-50 text-primary">
                    <Icon aria-hidden="true" className="size-6" strokeWidth={1.75} />
                  </span>
                  <h3 className="mt-4 text-xl">{item.title}</h3>
                  <p className="mt-2 text-stone-600">{item.body}</p>
                </li>
              );
            })}
          </ul>
        </Container>
      </section>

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
              <li key={step.title} className="flex gap-4 rounded-card bg-paper p-5 shadow-raised sm:p-6">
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
        <section
          aria-labelledby="company-title"
          className="flex flex-col gap-4 rounded-sheet border border-dashed border-stone-500 p-6 sm:flex-row sm:items-center sm:p-8"
        >
          <Building aria-hidden="true" className="size-10 shrink-0 text-stone-500" strokeWidth={1.5} />
          <div>
            <h2 id="company-title" className="text-2xl">
              {a.company.title}
            </h2>
            <p className="mt-2 text-stone-600">{a.company.body}</p>
          </div>
        </section>
      </Container>
    </>
  );
}

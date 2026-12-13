import type { Metadata } from "next";
import { Clock, Info, Mail, MessagesSquare, Phone, Siren } from "lucide-react";
import { CallbackForm } from "@/components/forms/callback-form";
import { siteContact, telHref } from "@/lib/data/contact";
import { Container } from "@/components/ui/container";
import { Notice } from "@/components/ui/notice";
import { PageBanner } from "@/components/ui/page-banner";
import { localePath } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { pageMetadata } from "@/lib/metadata";
import { paths } from "@/lib/navigation";

export async function generateMetadata(): Promise<Metadata> {
  const { locale, t } = await getDictionary();
  return pageMetadata({
    locale,
    path: paths.contact,
    title: t.contact.metaTitle,
    description: t.contact.metaDescription,
    siteName: t.meta.siteName,
  });
}

export default async function ContactPage() {
  const { locale, t } = await getDictionary();
  const c = t.contact;
  const ways = [
    { icon: Phone, label: c.ways.phone, value: siteContact.phone, href: telHref(siteContact.phone), tone: "bg-neel-50 text-primary" },
    { icon: Mail, label: c.ways.email, value: siteContact.email, href: `mailto:${siteContact.email}`, tone: "bg-neem-50 text-secondary" },
    { icon: Clock, label: c.ways.hours, value: c.ways.hoursValue, tone: "bg-accent-tint text-ink" },
  ];

  return (
    <>
      <PageBanner
        trail={[{ label: t.common.home, href: localePath(locale) }, { label: t.nav.contact }]}
        breadcrumbLabel={t.common.breadcrumb}
        title={c.title}
        lead={c.lead}
        icon={MessagesSquare}
      />

      <Container className="py-10 md:py-14">
        <section aria-labelledby="ways-title">
          <h2 id="ways-title" className="sr-only">
            {c.ways.title}
          </h2>
          <ul className="grid gap-4 md:grid-cols-3">
            {ways.map(({ icon: Icon, label, value, href, tone }) => (
              <li key={label} className="flex items-center gap-4 rounded-card border border-stone-200 bg-paper p-5 shadow-raised">
                <span className={`flex size-12 shrink-0 items-center justify-center rounded-pill ${tone}`}>
                  <Icon aria-hidden="true" className="size-6" strokeWidth={1.75} />
                </span>
                <p className="min-w-0">
                  <span className="block text-sm text-stone-600">{label}</span>
                  {href ? (
                    <a href={href} className="font-semibold break-words text-primary underline">
                      {value}
                    </a>
                  ) : (
                    <span className="font-semibold">{value}</span>
                  )}
                </p>
              </li>
            ))}
          </ul>
        </section>

        <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_20rem] lg:items-start">
          {/* Linked as #callback from the home page, header help and empty search results. */}
          <section
            id="callback"
            aria-labelledby="callback-title"
            className="scroll-mt-6 rounded-sheet border border-stone-200 bg-paper p-5 shadow-raised sm:p-8"
          >
            <h2 id="callback-title" className="text-3xl">
              {c.callback.title}
            </h2>
            <p className="mt-3 max-w-measure text-stone-600">{c.callback.lead}</p>
            <Notice title={t.forms.preview.title} tone="warning" className="mt-6">
              <p>{t.forms.preview.body}</p>
            </Notice>
            <div className="mt-8 max-w-2xl">
              <CallbackForm
                defaultLanguage={locale}
                privacyHref={localePath(locale, paths.privacy)}
                t={{ contact: c, forms: t.forms, consentLink: t.book.consentLink }}
              />
            </div>
          </section>

          <aside className="grid gap-4" aria-label={c.ways.title}>
            <p className="flex gap-3 rounded-card bg-neel-25 p-5">
              <Info aria-hidden="true" className="mt-0.5 size-6 shrink-0 text-primary" />
              <span>{c.notMedical}</span>
            </p>
            <p className="flex gap-3 rounded-card bg-error-bg p-5">
              <Siren aria-hidden="true" className="mt-0.5 size-6 shrink-0 text-error" />
              <span>
                {t.emergency.before} <strong>{t.emergency.number}</strong> {t.emergency.after} {t.emergency.notService}
              </span>
            </p>
          </aside>
        </div>
      </Container>
    </>
  );
}

import type { Metadata } from "next";
import { Clock, Mail, Phone } from "lucide-react";
import { CallbackForm } from "@/components/forms/callback-form";
import { siteContact, telHref } from "@/lib/data/contact";
import { Container } from "@/components/ui/container";
import { Notice } from "@/components/ui/notice";
import { PageHeader } from "@/components/ui/page-header";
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
    { icon: Phone, label: c.ways.phone, value: siteContact.phone, href: telHref(siteContact.phone) },
    { icon: Mail, label: c.ways.email, value: siteContact.email, href: `mailto:${siteContact.email}` },
    { icon: Clock, label: c.ways.hours, value: c.ways.hoursValue },
  ];

  return (
    <Container className="py-10 md:py-14">
      <PageHeader title={c.title} lead={c.lead} />
      <p className="mt-4 max-w-measure text-stone-600">{c.notMedical}</p>

      <div className="mt-10 grid gap-12 lg:grid-cols-[1fr_20rem] lg:items-start">
        {/* Linked as #callback from the home page, header help and empty search results. */}
        <section id="callback" aria-labelledby="callback-title" className="scroll-mt-6">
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

        <aside aria-labelledby="ways-title" className="rounded-sheet bg-rice p-6">
          <h2 id="ways-title" className="text-xl">
            {c.ways.title}
          </h2>
          <dl className="mt-4 grid gap-4">
            {ways.map(({ icon: Icon, label, value, href }) => (
              <div key={label}>
                <dt className="flex items-center gap-2 text-sm text-stone-600">
                  <Icon aria-hidden="true" className="size-5 shrink-0 text-primary" />
                  {label}
                </dt>
                <dd className="mt-0.5 pl-7 font-semibold">
                  {href ? (
                    <a href={href} className="text-primary underline">
                      {value}
                    </a>
                  ) : (
                    value
                  )}
                </dd>
              </div>
            ))}
          </dl>
        </aside>
      </div>
    </Container>
  );
}

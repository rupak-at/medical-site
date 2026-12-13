import type { Metadata } from "next";
import { LegalPage } from "@/components/legal/legal-page";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { pageMetadata } from "@/lib/metadata";
import { paths } from "@/lib/navigation";

export async function generateMetadata(): Promise<Metadata> {
  const { locale, t } = await getDictionary();
  return pageMetadata({
    locale,
    path: paths.terms,
    title: t.legal.terms.metaTitle,
    description: t.legal.terms.metaDescription,
    siteName: t.meta.siteName,
  });
}

export default async function TermsPage() {
  const { locale, t } = await getDictionary();
  return <LegalPage locale={locale} legal={t.legal} common={t.common} kind="terms" title={t.legal.terms.title} sections={t.legal.terms.sections} />;
}

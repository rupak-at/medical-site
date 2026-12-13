import type { Metadata } from "next";
import { LegalPage } from "@/components/legal/legal-page";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { pageMetadata } from "@/lib/metadata";
import { paths } from "@/lib/navigation";

export async function generateMetadata(): Promise<Metadata> {
  const { locale, t } = await getDictionary();
  return pageMetadata({
    locale,
    path: paths.privacy,
    title: t.legal.privacy.metaTitle,
    description: t.legal.privacy.metaDescription,
    siteName: t.meta.siteName,
  });
}

export default async function PrivacyPage() {
  const { locale, t } = await getDictionary();
  return <LegalPage locale={locale} legal={t.legal} common={t.common} kind="privacy" title={t.legal.privacy.title} sections={t.legal.privacy.sections} />;
}

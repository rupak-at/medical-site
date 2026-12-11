import type { Metadata } from "next";
import {
  Anek_Devanagari,
  Anek_Latin,
  Noto_Sans,
  Noto_Sans_Devanagari,
} from "next/font/google";
import "../globals.css";
import { EmergencyNotice } from "@/components/layout/emergency-notice";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { localeInfo, locales } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { siteUrl } from "@/lib/metadata";

// Headings: Anek (Ek Type), using the width axis for a semi-condensed cut.
const anekLatin = Anek_Latin({
  variable: "--font-anek-latin",
  subsets: ["latin"],
  axes: ["wdth"],
});

// Body: Noto Sans, chosen for legibility on low-end phones.
const notoSans = Noto_Sans({
  variable: "--font-noto-sans",
  subsets: ["latin"],
});

// Nepali (Devanagari) companions. Not preloaded: browsers fetch them only when
// Devanagari text is on the page.
const anekDevanagari = Anek_Devanagari({
  variable: "--font-anek-devanagari",
  subsets: ["devanagari"],
  axes: ["wdth"],
  preload: false,
});

const notoSansDevanagari = Noto_Sans_Devanagari({
  variable: "--font-noto-sans-devanagari",
  subsets: ["devanagari"],
  preload: false,
});

export async function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getDictionary();
  return {
    metadataBase: siteUrl,
    title: { default: t.meta.defaultTitle, template: `%s · ${t.meta.siteName}` },
    description: t.meta.description,
    applicationName: t.meta.siteName,
  };
}

export default async function RootLayout({ children }: LayoutProps<"/[lang]">) {
  const { locale, t } = await getDictionary();

  return (
    <html
      lang={localeInfo[locale].htmlLang}
      className={`${anekLatin.variable} ${notoSans.variable} ${anekDevanagari.variable} ${notoSansDevanagari.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <a
          href="#main"
          className="sr-only z-50 rounded-control bg-primary px-4 py-3 font-semibold text-on-primary focus:not-sr-only focus:absolute focus:top-2 focus:left-2"
        >
          {t.common.skipToContent}
        </a>
        <EmergencyNotice t={t.emergency} />
        <SiteHeader locale={locale} t={t} />
        <main id="main" className="flex-1">
          {children}
        </main>
        <SiteFooter locale={locale} t={t} />
      </body>
    </html>
  );
}

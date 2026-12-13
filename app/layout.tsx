import type { Metadata } from "next";
import { Anek_Latin, Noto_Sans } from "next/font/google";
import "./globals.css";
import { EmergencyNotice } from "@/components/layout/emergency-notice";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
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

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getDictionary();
  return {
    metadataBase: siteUrl,
    title: { default: t.meta.defaultTitle, template: `%s · ${t.meta.siteName}` },
    description: t.meta.description,
    applicationName: t.meta.siteName,
  };
}

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const { locale, t } = await getDictionary();

  return (
    <html
      lang="en"
      className={`${anekLatin.variable} ${notoSans.variable} h-full antialiased`}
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

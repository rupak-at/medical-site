import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { EmergencyBar } from "@/components/layout/emergency-bar";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { SmoothScroll } from "@/components/motion/smooth-scroll";
import { siteName, siteUrl } from "@/lib/metadata";

// One rounded, open family for everything (site-design: Decisions).
const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: siteUrl,
  title: { default: `${siteName}: doctors who come to you`, template: `%s · ${siteName}` },
  description:
    "Home doctor visits, urgent care, nursing and lab tests across Kathmandu Valley, arranged in one WhatsApp chat.",
  applicationName: siteName,
};

export const viewport: Viewport = {
  themeColor: "#0b1630",
};

/* Without JavaScript nothing animates in, so everything Motion would reveal is shown. */
const noScriptStyles = `[data-reveal],[data-reveal-image]{opacity:1!important;transform:none!important}[data-reveal-cover]{display:none!important}`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${jakarta.variable} antialiased`}>
      <head>
        <noscript>
          <style>{noScriptStyles}</style>
        </noscript>
      </head>
      <body className="flex min-h-dvh flex-col">
        <a
          href="#main"
          className="sr-only z-60 rounded-button bg-ink px-4 py-3 font-semibold text-white focus:not-sr-only focus:fixed focus:top-2 focus:left-2"
        >
          Skip to content
        </a>
        <SmoothScroll>
          <EmergencyBar />
          <div className="sticky top-0 z-40 h-0">
            <SiteHeader />
          </div>
          <main id="main" className="flex-1">
            {children}
          </main>
          <SiteFooter />
        </SmoothScroll>
      </body>
    </html>
  );
}

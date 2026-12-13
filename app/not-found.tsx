import type { Metadata } from "next";
import Link from "next/link";
import { WhatsAppButton } from "@/components/ui/whatsapp-button";
import { paths } from "@/lib/navigation";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <div className="wrap flex min-h-[80svh] flex-col justify-center pt-page-top pb-section">
      <h1 className="hero-line max-w-[14ch] text-[clamp(3rem,7vw,6.5rem)] leading-[0.95] tracking-[-0.04em]">
        We couldn&apos;t find that page
      </h1>
      <p className="mt-6 max-w-[40ch] text-lead text-muted">The link may be old or mistyped.</p>
      <div className="mt-10 flex flex-wrap items-center gap-6">
        <Link
          href={paths.home}
          className="inline-flex min-h-13 items-center rounded-button bg-ink px-6 text-button font-semibold text-white transition-[scale] active:scale-98"
        >
          Go to the home page
        </Link>
        <WhatsAppButton variant="outline">Ask us on WhatsApp</WhatsAppButton>
      </div>
    </div>
  );
}

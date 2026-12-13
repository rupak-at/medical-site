import type { Metadata } from "next";
import { LegalPage } from "@/components/legal/legal-page";
import { pageMetadata } from "@/lib/metadata";
import { paths } from "@/lib/navigation";

export const metadata: Metadata = pageMetadata({
  path: paths.terms,
  title: "Terms of use",
  description: "The terms for using Neel's website and arranging care through WhatsApp.",
});

const sections = [
  "About Neel",
  "Not an emergency service",
  "Not medical advice",
  "Arranging visits on WhatsApp",
  "Fees and cancellations",
  "Your responsibilities",
  "Our responsibilities and limits",
  "Governing law",
  "Changes to these terms",
  "How to contact us",
] as const;

export default function TermsPage() {
  return <LegalPage title="Terms of use" sections={sections} />;
}

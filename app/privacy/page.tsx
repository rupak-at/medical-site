import type { Metadata } from "next";
import { LegalPage } from "@/components/legal/legal-page";
import { pageMetadata } from "@/lib/metadata";
import { paths } from "@/lib/navigation";

export const metadata: Metadata = pageMetadata({
  path: paths.privacy,
  title: "Privacy policy",
  description: "How Neel collects, uses, shares and protects your personal information.",
});

const sections = [
  "Who we are",
  "What information we collect",
  "Messages on WhatsApp",
  "Why we use it",
  "Who we share it with",
  "How long we keep it",
  "How we protect it",
  "Your rights",
  "Arranging care for someone else",
  "Changes to this policy",
  "How to contact us",
] as const;

export default function PrivacyPage() {
  return <LegalPage title="Privacy policy" sections={sections} />;
}

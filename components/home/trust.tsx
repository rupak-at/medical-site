import Link from "next/link";
import { LockKeyhole, ReceiptText, ShieldCheck } from "lucide-react";
import { Container } from "@/components/ui/container";
import { localePath, type Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/get-dictionary";
import { paths } from "@/lib/navigation";

export function Trust({ locale, t }: { locale: Locale; t: Dictionary["home"]["trust"] }) {
  const items = [
    { icon: ShieldCheck, copy: t.verified, link: { href: paths.howWeVerify, label: t.verified.link } },
    { icon: ReceiptText, copy: t.fees, link: null },
    { icon: LockKeyhole, copy: t.privacy, link: { href: paths.privacy, label: t.privacy.link } },
  ];

  return (
    <section aria-labelledby="trust-title" className="bg-rice py-section">
      <Container>
        <h2 id="trust-title" className="text-3xl">
          {t.title}
        </h2>
        <ul className="mt-8 grid gap-10 md:grid-cols-3">
          {items.map(({ icon: Icon, copy, link }) => (
            <li key={copy.title}>
              <span className="flex size-12 items-center justify-center rounded-card bg-accent-tint">
                <Icon aria-hidden="true" className="size-6 text-primary" strokeWidth={1.75} />
              </span>
              <h3 className="mt-4 text-xl">{copy.title}</h3>
              <p className="mt-2 text-stone-600">{copy.body}</p>
              {link && (
                <p className="mt-3">
                  <Link href={localePath(locale, link.href)} className="font-semibold text-primary underline">
                    {link.label}
                  </Link>
                </p>
              )}
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

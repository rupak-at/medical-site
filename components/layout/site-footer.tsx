import Link from "next/link";
import { Phone } from "lucide-react";
import { Logo } from "@/components/logo";
import { Container } from "@/components/ui/container";
import { localePath, type Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/get-dictionary";
import { paths } from "@/lib/navigation";

export function SiteFooter({ locale, t }: { locale: Locale; t: Dictionary }) {
  const href = (path: string) => localePath(locale, path);
  const groups = [
    {
      heading: t.footer.careHeading,
      links: [
        { href: href(paths.doctors), label: t.nav.doctors },
        { href: href(paths.services), label: t.nav.services },
        { href: href(paths.book), label: t.footer.book },
      ],
    },
    {
      heading: t.footer.companyHeading,
      links: [
        { href: href(paths.about), label: t.nav.about },
        { href: href(paths.howWeVerify), label: t.footer.howWeVerify },
        { href: href(paths.contact), label: t.nav.contact },
      ],
    },
    {
      heading: t.footer.legalHeading,
      links: [
        { href: href(paths.privacy), label: t.footer.privacy },
        { href: href(paths.terms), label: t.footer.terms },
      ],
    },
  ];

  return (
    <footer className="mt-auto bg-neel-900 text-paper">
      <Container className="grid gap-10 py-12 md:grid-cols-[1.4fr_2fr]">
        <div className="max-w-sm">
          <Logo href={href(paths.home)} label={t.common.homeLabel} reversed height={36} />
          <p className="mt-4 text-sm">{t.footer.tagline}</p>
          <p className="mt-6 flex items-start gap-2 text-sm">
            <Phone aria-hidden="true" className="mt-1 size-4 shrink-0 text-haldi-300" />
            <span>
              {t.emergency.before}{" "}
              <a href="tel:102" className="font-semibold text-haldi-300 underline">
                {t.emergency.number}
              </a>{" "}
              {t.emergency.after}
            </span>
          </p>
        </div>

        <nav aria-label={t.common.footerNav} className="grid gap-8 sm:grid-cols-3">
          {groups.map((group) => (
            <div key={group.heading}>
              <h2 className="font-heading text-lg text-haldi-300">{group.heading}</h2>
              <ul className="mt-3 space-y-1">
                {group.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="inline-flex min-h-tap items-center text-paper underline-offset-4 hover:underline"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
      </Container>

      <div className="border-t border-paper/15">
        <Container className="flex flex-col gap-2 py-6 text-sm sm:flex-row sm:justify-between sm:gap-8">
          <p className="max-w-measure">{t.footer.disclaimer}</p>
          <p className="shrink-0">{t.footer.copyright}</p>
        </Container>
      </div>
    </footer>
  );
}

import Link from "next/link";
import { Logo } from "@/components/brand/logo";
import { emergencyNumber, siteContact, telHref } from "@/lib/data/contact";
import { services } from "@/lib/data/services";
import { disclaimer } from "@/lib/data/site";
import { paths } from "@/lib/navigation";
import { whatsappHref } from "@/lib/whatsapp";

const columns = [
  {
    title: "Care",
    links: services.slice(0, 4).map((s) => ({ label: s.title, href: `${paths.services}#${s.slug}` })),
  },
  {
    title: "Neel",
    links: [
      { label: "Doctors", href: paths.doctors },
      { label: "About", href: paths.about },
      { label: "Contact", href: paths.contact },
      { label: "Privacy", href: paths.privacy },
      { label: "Terms", href: paths.terms },
    ],
  },
] as const;

export function SiteFooter() {
  return (
    <footer className="pt-24 pb-10 text-sm text-muted">
      <div className="wrap">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[4fr_2fr_2fr_3fr]">
          <div>
            <Link href={paths.home} className="text-ink">
              <Logo />
              <span className="sr-only">, home</span>
            </Link>
            <p className="mt-4 max-w-[30ch]">Doctors, nurses and tests at home across Kathmandu Valley.</p>
          </div>
          {columns.map((column) => (
            <div key={column.title}>
              <h2 className="mb-3.5 text-xs font-semibold text-ink">{column.title}</h2>
              <ul className="grid gap-2.5">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <Link href={link.href} className="link-grow hover:text-ink">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <div>
            <h2 className="mb-3.5 text-xs font-semibold text-ink">Talk to us</h2>
            <ul className="grid gap-2.5 tabular-nums">
              <li>
                <a href={whatsappHref()} target="_blank" rel="noopener noreferrer" className="link-grow hover:text-ink">
                  WhatsApp<span className="sr-only"> (opens in a new tab)</span>
                </a>
              </li>
              <li>
                <a href={telHref(siteContact.phone)} className="link-grow hover:text-ink">
                  {siteContact.phone}
                </a>
              </li>
              <li>
                <a href={`mailto:${siteContact.email}`} className="link-grow hover:text-ink">
                  {siteContact.email}
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-18 flex flex-wrap justify-between gap-x-10 gap-y-3 border-t border-line pt-6 text-xs">
          <p className="max-w-[70ch]">
            In a life-threatening emergency, call{" "}
            <a href={`tel:${emergencyNumber}`} className="font-semibold text-ink underline underline-offset-2">
              {emergencyNumber}
            </a>{" "}
            for an ambulance. Neel&apos;s home visits are not an ambulance service. {disclaimer}
          </p>
          <p>Demo site: sample content, contact details and doctors. Photos: Pexels.</p>
        </div>
      </div>
    </footer>
  );
}

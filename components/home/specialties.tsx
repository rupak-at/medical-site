import Link from "next/link";
import { specialtyIcons } from "@/components/home/specialty-icon";
import { Container } from "@/components/ui/container";
import { specialties } from "@/lib/data/directory";
import { localePath, type Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/get-dictionary";
import { paths } from "@/lib/navigation";

export function Specialties({ locale, t }: { locale: Locale; t: Dictionary["home"]["specialties"] }) {
  const doctorsPath = localePath(locale, paths.doctors);
  return (
    <section aria-labelledby="specialties-title" className="py-section">
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 id="specialties-title" className="text-4xl">
              {t.title}
            </h2>
            <p className="mt-3 max-w-[60ch] text-stone-600">{t.lead}</p>
          </div>
          <Link href={doctorsPath} className="font-semibold text-primary underline">
            {t.all}
          </Link>
        </div>
        <ul className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {specialties.map((sp) => {
            const Icon = specialtyIcons[sp.slug];
            return (
              <li key={sp.slug}>
                <Link
                  href={`${doctorsPath}?specialty=${sp.slug}`}
                  className="flex h-full flex-col items-center gap-3 rounded-card border border-stone-200 bg-paper px-3 py-6 text-center text-ink no-underline transition-colors duration-(--duration-quick) hover:border-primary hover:bg-neel-25"
                >
                  <span className="flex size-14 items-center justify-center rounded-pill bg-neel-50 text-primary">
                    <Icon aria-hidden="true" className="size-7" strokeWidth={1.75} />
                  </span>
                  <span className="text-sm font-semibold">{sp.label[locale]}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}

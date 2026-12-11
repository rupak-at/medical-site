import type { Metadata } from "next";
import Link from "next/link";
import { Building2, CircleOff, PhoneCall, UsersRound, Video, type LucideIcon } from "lucide-react";
import { Container } from "@/components/ui/container";
import { PageHeader } from "@/components/ui/page-header";
import { specialties } from "@/lib/data/directory";
import { localePath } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { pageMetadata } from "@/lib/metadata";
import { paths } from "@/lib/navigation";

export async function generateMetadata(): Promise<Metadata> {
  const { locale, t } = await getDictionary();
  return pageMetadata({
    locale,
    path: paths.services,
    title: t.services.metaTitle,
    description: t.services.metaDescription,
    siteName: t.meta.siteName,
  });
}

/** Icon and destination for each service, keyed by the dictionary item's `key`. */
const serviceLinks: Record<string, { icon: LucideIcon; path: string }> = {
  clinic: { icon: Building2, path: `${paths.doctors}?mode=clinic` },
  video: { icon: Video, path: `${paths.doctors}?mode=video` },
  family: { icon: UsersRound, path: paths.book },
  callback: { icon: PhoneCall, path: paths.callback },
};

export default async function ServicesPage() {
  const { locale, t } = await getDictionary();
  const s = t.services;

  return (
    <>
      <Container className="py-10 md:py-14">
        <PageHeader title={s.title} lead={s.lead} />

        <ul className="mt-10 grid gap-4 md:grid-cols-2">
          {s.items.map((item) => {
            const { icon: Icon, path } = serviceLinks[item.key];
            return (
              <li key={item.key} className="flex flex-col rounded-card border border-stone-200 bg-paper p-6 sm:p-8">
                <Icon aria-hidden="true" className="size-8 text-primary" strokeWidth={1.75} />
                <h2 className="mt-4 text-2xl">{item.title}</h2>
                <p className="mt-2 max-w-measure text-stone-600">{item.body}</p>
                <p className="mt-auto pt-6">
                  <Link href={localePath(locale, path)} className="font-semibold text-primary underline">
                    {item.cta}
                  </Link>
                </p>
              </li>
            );
          })}
        </ul>
      </Container>

      <section aria-labelledby="specialties-title" className="bg-rice py-section">
        <Container>
          <h2 id="specialties-title" className="text-3xl">
            {s.specialtiesTitle}
          </h2>
          <p className="mt-3 max-w-measure text-stone-600">{s.specialtiesLead}</p>
          <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {specialties.map((sp) => (
              <li key={sp.slug}>
                <Link
                  href={`${localePath(locale, paths.doctors)}?specialty=${sp.slug}`}
                  className="flex min-h-tap items-center rounded-control border border-stone-200 bg-paper px-4 py-3 font-semibold text-ink no-underline transition-colors duration-[var(--duration-quick)] hover:border-primary hover:text-primary"
                >
                  {sp.label[locale]}
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <Container className="py-section">
        <section aria-labelledby="not-covered-title" className="rounded-sheet border border-stone-200 p-6 sm:p-8">
          <h2 id="not-covered-title" className="flex items-center gap-3 text-2xl">
            <CircleOff aria-hidden="true" className="size-7 text-stone-500" strokeWidth={1.75} />
            {s.notCovered.title}
          </h2>
          <ul className="mt-5 grid list-disc gap-2 pl-6 marker:text-stone-500">
            {s.notCovered.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>
      </Container>
    </>
  );
}

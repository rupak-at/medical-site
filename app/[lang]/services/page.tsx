import type { Metadata } from "next";
import { Building2, CircleOff, HeartPulse, PhoneCall, Stethoscope, UsersRound, Video, type LucideIcon } from "lucide-react";
import { Specialties } from "@/components/home/specialties";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { PageBanner } from "@/components/ui/page-banner";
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

/** Icon, colour and destination for each service, keyed by the dictionary item's `key`. */
const serviceLinks: Record<string, { icon: LucideIcon; path: string; tone: string }> = {
  clinic: { icon: Building2, path: `${paths.doctors}?mode=clinic`, tone: "bg-neel-50 text-primary" },
  video: { icon: Video, path: `${paths.doctors}?mode=video`, tone: "bg-neem-50 text-secondary" },
  family: { icon: UsersRound, path: paths.book, tone: "bg-accent-tint text-ink" },
  callback: { icon: PhoneCall, path: paths.callback, tone: "bg-neel-50 text-primary" },
};

export default async function ServicesPage() {
  const { locale, t } = await getDictionary();
  const s = t.services;

  return (
    <>
      <PageBanner
        trail={[{ label: t.common.home, href: localePath(locale) }, { label: t.nav.services }]}
        breadcrumbLabel={t.common.breadcrumb}
        title={s.title}
        lead={s.lead}
        icon={HeartPulse}
      />

      <Container className="py-10 md:py-14">
        <ul className="grid gap-4 md:grid-cols-2">
          {s.items.map((item) => {
            const { icon: Icon, path, tone } = serviceLinks[item.key];
            return (
              <li
                key={item.key}
                className="flex flex-col rounded-card border border-stone-200 bg-paper p-6 shadow-raised sm:flex-row sm:gap-5 sm:p-7"
              >
                <span className={`flex size-14 shrink-0 items-center justify-center rounded-pill ${tone}`}>
                  <Icon aria-hidden="true" className="size-7" strokeWidth={1.75} />
                </span>
                <div className="mt-4 flex flex-1 flex-col sm:mt-0">
                  <h2 className="text-2xl">{item.title}</h2>
                  <p className="mt-2 text-stone-600">{item.body}</p>
                  <p className="mt-auto pt-5">
                    <ButtonLink href={localePath(locale, path)} variant="secondary">
                      {item.cta}
                    </ButtonLink>
                  </p>
                </div>
              </li>
            );
          })}
        </ul>
      </Container>

      <div className="bg-neel-25">
        <Specialties
          locale={locale}
          t={{ title: s.specialtiesTitle, lead: s.specialtiesLead, all: t.home.specialties.all }}
        />
      </div>

      <Container className="grid gap-6 py-section lg:grid-cols-2">
        <section
          aria-labelledby="join-title"
          className="flex flex-col rounded-sheet bg-primary p-6 text-on-primary sm:p-8"
        >
          <h2 id="join-title" className="flex items-center gap-3 text-2xl text-on-primary">
            <Stethoscope aria-hidden="true" className="size-7" strokeWidth={1.75} />
            {s.join.title}
          </h2>
          <p className="mt-3 max-w-measure">{s.join.body}</p>
          <p className="mt-auto pt-6">
            <ButtonLink href={localePath(locale, paths.contact)} variant="accent">
              {s.join.cta}
            </ButtonLink>
          </p>
        </section>
        <section aria-labelledby="not-covered-title" className="rounded-sheet border border-stone-200 bg-rice p-6 sm:p-8">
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

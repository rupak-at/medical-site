import Form from "next/form";
import Image from "next/image";
import Link from "next/link";
import { BadgeCheck, ReceiptText, Search, Video } from "lucide-react";
import heroDoctor from "@/public/images/hero-doctor.webp";
import { buttonClasses } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { controlClasses } from "@/components/ui/field";
import { cities, concerns, specialties } from "@/lib/data/directory";
import { localePath, type Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/get-dictionary";
import { paths } from "@/lib/navigation";

const fieldLabel = "text-sm font-semibold text-stone-600";

/** Small floating card beside the hero photo, naming a real feature (no invented numbers). */
function FloatingNote({ icon: Icon, text, className }: { icon: typeof Video; text: string; className: string }) {
  return (
    <p
      className={`absolute hidden items-center gap-3 rounded-card sm:flex bg-paper py-3 pr-5 pl-3 text-sm font-semibold text-ink shadow-overlay ${className}`}
    >
      <span className="flex size-9 items-center justify-center rounded-pill bg-neel-50 text-primary">
        <Icon aria-hidden="true" className="size-5" />
      </span>
      {text}
    </p>
  );
}

export function Hero({ locale, t }: { locale: Locale; t: Dictionary["home"] }) {
  const s = t.search;
  const doctorsPath = localePath(locale, paths.doctors);

  return (
    <section aria-labelledby="hero-title" className="overflow-hidden bg-neel-25">
      <Container className="grid items-center gap-12 pt-10 pb-28 md:pt-14 lg:grid-cols-[1.15fr_0.85fr] lg:gap-10 lg:pb-32">
        <div>
          <p className="inline-flex items-center gap-2 rounded-pill bg-paper px-3.5 py-1.5 text-sm font-semibold text-secondary shadow-raised">
            <BadgeCheck aria-hidden="true" className="size-4.5" />
            {t.hero.badge}
          </p>
          <h1 id="hero-title" className="mt-5 max-w-[16ch] text-5xl text-ink">
            {t.hero.title}
          </h1>
          <p className="mt-5 max-w-[48ch] text-lg text-stone-600">{t.hero.lead}</p>

          {/* GET form: works without JavaScript; next/form adds client-side navigation when available. */}
          <Form
            action={doctorsPath}
            role="search"
            aria-labelledby="search-title"
            className="mt-8 grid gap-3 rounded-sheet bg-paper p-4 shadow-overlay sm:grid-cols-[1fr_1fr_auto] sm:items-end sm:p-5"
          >
            <h2 id="search-title" className="sr-only">
              {s.heading}
            </h2>
            <div>
              <label htmlFor="hero-specialty" className={fieldLabel}>
                {s.specialtyLabel}
              </label>
              <select id="hero-specialty" name="specialty" defaultValue="" className={controlClasses}>
                <option value="">{s.specialtyAny}</option>
                {specialties.map((sp) => (
                  <option key={sp.slug} value={sp.slug}>
                    {sp.label[locale]}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="hero-city" className={fieldLabel}>
                {s.cityLabel}
              </label>
              <select id="hero-city" name="city" defaultValue="" className={controlClasses}>
                <option value="">{s.cityAny}</option>
                {cities.map((c) => (
                  <option key={c.slug} value={c.slug}>
                    {c.label[locale]}
                  </option>
                ))}
              </select>
            </div>
            <button type="submit" className={buttonClasses("primary", "px-6")}>
              <Search aria-hidden="true" className="size-5" />
              {s.submit}
            </button>
          </Form>

          <div className="mt-5 flex flex-wrap items-center gap-2">
            <span className="mr-1 text-sm font-semibold text-stone-600">{s.popular}</span>
            {concerns.slice(0, 5).map((c) => (
              <Link
                key={c.specialty}
                href={`${doctorsPath}?specialty=${c.specialty}`}
                className="inline-flex min-h-8 items-center rounded-pill border border-stone-200 bg-paper px-3 text-sm text-ink no-underline transition-colors duration-(--duration-quick) hover:border-primary hover:text-primary"
              >
                {c.label[locale]}
              </Link>
            ))}
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-[17rem] sm:max-w-sm lg:max-w-md">
          {/* Arch frame: the half-sun from the logo, standing up. */}
          <div className="overflow-hidden rounded-t-full bg-paper shadow-overlay">
            <Image
              src={heroDoctor}
              alt={t.hero.photoAlt}
              priority
              sizes="(min-width: 1024px) 28rem, 24rem"
              className="h-auto w-full"
            />
          </div>
          <FloatingNote icon={Video} text={t.hero.floatVideo} className="bottom-24 -left-4 sm:-left-10" />
          <FloatingNote icon={ReceiptText} text={t.hero.floatFee} className="top-1/3 -right-2 sm:-right-8" />
        </div>
      </Container>
    </section>
  );
}

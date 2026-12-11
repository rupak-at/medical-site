import Form from "next/form";
import Link from "next/link";
import { Search } from "lucide-react";
import { buttonClasses } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { controlClasses, labelClasses } from "@/components/ui/field";
import { Ripple } from "@/components/ui/ripple";
import { cities, specialties } from "@/lib/data/directory";
import { localePath, type Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/get-dictionary";
import { paths } from "@/lib/navigation";

export function Hero({ locale, t }: { locale: Locale; t: Dictionary["home"] }) {
  return (
    <section aria-labelledby="hero-title">
      <Container className="grid gap-10 py-12 md:py-16 lg:grid-cols-[1.15fr_1fr] lg:items-center lg:gap-16">
        <div>
          <h1 id="hero-title" className="text-5xl text-ink">
            {t.hero.title}
          </h1>
          <Ripple className="mt-6" />
          <p className="mt-6 max-w-[42ch] text-lg text-stone-600">{t.hero.lead}</p>
        </div>

        {/* GET form: works without JavaScript; next/form adds client-side navigation when available. */}
        <Form
          action={localePath(locale, paths.doctors)}
          role="search"
          aria-labelledby="search-title"
          className="rounded-sheet bg-primary-tint p-6 sm:p-8"
        >
          <h2 id="search-title" className="text-2xl">
            {t.search.heading}
          </h2>
          <div className="mt-5 grid gap-4">
            <div>
              <label htmlFor="specialty" className={labelClasses}>
                {t.search.specialtyLabel}
              </label>
              <select id="specialty" name="specialty" defaultValue="" className={controlClasses}>
                <option value="">{t.search.specialtyAny}</option>
                {specialties.map((s) => (
                  <option key={s.slug} value={s.slug}>
                    {s.label[locale]}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="city" className={labelClasses}>
                {t.search.cityLabel}
              </label>
              <select id="city" name="city" defaultValue="" className={controlClasses}>
                <option value="">{t.search.cityAny}</option>
                {cities.map((c) => (
                  <option key={c.slug} value={c.slug}>
                    {c.label[locale]}
                  </option>
                ))}
              </select>
            </div>
            <button type="submit" className={buttonClasses("primary", "mt-1 w-full")}>
              <Search aria-hidden="true" className="size-5" />
              {t.search.submit}
            </button>
          </div>
          <p className="mt-5 text-sm">
            {t.search.callbackPrompt}{" "}
            <Link href={localePath(locale, paths.callback)} className="font-semibold text-primary underline">
              {t.search.callbackLink}
            </Link>
          </p>
        </Form>
      </Container>
    </section>
  );
}

import Form from "next/form";
import Link from "next/link";
import type { ReactNode } from "react";
import { SkyScene, WaterReflection } from "@/components/home/evening-scene";
import { buttonClasses } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { cities, specialties } from "@/lib/data/directory";
import { localePath, type Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/get-dictionary";
import { paths } from "@/lib/navigation";

/** Inline select that sits inside the search sentence. */
const inlineSelect =
  "mx-0.5 my-1 inline-block max-w-full min-h-tap cursor-pointer rounded-control border-0 bg-paper py-1.5 pr-9 pl-3 align-middle font-body text-lg font-semibold text-ink";

/** Same height for both halves of the scene keeps the sun and its reflection aligned. */
const sceneHeight = "h-28 sm:h-40 lg:h-56";

export function Hero({ locale, t }: { locale: Locale; t: Dictionary["home"] }) {
  const s = t.search;

  const slots: Record<string, ReactNode> = {
    specialty: (
      <span key="specialty">
        <label htmlFor="hero-specialty" className="sr-only">
          {s.specialtyLabel}
        </label>
        <select id="hero-specialty" name="specialty" defaultValue="" className={inlineSelect}>
          <option value="">{s.specialtyAny}</option>
          {specialties.map((sp) => (
            <option key={sp.slug} value={sp.slug}>
              {sp.phrase[locale]}
            </option>
          ))}
        </select>
      </span>
    ),
    mode: (
      <span key="mode">
        <label htmlFor="hero-mode" className="sr-only">
          {s.modeLabel}
        </label>
        <select id="hero-mode" name="mode" defaultValue="" className={inlineSelect}>
          <option value="">{s.modeAny}</option>
          <option value="clinic">{s.modeClinic}</option>
          <option value="video">{s.modeVideo}</option>
        </select>
      </span>
    ),
    city: (
      <span key="city">
        <label htmlFor="hero-city" className="sr-only">
          {s.cityLabel}
        </label>
        <select id="hero-city" name="city" defaultValue="" className={inlineSelect}>
          <option value="">{s.cityAny}</option>
          {cities.map((c) => (
            <option key={c.slug} value={c.slug}>
              {c.label[locale]}
            </option>
          ))}
        </select>
      </span>
    ),
  };

  // "I'd like to see {specialty} {mode} near {city}." → text and selects in the language's own word order.
  const sentence = s.sentence.split(/(\{\w+\})/).map((part, i) => {
    const slot = part.match(/^\{(\w+)\}$/)?.[1];
    return slot && slots[slot] ? slots[slot] : <span key={i}>{part}</span>;
  });

  return (
    <section aria-labelledby="hero-title" className="overflow-hidden bg-primary text-on-primary">
      <Container className="pt-12 sm:pt-16 lg:pt-20">
        <h1
          id="hero-title"
          className="max-w-[13ch] text-hero font-medium text-paper [font-variation-settings:'wdth'_100]"
        >
          {t.hero.title}
        </h1>
        <p className="mt-6 max-w-[46ch] text-lg text-neel-100">{t.hero.lead}</p>
      </Container>

      <SkyScene className={`mt-4 block w-full lg:-mt-16 ${sceneHeight}`} />

      <div className="relative bg-neel-900">
        <WaterReflection className={`absolute inset-x-0 top-0 w-full ${sceneHeight}`} />
        <Container className="relative pt-8 pb-14 sm:pt-10 lg:pb-20">
          {/* GET form: works without JavaScript; next/form adds client-side navigation when available. */}
          <Form action={localePath(locale, paths.doctors)} role="search" aria-labelledby="search-title" className="max-w-3xl">
            <h2 id="search-title" className="sr-only">
              {s.heading}
            </h2>
            <p className="font-heading text-2xl leading-[2.4] text-paper sm:text-3xl sm:leading-[2.2]">{sentence}</p>
            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-4">
              <button type="submit" className={buttonClasses("accent", "px-7 text-lg")}>
                {s.submit}
              </button>
              <p className="text-neel-100">
                {s.callbackPrompt}{" "}
                <Link href={localePath(locale, paths.callback)} className="font-semibold text-paper underline">
                  {s.callbackLink}
                </Link>
              </p>
            </div>
          </Form>
        </Container>
      </div>
    </section>
  );
}

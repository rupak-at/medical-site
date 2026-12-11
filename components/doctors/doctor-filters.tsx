import Form from "next/form";
import Link from "next/link";
import { SlidersHorizontal } from "lucide-react";
import { buttonClasses } from "@/components/ui/button-link";
import { controlClasses, labelClasses } from "@/components/ui/field";
import { careModes, type DoctorFilters as Filters } from "@/lib/data/doctors";
import { cities, specialties } from "@/lib/data/directory";
import { localePath, type Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/get-dictionary";
import { paths } from "@/lib/navigation";

/** GET form: filters live in the URL, so results can be shared and work without JavaScript. */
export function DoctorFilters({
  locale,
  t,
  filters,
}: {
  locale: Locale;
  t: Dictionary["doctors"];
  filters: Filters;
}) {
  const action = localePath(locale, paths.doctors);
  const active = Boolean(filters.specialty || filters.city || filters.mode);

  return (
    <Form
      action={action}
      role="search"
      aria-labelledby="filters-title"
      // Remount when the URL changes so the selects show the current filters.
      key={`${filters.specialty}-${filters.city}-${filters.mode}`}
      className="rounded-sheet border border-stone-200 bg-paper p-5 shadow-raised sm:p-6"
    >
      <h2 id="filters-title" className="flex items-center gap-2 text-xl">
        <SlidersHorizontal aria-hidden="true" className="size-5 text-primary" />
        {t.filters.heading}
      </h2>
      <div className="mt-4 grid gap-4 sm:grid-cols-3 lg:grid-cols-1">
        <div>
          <label htmlFor="filter-specialty" className={labelClasses}>
            {t.filters.specialty}
          </label>
          <select id="filter-specialty" name="specialty" defaultValue={filters.specialty ?? ""} className={controlClasses}>
            <option value="">{t.filters.specialtyAny}</option>
            {specialties.map((s) => (
              <option key={s.slug} value={s.slug}>
                {s.label[locale]}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="filter-city" className={labelClasses}>
            {t.filters.city}
          </label>
          <select id="filter-city" name="city" defaultValue={filters.city ?? ""} className={controlClasses}>
            <option value="">{t.filters.cityAny}</option>
            {cities.map((c) => (
              <option key={c.slug} value={c.slug}>
                {c.label[locale]}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="filter-mode" className={labelClasses}>
            {t.filters.mode}
          </label>
          <select id="filter-mode" name="mode" defaultValue={filters.mode ?? ""} className={controlClasses}>
            <option value="">{t.filters.modeAny}</option>
            {careModes.map((m) => (
              <option key={m} value={m}>
                {t.modes[m]}
              </option>
            ))}
          </select>
        </div>
      </div>
      <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3">
        <button type="submit" className={buttonClasses("primary", "w-full sm:w-auto lg:w-full")}>
          {t.filters.apply}
        </button>
        {active && (
          <Link href={action} className="font-semibold text-primary underline">
            {t.filters.clear}
          </Link>
        )}
      </div>
    </Form>
  );
}

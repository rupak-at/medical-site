import Link from "next/link";
import { DoctorCard } from "@/components/doctors/doctor-card";
import { DoctorFilters } from "@/components/doctors/doctor-filters";
import { careModes, filterDoctors, type CareMode, type DoctorFilters as Filters } from "@/lib/data/doctors";
import { isCity, isSpecialty } from "@/lib/data/directory";
import { formatNumber } from "@/lib/format";
import { localePath, type Locale } from "@/lib/i18n/config";
import { fill } from "@/lib/i18n/fill";
import type { Dictionary } from "@/lib/i18n/get-dictionary";
import { paths } from "@/lib/navigation";

type SearchParams = Record<string, string | string[] | undefined>;

function first(value: string | string[] | undefined) {
  return Array.isArray(value) ? value[0] : value;
}

/** Keeps only known values, so a mistyped or crafted URL just shows all doctors. */
function parseFilters(params: SearchParams): Filters {
  const specialty = first(params.specialty);
  const city = first(params.city);
  const mode = first(params.mode);
  return {
    specialty: isSpecialty(specialty) ? specialty : undefined,
    city: isCity(city) ? city : undefined,
    mode: careModes.includes(mode as CareMode) ? (mode as CareMode) : undefined,
  };
}

const layout = "grid gap-8 lg:grid-cols-[18rem_1fr] lg:items-start";

/** Reads the URL's search params, so it renders inside a Suspense boundary. */
export async function DoctorDirectory({
  locale,
  t,
  searchParams,
}: {
  locale: Locale;
  t: Dictionary["doctors"];
  searchParams: Promise<SearchParams>;
}) {
  const filters = parseFilters(await searchParams);
  const results = filterDoctors(filters);
  const count =
    results.length === 1 ? t.results.countOne : fill(t.results.countOther, { count: formatNumber(locale, results.length) });

  return (
    <div className={layout}>
      <div className="lg:sticky lg:top-6">
        <DoctorFilters locale={locale} t={t} filters={filters} />
      </div>

      <section aria-labelledby="results-title">
        <h2 id="results-title" className="sr-only">
          {t.results.heading}
        </h2>
        {/* Announced to screen readers when the filters change. */}
        <p role="status" className="font-semibold text-stone-600">
          {count}
        </p>

        {results.length > 0 ? (
          <ul className="mt-4 grid gap-4">
            {results.map((doctor) => (
              <li key={doctor.slug}>
                <DoctorCard doctor={doctor} locale={locale} t={t} />
              </li>
            ))}
          </ul>
        ) : (
          <div className="mt-4 rounded-card border border-dashed border-stone-500 p-6 sm:p-8">
            <h3 className="text-xl">{t.results.emptyTitle}</h3>
            <p className="mt-2 max-w-measure text-stone-600">{t.results.emptyBody}</p>
            <p className="mt-4">
              <Link href={localePath(locale, paths.callback)} className="font-semibold text-primary underline">
                {t.results.emptyCta}
              </Link>
            </p>
          </div>
        )}
      </section>
    </div>
  );
}

/** Shown while search params resolve. Same footprint as the real layout, to avoid a jump. */
export function DoctorDirectorySkeleton({ label }: { label: string }) {
  return (
    <div className={layout}>
      <div className="h-72 rounded-sheet border border-stone-200 bg-paper lg:h-96" />
      <div>
        <p role="status" className="font-semibold text-stone-600">
          {label}
        </p>
        <div className="mt-4 grid gap-4">
          <div className="h-56 rounded-card border border-stone-200 bg-rice" />
          <div className="h-56 rounded-card border border-stone-200 bg-rice" />
        </div>
      </div>
    </div>
  );
}

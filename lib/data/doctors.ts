import type { Locale } from "@/lib/i18n/config";
import type { CitySlug, SpecialtySlug } from "@/lib/data/directory";

/**
 * PLACEHOLDER DIRECTORY. None of these doctors are real.
 *
 * Names, qualifications, NMC numbers and clinics are marked placeholders so the
 * layout can be designed. Fees are sample amounts. Replace this module with
 * verified records from the backend before launch (see docs/brand.md).
 */

export const careModes = ["clinic", "video"] as const;
export type CareMode = (typeof careModes)[number];

export const spokenLanguages = {
  nepali: { en: "Nepali", ne: "नेपाली" },
  english: { en: "English", ne: "अंग्रेजी" },
  maithili: { en: "Maithili", ne: "मैथिली" },
  bhojpuri: { en: "Bhojpuri", ne: "भोजपुरी" },
  newar: { en: "Nepal Bhasa (Newari)", ne: "नेपाल भाषा" },
  hindi: { en: "Hindi", ne: "हिन्दी" },
} as const satisfies Record<string, Record<Locale, string>>;

export type SpokenLanguage = keyof typeof spokenLanguages;

export type Doctor = {
  slug: string;
  /** Marks sample data; the UI shows a notice while any placeholder is listed. */
  placeholder: true;
  name: Record<Locale, string>;
  specialty: SpecialtySlug;
  city: CitySlug;
  clinic: Record<Locale, string>;
  qualifications: string;
  nmcNumber: string;
  modes: readonly CareMode[];
  languages: readonly SpokenLanguage[];
  /** Consultation fee in NPR. Sample amount. */
  fee: number;
};

function placeholderDoctor(
  n: number,
  data: Pick<Doctor, "specialty" | "city" | "modes" | "languages" | "fee">,
): Doctor {
  const neDigit = new Intl.NumberFormat("ne").format(n);
  return {
    slug: `placeholder-${n}`,
    placeholder: true,
    name: { en: `Dr. Placeholder Name ${n}`, ne: `डा. नमुना नाम ${neDigit}` },
    clinic: { en: `[CLINIC PLACEHOLDER ${n}]`, ne: `[नमुना क्लिनिक ${neDigit}]` },
    qualifications: "[QUALIFICATIONS PLACEHOLDER]",
    nmcNumber: "[NMC NO. PLACEHOLDER]",
    ...data,
  };
}

export const doctors: readonly Doctor[] = [
  placeholderDoctor(1, { specialty: "general-physician", city: "kathmandu", modes: ["clinic", "video"], languages: ["nepali", "english"], fee: 800 }),
  placeholderDoctor(2, { specialty: "paediatrics", city: "lalitpur", modes: ["clinic"], languages: ["nepali", "newar", "english"], fee: 1000 }),
  placeholderDoctor(3, { specialty: "gynaecology", city: "pokhara", modes: ["clinic", "video"], languages: ["nepali", "english"], fee: 1200 }),
  placeholderDoctor(4, { specialty: "dermatology", city: "kathmandu", modes: ["video"], languages: ["nepali", "english", "hindi"], fee: 900 }),
  placeholderDoctor(5, { specialty: "psychiatry", city: "bhaktapur", modes: ["clinic", "video"], languages: ["nepali", "newar"], fee: 1500 }),
  placeholderDoctor(6, { specialty: "internal-medicine", city: "biratnagar", modes: ["clinic"], languages: ["nepali", "maithili", "english"], fee: 1000 }),
  placeholderDoctor(7, { specialty: "orthopaedics", city: "butwal", modes: ["clinic"], languages: ["nepali", "bhojpuri", "hindi"], fee: 1200 }),
  placeholderDoctor(8, { specialty: "general-physician", city: "nepalgunj", modes: ["clinic", "video"], languages: ["nepali", "hindi"], fee: 600 }),
];

export function getDoctor(slug: string): Doctor | undefined {
  return doctors.find((d) => d.slug === slug);
}

export type DoctorFilters = {
  specialty?: SpecialtySlug;
  city?: CitySlug;
  mode?: CareMode;
};

export function filterDoctors({ specialty, city, mode }: DoctorFilters): Doctor[] {
  return doctors.filter(
    (d) =>
      (!specialty || d.specialty === specialty) &&
      (!city || d.city === city) &&
      (!mode || d.modes.includes(mode)),
  );
}

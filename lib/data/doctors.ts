import type { Locale } from "@/lib/i18n/config";
import { sampleClinicPhone } from "@/lib/data/contact";
import type { CitySlug, SpecialtySlug } from "@/lib/data/directory";

/**
 * PLACEHOLDER DIRECTORY. None of these doctors are real.
 *
 * Names, qualifications, NMC numbers and clinics are marked placeholders so the
 * layout can be designed. Fees are sample amounts. Listed (non-partner) profiles
 * must only ever use publicly available information. Replace this module with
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

/**
 * partner: has joined Neel. Registration checked by us, fee shown, bookable online.
 * listed:  public information only. Not affiliated with Neel, not checked by us, not bookable.
 */
export type Affiliation = "partner" | "listed";

type DoctorBase = {
  slug: string;
  /** Marks sample data; the UI shows a notice while any placeholder is listed. */
  placeholder: true;
  name: Record<Locale, string>;
  specialty: SpecialtySlug;
  city: CitySlug;
  clinic: Record<Locale, string>;
  qualifications: string;
  nmcNumber: string;
  /** May be empty for listed doctors when public information doesn't say. */
  languages: readonly SpokenLanguage[];
};

export type PartnerDoctor = DoctorBase & {
  affiliation: "partner";
  modes: readonly CareMode[];
  /** Consultation fee in NPR. Sample amount. */
  fee: number;
};

export type ListedDoctor = DoctorBase & {
  affiliation: "listed";
  clinicPhone: string;
};

export type Doctor = PartnerDoctor | ListedDoctor;

function placeholderBase(n: number, data: Pick<DoctorBase, "specialty" | "city" | "languages">): DoctorBase {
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

function partner(
  n: number,
  data: Pick<PartnerDoctor, "specialty" | "city" | "modes" | "languages" | "fee">,
): PartnerDoctor {
  const { modes, fee, ...base } = data;
  return { ...placeholderBase(n, base), affiliation: "partner", modes, fee };
}

function listed(n: number, data: Pick<ListedDoctor, "specialty" | "city" | "languages">): ListedDoctor {
  return { ...placeholderBase(n, data), affiliation: "listed", clinicPhone: sampleClinicPhone(n) };
}

export const doctors: readonly Doctor[] = [
  partner(1, { specialty: "general-physician", city: "kathmandu", modes: ["clinic", "video"], languages: ["nepali", "english"], fee: 800 }),
  partner(2, { specialty: "paediatrics", city: "lalitpur", modes: ["clinic"], languages: ["nepali", "newar", "english"], fee: 1000 }),
  partner(3, { specialty: "gynaecology", city: "pokhara", modes: ["clinic", "video"], languages: ["nepali", "english"], fee: 1200 }),
  partner(4, { specialty: "dermatology", city: "kathmandu", modes: ["video"], languages: ["nepali", "english", "hindi"], fee: 900 }),
  partner(5, { specialty: "psychiatry", city: "bhaktapur", modes: ["clinic", "video"], languages: ["nepali", "newar"], fee: 1500 }),
  partner(6, { specialty: "internal-medicine", city: "biratnagar", modes: ["clinic"], languages: ["nepali", "maithili", "english"], fee: 1000 }),
  partner(7, { specialty: "orthopaedics", city: "butwal", modes: ["clinic"], languages: ["nepali", "bhojpuri", "hindi"], fee: 1200 }),
  partner(8, { specialty: "general-physician", city: "nepalgunj", modes: ["clinic", "video"], languages: ["nepali", "hindi"], fee: 600 }),
  listed(9, { specialty: "general-physician", city: "pokhara", languages: [] }),
  listed(10, { specialty: "ophthalmology", city: "kathmandu", languages: ["nepali"] }),
  listed(11, { specialty: "dentistry", city: "dharan", languages: [] }),
];

/** Doctors who can be booked through Neel. */
export const partnerDoctors = doctors.filter((d): d is PartnerDoctor => d.affiliation === "partner");

export function getDoctor(slug: string): Doctor | undefined {
  return doctors.find((d) => d.slug === slug);
}

export function getPartnerDoctor(slug: string): PartnerDoctor | undefined {
  return partnerDoctors.find((d) => d.slug === slug);
}

export type DoctorFilters = {
  specialty?: SpecialtySlug;
  city?: CitySlug;
  mode?: CareMode;
};

/**
 * Matching doctors, partners first. A visit-type filter only matches partners,
 * because we don't know which visit types listed doctors offer.
 */
export function filterDoctors({ specialty, city, mode }: DoctorFilters): Doctor[] {
  return doctors
    .filter(
      (d) =>
        (!specialty || d.specialty === specialty) &&
        (!city || d.city === city) &&
        (!mode || (d.affiliation === "partner" && d.modes.includes(mode))),
    )
    .sort((a, b) => Number(a.affiliation === "listed") - Number(b.affiliation === "listed"));
}

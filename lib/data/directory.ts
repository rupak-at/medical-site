import type { Locale } from "@/lib/i18n/config";

type Labelled = { slug: string; label: Record<Locale, string> };

/** `phrase` is the label as it reads inside the home page's search sentence. */
type Phrased = Labelled & { phrase: Record<Locale, string> };

/** Specialities offered for search. Labels lead with plain words, then the medical term. */
export const specialties = [
  { slug: "general-physician", label: { en: "General physician" }, phrase: { en: "a general physician" } },
  { slug: "paediatrics", label: { en: "Children (paediatrician)" }, phrase: { en: "a children's doctor" } },
  { slug: "gynaecology", label: { en: "Women's health (gynaecologist)" }, phrase: { en: "a gynaecologist" } },
  { slug: "dermatology", label: { en: "Skin (dermatologist)" }, phrase: { en: "a skin doctor" } },
  { slug: "psychiatry", label: { en: "Mental health (psychiatrist)" }, phrase: { en: "a psychiatrist" } },
  { slug: "orthopaedics", label: { en: "Bones and joints (orthopaedic)" }, phrase: { en: "a bone and joint doctor" } },
  { slug: "internal-medicine", label: { en: "Diabetes, BP and long-term conditions" }, phrase: { en: "a doctor for diabetes or BP" } },
  { slug: "ent", label: { en: "Ear, nose and throat (ENT)" }, phrase: { en: "an ENT doctor" } },
  { slug: "dentistry", label: { en: "Teeth (dentist)" }, phrase: { en: "a dentist" } },
  { slug: "ophthalmology", label: { en: "Eyes (ophthalmologist)" }, phrase: { en: "an eye doctor" } },
] as const satisfies readonly Phrased[];

export type SpecialtySlug = (typeof specialties)[number]["slug"];

export const cities = [
  { slug: "kathmandu", label: { en: "Kathmandu" } },
  { slug: "lalitpur", label: { en: "Lalitpur" } },
  { slug: "bhaktapur", label: { en: "Bhaktapur" } },
  { slug: "pokhara", label: { en: "Pokhara" } },
  { slug: "biratnagar", label: { en: "Biratnagar" } },
  { slug: "bharatpur", label: { en: "Bharatpur" } },
  { slug: "butwal", label: { en: "Butwal" } },
  { slug: "dharan", label: { en: "Dharan" } },
  { slug: "birgunj", label: { en: "Birgunj" } },
  { slug: "nepalgunj", label: { en: "Nepalgunj" } },
] as const satisfies readonly Labelled[];

export type CitySlug = (typeof cities)[number]["slug"];

/** Plain-language entry points on the home page, each leading to a speciality. */
export const concerns: readonly { specialty: SpecialtySlug; label: Record<Locale, string> }[] = [
  { specialty: "general-physician", label: { en: "Fever, cough or cold" } },
  { specialty: "paediatrics", label: { en: "My child is unwell" } },
  { specialty: "gynaecology", label: { en: "Pregnancy or periods" } },
  { specialty: "dermatology", label: { en: "Skin, hair or acne" } },
  { specialty: "psychiatry", label: { en: "Stress, worry or low mood" } },
  { specialty: "orthopaedics", label: { en: "Back or joint pain" } },
  { specialty: "internal-medicine", label: { en: "Diabetes or blood pressure" } },
  { specialty: "dentistry", label: { en: "Toothache" } },
];

/** Online payment options, named as text (no third-party logos). */
export const paymentMethods = ["eSewa", "Khalti", "IME Pay", "ConnectIPS"] as const;

export function isSpecialty(value: unknown): value is SpecialtySlug {
  return specialties.some((s) => s.slug === value);
}

export function isCity(value: unknown): value is CitySlug {
  return cities.some((c) => c.slug === value);
}

export function specialtyLabel(slug: SpecialtySlug, locale: Locale): string {
  return specialties.find((s) => s.slug === slug)!.label[locale];
}

export function cityLabel(slug: CitySlug, locale: Locale): string {
  return cities.find((c) => c.slug === slug)!.label[locale];
}

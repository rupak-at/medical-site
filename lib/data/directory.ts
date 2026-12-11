import type { Locale } from "@/lib/i18n/config";

type Labelled = { slug: string; label: Record<Locale, string> };

/** `phrase` is the label as it reads inside the home page's search sentence. */
type Phrased = Labelled & { phrase: Record<Locale, string> };

/** Specialities offered for search. Labels lead with plain words, then the medical term. */
export const specialties = [
  { slug: "general-physician", label: { en: "General physician", ne: "जनरल फिजिसियन" }, phrase: { en: "a general physician", ne: "जनरल फिजिसियन" } },
  { slug: "paediatrics", label: { en: "Children (paediatrician)", ne: "बाल रोग विशेषज्ञ" }, phrase: { en: "a children's doctor", ne: "बाल रोग विशेषज्ञ" } },
  { slug: "gynaecology", label: { en: "Women's health (gynaecologist)", ne: "स्त्री तथा प्रसूति रोग विशेषज्ञ" }, phrase: { en: "a gynaecologist", ne: "स्त्री रोग विशेषज्ञ" } },
  { slug: "dermatology", label: { en: "Skin (dermatologist)", ne: "छाला रोग विशेषज्ञ" }, phrase: { en: "a skin doctor", ne: "छाला रोग विशेषज्ञ" } },
  { slug: "psychiatry", label: { en: "Mental health (psychiatrist)", ne: "मानसिक स्वास्थ्य (मनोचिकित्सक)" }, phrase: { en: "a psychiatrist", ne: "मनोचिकित्सक" } },
  { slug: "orthopaedics", label: { en: "Bones and joints (orthopaedic)", ne: "हाड जोर्नी विशेषज्ञ" }, phrase: { en: "a bone and joint doctor", ne: "हाड जोर्नी विशेषज्ञ" } },
  { slug: "internal-medicine", label: { en: "Diabetes, BP and long-term conditions", ne: "मधुमेह, रक्तचाप र दीर्घ रोग" }, phrase: { en: "a doctor for diabetes or BP", ne: "मधुमेह वा रक्तचापका डाक्टर" } },
  { slug: "ent", label: { en: "Ear, nose and throat (ENT)", ne: "नाक, कान, घाँटी (ENT)" }, phrase: { en: "an ENT doctor", ne: "नाक, कान, घाँटी विशेषज्ञ" } },
  { slug: "dentistry", label: { en: "Teeth (dentist)", ne: "दाँत (दन्त चिकित्सक)" }, phrase: { en: "a dentist", ne: "दन्त चिकित्सक" } },
  { slug: "ophthalmology", label: { en: "Eyes (ophthalmologist)", ne: "आँखा रोग विशेषज्ञ" }, phrase: { en: "an eye doctor", ne: "आँखा रोग विशेषज्ञ" } },
] as const satisfies readonly Phrased[];

export type SpecialtySlug = (typeof specialties)[number]["slug"];

export const cities = [
  { slug: "kathmandu", label: { en: "Kathmandu", ne: "काठमाडौं" } },
  { slug: "lalitpur", label: { en: "Lalitpur", ne: "ललितपुर" } },
  { slug: "bhaktapur", label: { en: "Bhaktapur", ne: "भक्तपुर" } },
  { slug: "pokhara", label: { en: "Pokhara", ne: "पोखरा" } },
  { slug: "biratnagar", label: { en: "Biratnagar", ne: "विराटनगर" } },
  { slug: "bharatpur", label: { en: "Bharatpur", ne: "भरतपुर" } },
  { slug: "butwal", label: { en: "Butwal", ne: "बुटवल" } },
  { slug: "dharan", label: { en: "Dharan", ne: "धरान" } },
  { slug: "birgunj", label: { en: "Birgunj", ne: "वीरगन्ज" } },
  { slug: "nepalgunj", label: { en: "Nepalgunj", ne: "नेपालगन्ज" } },
] as const satisfies readonly Labelled[];

export type CitySlug = (typeof cities)[number]["slug"];

/** Plain-language entry points on the home page, each leading to a speciality. */
export const concerns: readonly { specialty: SpecialtySlug; label: Record<Locale, string> }[] = [
  { specialty: "general-physician", label: { en: "Fever, cough or cold", ne: "ज्वरो, खोकी वा रुघा" } },
  { specialty: "paediatrics", label: { en: "My child is unwell", ne: "बच्चा बिरामी छ" } },
  { specialty: "gynaecology", label: { en: "Pregnancy or periods", ne: "गर्भावस्था वा महिनावारी" } },
  { specialty: "dermatology", label: { en: "Skin, hair or acne", ne: "छाला, कपाल वा डण्डीफोर" } },
  { specialty: "psychiatry", label: { en: "Stress, worry or low mood", ne: "तनाव, चिन्ता वा उदास मन" } },
  { specialty: "orthopaedics", label: { en: "Back or joint pain", ne: "ढाड वा जोर्नी दुखाइ" } },
  { specialty: "internal-medicine", label: { en: "Diabetes or blood pressure", ne: "मधुमेह वा रक्तचाप" } },
  { specialty: "dentistry", label: { en: "Toothache", ne: "दाँत दुखाइ" } },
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

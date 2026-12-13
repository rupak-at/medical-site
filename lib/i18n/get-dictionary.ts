import en, { type Dictionary } from "./dictionaries/en";

/** Site copy. Temporary stub from the bilingual version; rebuilt pages can import content directly. */
export async function getDictionary(): Promise<{ locale: "en"; t: Dictionary }> {
  return { locale: "en", t: en };
}

export type { Dictionary };

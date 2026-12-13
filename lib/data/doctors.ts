import type { StaticImageData } from "next/image";
import anil from "@/assets/photos/doctor-anil-shrestha.webp";
import maya from "@/assets/photos/doctor-maya-tamang.webp";
import nima from "@/assets/photos/doctor-nima-lama.webp";
import pratiksha from "@/assets/photos/doctor-pratiksha-joshi.webp";
import rohan from "@/assets/photos/doctor-rohan-adhikari.webp";
import sabina from "@/assets/photos/doctor-sabina-gurung.webp";

/**
 * SAMPLE DOCTORS for the demo. None of them are real.
 *
 * The names are invented and the portraits are licensed stock photos of models
 * (credits: docs/image-credits.md). The user approved this for the pitch on 2026-12-13,
 * on condition that every list of doctors shows `sampleDoctorsNote`.
 * Registration numbers and qualifications stay as placeholders: never invent credentials.
 */
export const sampleDoctorsNote = "Sample profiles with stock photos. These are not real doctors.";

export type Doctor = {
  slug: string;
  name: string;
  role: string;
  languages: readonly string[];
  photo: StaticImageData;
  /** One sentence about who they see. */
  summary: string;
  focus: readonly string[];
};

export const doctors = [
  {
    slug: "sabina-gurung",
    name: "Dr. Sabina Gurung",
    role: "General physician",
    languages: ["Nepali", "English", "Gurung"],
    photo: sabina,
    summary: "Sees adults at home for everyday illnesses, check-ups and the questions that come after.",
    focus: ["Everyday illnesses", "Check-ups at home", "Women's health"],
  },
  {
    slug: "rohan-adhikari",
    name: "Dr. Rohan Adhikari",
    role: "Internal medicine",
    languages: ["Nepali", "English"],
    photo: rohan,
    summary: "Looks after adults living with long-term conditions, with regular visits at home.",
    focus: ["Diabetes and blood pressure", "Long-term conditions", "Medicine reviews"],
  },
  {
    slug: "pratiksha-joshi",
    name: "Dr. Pratiksha Joshi",
    role: "Paediatrician",
    languages: ["Nepali", "English", "Hindi"],
    photo: pratiksha,
    summary: "Visits babies and children at home, so they can be seen somewhere they feel safe.",
    focus: ["Children's fevers and infections", "Newborn check-ups", "Growth and feeding questions"],
  },
  {
    slug: "nima-lama",
    name: "Dr. Nima Lama",
    role: "Geriatric medicine",
    languages: ["Nepali", "English", "Tamang"],
    photo: nima,
    summary: "Cares for older adults, working closely with the family members who look after them.",
    focus: ["Care for older adults", "Memory and mobility", "Medicine reviews"],
  },
  {
    slug: "anil-shrestha",
    name: "Dr. Anil Shrestha",
    role: "Family medicine",
    languages: ["Nepali", "English", "Nepal Bhasa"],
    photo: anil,
    summary: "Sees the whole family, from grandparents to grandchildren, often in a single visit.",
    focus: ["Whole-family care", "Follow-up after a hospital stay", "Minor injuries"],
  },
  {
    slug: "maya-tamang",
    name: "Dr. Maya Tamang",
    role: "General physician",
    languages: ["Nepali", "English", "Tamang"],
    photo: maya,
    summary: "Leads video consultations for families outside the valley and for follow-ups.",
    focus: ["Video consultations", "Skin and allergy questions", "Follow-ups"],
  },
] as const satisfies readonly Doctor[];

export function getDoctor(slug: string): Doctor | undefined {
  return doctors.find((d) => d.slug === slug);
}

/** A ready-made WhatsApp message to consult a named doctor. */
export function doctorMessage(doctor: Doctor): string {
  return `Hello Neel, I'd like to consult ${doctor.name}.`;
}

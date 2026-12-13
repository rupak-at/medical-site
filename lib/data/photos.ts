import type { StaticImageData } from "next/image";
import bedsideCheck from "@/assets/photos/bedside-check.webp";
import bloodPressure from "@/assets/photos/blood-pressure.webp";
import blueDoor from "@/assets/photos/blue-door.webp";
import heroValley from "@/assets/photos/hero-valley.webp";
import holdingHands from "@/assets/photos/holding-hands.webp";
import kathmanduOverlook from "@/assets/photos/kathmandu-overlook.webp";
import namaste from "@/assets/photos/namaste.webp";
import stethoscope from "@/assets/photos/stethoscope.webp";
import urgentEntrance from "@/assets/photos/urgent-entrance.webp";

/**
 * Licensed stock photography (Pexels licence). Credits: docs/image-credits.md.
 * Each photo keeps one alt text, written for what it shows.
 */
export type Photo = { src: StaticImageData; alt: string };

export const photos = {
  heroValley: { src: heroValley, alt: "Kathmandu Valley at dusk with the Himalayas behind" },
  bedsideCheck: { src: bedsideCheck, alt: "A health worker taking a blood pressure reading at a bedside" },
  holdingHands: { src: holdingHands, alt: "Two hands holding an older person's hand" },
  bloodPressure: { src: bloodPressure, alt: "A doctor checking a man's blood pressure" },
  namaste: { src: namaste, alt: "An older woman in Kathmandu greeting with folded hands" },
  blueDoor: { src: blueDoor, alt: "An older woman resting on the steps of a blue house in Nepal" },
  stethoscope: { src: stethoscope, alt: "A doctor holding a stethoscope" },
  urgentEntrance: { src: urgentEntrance, alt: "A hospital entrance lit up at night" },
  kathmanduOverlook: {
    src: kathmanduOverlook,
    alt: "Kathmandu seen from a green hillside, with mountains behind",
  },
} as const satisfies Record<string, Photo>;

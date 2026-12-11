import { Baby, Bone, Brain, Ear, Eye, Hand, HeartPulse, Smile, Stethoscope, Venus, type LucideIcon } from "lucide-react";
import type { SpecialtySlug } from "@/lib/data/directory";

/** One recognisable medical icon per speciality (Lucide has no tooth, so dentistry uses a smile). */
export const specialtyIcons: Record<SpecialtySlug, LucideIcon> = {
  "general-physician": Stethoscope,
  paediatrics: Baby,
  gynaecology: Venus,
  dermatology: Hand,
  psychiatry: Brain,
  orthopaedics: Bone,
  "internal-medicine": HeartPulse,
  ent: Ear,
  dentistry: Smile,
  ophthalmology: Eye,
};

import { photos, type Photo } from "@/lib/data/photos";

/**
 * Demo services. Descriptions are general: they say what the service is,
 * never what a visitor should do about a symptom (AGENTS.md: no medical advice).
 */
export type Service = {
  slug: string;
  title: string;
  summary: string;
  detail: string;
  includes: readonly string[];
  photo: Photo;
  message: string;
};

export const services = [
  {
    slug: "home-visits",
    title: "Home doctor visits",
    summary: "A doctor examines, advises and treats at home, without the waiting room.",
    detail:
      "For illnesses that don't need a hospital, and for anyone who finds travelling hard. The doctor brings what they need for a proper check-up and takes the time to listen.",
    includes: [
      "A full history and examination at home",
      "Prescriptions and referral letters when needed",
      "Follow-up questions answered on WhatsApp",
    ],
    photo: photos.bedsideCheck,
    message: "Hello Neel, I'd like to arrange a home doctor visit.",
  },
  {
    slug: "urgent-visits",
    title: "Same-day urgent visits",
    summary: "For fevers, infections and sudden worries that can't wait for a clinic slot.",
    detail:
      "Message us and we'll tell you honestly how soon a doctor can reach you. If what you describe sounds like an emergency, we'll tell you to call 102 instead.",
    includes: [
      "Same-day visits wherever we can",
      "A clear answer if a hospital is the better place",
      "A check-in the next day",
    ],
    photo: photos.urgentEntrance,
    message: "Hello Neel, I'd like an urgent home visit today.",
  },
  {
    slug: "nursing",
    title: "Nursing at home",
    summary: "Wound care, injections, drips and help after a hospital stay.",
    detail:
      "Registered nurses visit as often as the doctor's plan needs, so recovery can happen in a familiar bed.",
    includes: [
      "Dressings and wound care",
      "Injections and drips, on a doctor's prescription",
      "Support after surgery or a hospital stay",
    ],
    photo: photos.holdingHands,
    message: "Hello Neel, I'd like to arrange nursing at home.",
  },
  {
    slug: "lab-tests",
    title: "Lab tests at home",
    summary: "Samples collected at home, with results sent to your phone.",
    detail:
      "A trained collector comes at a time that suits you. Results arrive on WhatsApp, and a doctor can go through them with you.",
    includes: [
      "Blood and urine samples collected at home",
      "Tested by a partner laboratory [PLACEHOLDER]",
      "Results explained by a doctor, if you'd like",
    ],
    photo: photos.bloodPressure,
    message: "Hello Neel, I'd like to book lab tests at home.",
  },
  {
    slug: "older-parents",
    title: "Care for older parents",
    summary: "Regular visits and one doctor who knows their history.",
    detail:
      "Planned visits for parents and grandparents, with updates for family members who live in another city or abroad.",
    includes: [
      "Scheduled check-ups at home",
      "Reviews of the medicines they take",
      "Updates shared with the family on WhatsApp",
    ],
    photo: photos.blueDoor,
    message: "Hello Neel, I'd like to arrange care for my parents.",
  },
  {
    slug: "video",
    title: "Video consultations",
    summary: "A quick call with a doctor for follow-ups and questions, anywhere in Nepal.",
    detail:
      "Useful after a home visit, for questions about results, or when you live outside the valley.",
    includes: [
      "Video or voice calls",
      "Follow-ups after a home visit",
      "Available anywhere in Nepal",
    ],
    photo: photos.stethoscope,
    message: "Hello Neel, I'd like a video consultation.",
  },
] as const satisfies readonly Service[];

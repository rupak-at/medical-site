import { photos, type Photo } from "@/lib/data/photos";

/** Short facts under the hero. Service promises for the demo, not statistics. */
export const facts = [
  { title: "Registered doctors", text: "Every doctor's Nepal Medical Council registration is checked." },
  { title: "Seven days a week", text: "Visits from morning to late evening." },
  { title: "Across the valley", text: "Kathmandu, Lalitpur and Bhaktapur." },
  { title: "One WhatsApp chat", text: "Arrange, follow up and ask questions in one place." },
] as const;

export const areas = ["Kathmandu", "Lalitpur", "Bhaktapur", "Kirtipur", "Budhanilkantha", "Thimi"] as const;

export type Step = { title: string; text: string; photo: Photo };

export const homeVisitSteps = [
  {
    title: "Message us on WhatsApp",
    text: "Tell us who needs care, where they are, and what's worrying you. A real person replies.",
    photo: photos.holdingHands,
  },
  {
    title: "A doctor comes to your door",
    text: "We confirm a doctor and a time that suits you, then they come to the home with everything they need.",
    photo: photos.bedsideCheck,
  },
  {
    title: "Check-up and a clear plan",
    text: "An unhurried examination, tests if they're needed, and a plan explained in plain words.",
    photo: photos.bloodPressure,
  },
  {
    title: "We stay in touch",
    text: "Results, prescriptions and next steps, followed up on the same WhatsApp chat.",
    photo: photos.namaste,
  },
] as const satisfies readonly Step[];

export const faqs = [
  {
    q: "How quickly can a doctor come?",
    a: "Usually the same day for urgent visits, depending on where you are and how busy we are. We'll give you a time on WhatsApp before anyone sets off.",
  },
  {
    q: "What does a home visit cost?",
    a: "[PRICE PLACEHOLDER] We tell you the fee before you confirm, and there are no hidden charges.",
  },
  {
    q: "Is this an emergency service?",
    a: "No. For chest pain, severe bleeding, difficulty breathing or anything life-threatening, call 102 for an ambulance straight away.",
  },
  {
    q: "Can I arrange care for my parents from abroad?",
    a: "Yes, and many families do. You message us, we visit your parents, and we keep you updated on the same chat.",
  },
  {
    q: "Do you visit outside Kathmandu Valley?",
    a: "Home visits are within the valley for now. Video consultations work anywhere in Nepal.",
  },
] as const;

export const disclaimer =
  "Information on this site is general and doesn't replace a consultation with a doctor.";

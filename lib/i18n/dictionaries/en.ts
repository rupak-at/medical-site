// English strings. The Nepali dictionary must have exactly the same shape (enforced by the Dictionary type).
const en = {
  meta: {
    siteName: "Neel",
    defaultTitle: "Neel: find and book a verified doctor in Nepal",
    description:
      "Find a doctor registered with the Nepal Medical Council, see the fee before you book, and choose a clinic visit or a video call.",
  },
  common: {
    skipToContent: "Skip to main content",
    homeLabel: "Neel home",
    menu: "Menu",
    closeMenu: "Close menu",
    language: "Language",
    bookAppointment: "Book appointment",
    findDoctor: "Find a doctor",
    mainNav: "Main",
    footerNav: "Footer",
  },
  emergency: {
    before: "In an emergency, call",
    number: "102",
    after: "for an ambulance.",
    notService: "Neel is not an emergency service.",
  },
  nav: {
    doctors: "Find a doctor",
    services: "Services",
    about: "About",
    contact: "Contact",
  },
  footer: {
    tagline:
      "Find a verified doctor in Nepal, see the fee, and book a clinic visit or video call.",
    careHeading: "Care",
    companyHeading: "Neel",
    legalHeading: "Legal",
    book: "Book an appointment",
    howWeVerify: "How we verify doctors",
    privacy: "Privacy policy",
    terms: "Terms of use",
    disclaimer:
      "Neel helps you find and book doctors. Information on this site is general and doesn't replace advice from a doctor.",
    copyright: "© Neel. [PLACEHOLDER legal entity name and registration number]",
  },
  home: {
    metaTitle: "Find and book a verified doctor in Nepal",
    hero: {
      title: "See a doctor, then rest easy.",
      lead: "Find a doctor registered with the Nepal Medical Council, see the fee before you book, and choose a clinic visit or a video call.",
    },
    search: {
      heading: "Search for a doctor",
      specialtyLabel: "Who do you need to see?",
      specialtyAny: "Any doctor",
      cityLabel: "Where?",
      cityAny: "Anywhere in Nepal",
      submit: "Search doctors",
      callbackPrompt: "Prefer to talk?",
      callbackLink: "Ask us to call you",
    },
    modes: {
      title: "Visit a clinic or talk by video",
      clinic: {
        title: "Clinic visit",
        body: "See the doctor in person at a clinic or hospital near you.",
        cta: "Find clinic doctors",
      },
      video: {
        title: "Video call",
        body: "Talk to a doctor from home on your phone. Good for follow-ups and questions that don't need a physical examination.",
        cta: "Find video doctors",
      },
    },
    symptoms: {
      title: "What's bothering you?",
      lead: "Choose what's closest and we'll show the right kind of doctor.",
      notSure:
        "Not sure who to see? Start with a general physician. They can refer you to a specialist if needed.",
    },
    steps: {
      title: "How booking works",
      items: [
        {
          title: "Choose a doctor",
          body: "Compare doctors by speciality, location, languages and fee.",
        },
        {
          title: "Book and pay",
          body: "Pick a time. Pay online with eSewa, Khalti, IME Pay or ConnectIPS, or pay at the clinic.",
        },
        {
          title: "See your doctor",
          body: "Visit the clinic or join the video call. We'll send an SMS reminder the evening before.",
        },
      ],
    },
    trust: {
      title: "Why you can trust who you see",
      verified: {
        title: "Registration checked",
        body: "Before a doctor can take bookings, we check their Nepal Medical Council (NMC) registration and show the number on their profile.",
        link: "How we verify doctors",
      },
      fees: {
        title: "Fees shown up front",
        body: "You see the consultation fee before you book. If the clinic confirms the final amount at your visit, we tell you.",
      },
      privacy: {
        title: "Your details stay private",
        body: "We only ask for what the doctor needs, and we never sell your information.",
        link: "Read our privacy policy",
      },
    },
    help: {
      title: "Booking for someone else?",
      body: "Many people book for a parent or relative. You can add their details when you book, or ask us to call you and help.",
      cta: "Ask us to call you",
      phoneLabel: "Or call us:",
      phone: "[PLACEHOLDER phone number]",
    },
  },
  doctors: {
    metaTitle: "Find a doctor",
    metaDescription:
      "Search doctors in Nepal by speciality, city and visit type. See each doctor's NMC registration number and fee before you book.",
    title: "Find a doctor",
    lead: "Choose who you need, where, and whether you'd like a clinic visit or a video call.",
    sample: {
      title: "Sample listings",
      body: "Neel hasn't launched yet. These doctors are placeholders that show how listings will look. They aren't real people.",
    },
    filters: {
      heading: "Filter doctors",
      specialty: "Speciality",
      specialtyAny: "Any speciality",
      city: "City",
      cityAny: "Anywhere in Nepal",
      mode: "Visit type",
      modeAny: "Clinic or video",
      apply: "Show doctors",
      clear: "Clear filters",
    },
    results: {
      heading: "Results",
      countOne: "1 doctor",
      countOther: "{count} doctors",
      loading: "Loading doctors…",
      emptyTitle: "No doctors match these filters",
      emptyBody: "Try removing a filter, or ask us to call you and we'll help you find someone.",
      emptyCta: "Ask us to call you",
    },
    modes: {
      clinic: "Clinic visit",
      video: "Video call",
    },
    card: {
      sampleBadge: "Sample",
      nmc: "NMC no.",
      languages: "Speaks",
      fee: "Fee",
      viewProfile: "View profile",
      viewProfileOf: "View profile of {name}",
      book: "Book",
      bookWith: "Book with {name}",
    },
  },
  doctor: {
    metaDescription: "{name}, {specialty} in {city}. See registration, visit types, languages and fee before you book.",
    back: "All doctors",
    bio: "[DOCTOR BIO PLACEHOLDER: written by the doctor and checked by Neel before publishing]",
    registration: {
      title: "Registration",
      body: "Nepal Medical Council registration number:",
      link: "How we verify doctors",
    },
    qualifications: "Qualifications",
    location: "Where they see patients",
    visitTypes: "Visit types",
    languages: "Languages",
    fee: {
      title: "Consultation fee",
      note: "If the clinic charges a different amount at your visit, we'll tell you before you go.",
    },
    book: "Book an appointment",
    disclaimer:
      "Profiles help you choose a doctor. They don't replace a consultation, and Neel doesn't give medical advice.",
  },
  services: {
    metaTitle: "Services",
    metaDescription:
      "Book clinic visits and video calls with verified doctors in Nepal, book for family members, or ask us to call you and help.",
    title: "What you can do with Neel",
    lead: "Neel is a booking service. We help you find a doctor and get an appointment. The care itself comes from the doctor.",
    items: [
      {
        key: "clinic",
        title: "Book a clinic visit",
        body: "Choose a doctor near you, pick a time, and see them in person at their clinic or hospital.",
        cta: "Find clinic doctors",
      },
      {
        key: "video",
        title: "Book a video call",
        body: "Talk to a doctor from home on your phone. Useful for follow-ups, reports and questions that don't need an examination. The doctor will tell you if you need to be seen in person.",
        cta: "Find video doctors",
      },
      {
        key: "family",
        title: "Book for someone else",
        body: "Add a parent, child or relative when you book. We'll send reminders to you, and to them if you'd like.",
        cta: "Book an appointment",
      },
      {
        key: "callback",
        title: "Get help booking",
        body: "Not comfortable booking online, or not sure which doctor you need? Leave your number and our team will call you.",
        cta: "Ask us to call you",
      },
    ],
    specialtiesTitle: "Specialities",
    specialtiesLead: "Browse doctors by the kind of care you're looking for.",
    notCovered: {
      title: "What Neel doesn't do",
      items: [
        "We aren't an emergency service. In an emergency, call 102 for an ambulance.",
        "We don't diagnose, prescribe or give medical advice. Only your doctor can.",
        "We don't sell medicines or lab tests.",
      ],
    },
  },
  about: {
    metaTitle: "About Neel",
    metaDescription:
      "Why Neel exists, how we check every doctor's Nepal Medical Council registration, and how we handle your information.",
    title: "About Neel",
    lead: "Neel means indigo, the colour of the evening sky over still water. We want booking a doctor to feel that calm: clear choices, honest fees, and no surprises.",
    why: {
      title: "Why we're building Neel",
      body: [
        "Finding the right doctor in Nepal often means asking around, calling several clinics, and turning up without knowing the fee. Many people also book for parents or relatives who live somewhere else.",
        "Neel puts the information you need in one place, in Nepali and English, so you can choose with confidence and spend your energy on getting better.",
      ],
    },
    principles: {
      title: "What we promise",
      items: [
        { title: "Only registered doctors", body: "Every doctor's Nepal Medical Council registration is checked before they can take bookings." },
        { title: "Fees before you book", body: "You see the consultation fee up front, with no hidden booking charge." },
        { title: "Your choice of language", body: "Everything you need to book is available in Nepali and English." },
        { title: "Privacy by default", body: "We collect only what the doctor needs and never sell your information." },
      ],
    },
    verify: {
      title: "How we verify doctors",
      lead: "Before a doctor's profile goes live, our team:",
      steps: [
        { title: "Collects their registration", body: "The doctor gives us their Nepal Medical Council (NMC) registration number and a copy of their certificate." },
        { title: "Confirms it with the NMC", body: "We check that the registration is current and that the name and speciality match. The NMC doesn't offer a public online lookup, so we confirm directly." },
        { title: "Checks their identity", body: "We match the certificate to the doctor's official ID." },
        { title: "Rechecks every year", body: "Registrations are checked again each year. If one lapses, the profile is hidden until it's renewed." },
      ],
      note: "The NMC number is shown on every doctor's profile so you can check it yourself.",
    },
    company: {
      title: "Who we are",
      body: "[PLACEHOLDER: company name, registration number, office address and team details]",
    },
  },
  notFound: {
    metaTitle: "Page not found",
    title: "We couldn't find that page",
    body: "The link may be old or mistyped.",
    home: "Go to the home page",
  },
};

export default en;
export type Dictionary = typeof en;

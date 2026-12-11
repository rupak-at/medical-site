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
  notFound: {
    metaTitle: "Page not found",
    title: "We couldn't find that page",
    body: "The link may be old or mistyped.",
    home: "Go to the home page",
  },
};

export default en;
export type Dictionary = typeof en;

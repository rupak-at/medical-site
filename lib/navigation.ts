export const paths = {
  home: "/",
  services: "/services",
  doctors: "/doctors",
  about: "/about",
  contact: "/contact",
  privacy: "/privacy",
  terms: "/terms",
} as const;

export const mainNav = [
  { label: "Services", href: paths.services },
  { label: "Doctors", href: paths.doctors },
  { label: "About", href: paths.about },
  { label: "Contact", href: paths.contact },
] as const;

/** Pages that open on a dark full-bleed photo, so the header starts with white text. */
export const overlayHeaderPaths: readonly string[] = [paths.home];

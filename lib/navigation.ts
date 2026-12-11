/** Site paths without the locale prefix. Use with localePath(). */
export const paths = {
  home: "/",
  doctors: "/doctors",
  services: "/services",
  about: "/about",
  howWeVerify: "/about#how-we-verify",
  contact: "/contact",
  callback: "/contact#callback",
  book: "/book",
  privacy: "/privacy",
  terms: "/terms",
} as const;

export const mainNav = [
  { key: "doctors", path: paths.doctors },
  { key: "services", path: paths.services },
  { key: "about", path: paths.about },
  { key: "contact", path: paths.contact },
] as const;

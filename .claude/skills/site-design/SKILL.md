---
name: site-design
description: Design brief, rules and decisions for this healthcare demo site (a private healthcare company in Nepal with doctors, services and home visits, contacted through WhatsApp). Use before designing, restyling or building any page or component, choosing fonts, colours, images or layout, or adding a UI component library.
---

# Design for this site

## The brief

- **What:** a demo website for a private healthcare company in Nepal. It has doctors and services such as emergency and urgent care and doctors' home visits. Visitors contact the company through **WhatsApp**.
- **What it doesn't have:** online booking forms, medicine ordering or payments.
- **Who judges it:** a business owner deciding whether to pay for this site. Within 5 seconds it must feel **smooth, relaxed, premium and trustworthy**, and "worth the money".
- **Who uses it:** families in Nepal, often arranging care for parents.
- **Language:** English only.
- **Brand:** "Neel" and its logo are placeholders that may change. Every brand value lives in `app/tokens.css`, so swapping takes minutes.
- **Motion:** follow the `site-motion` skill.

## What premium means here

- **Typography does the heavy lifting.** Use few words, set large, with tight display tracking. One idea per screen.
- **Space:** generous whitespace. Desktop sections are about 120–160px tall in padding; mobile sections about 72–96px.
- **Colour:**
  - Mostly white or a warm off-white and deep ink.
  - One brand colour, used rarely and on purpose.
  - The WhatsApp CTA may use its own green, only on that button.
- **Photography:**
  - Large photos: full-bleed or in big frames.
  - One consistent colour grade.
  - They show care, homes, hands and calm moments, not posed stock smiles.
  - Photos carry the emotion and the motion (image reveals, parallax).
- **Layout:**
  - Editorial and asymmetric, built on a 12-column grid.
  - No two neighbouring sections share a layout.
  - Mix full-bleed images, split screens, a single large statement, and lists.
- **Interface:** restrained. Use hairlines or no borders, a small radius, and shadows only on things that float (header, menu, dialog).
- **Details:**
  - Optical alignment.
  - Tabular figures for times and phone numbers.
  - Hanging punctuation in big quotes.
  - Consistent vertical rhythm.

## Never (these made earlier versions look like AI slop)

- The same banner, breadcrumb and card grid on every page
- Icons in coloured circles, or grids of identical icon cards
- Wrapping every section in a card, or nesting cards
- Pills and badges everywhere, or loud "Sample" chips. Placeholders are marked quietly but clearly.
- Gradient washes, glassmorphism, glows, or emoji used as icons
- An eyebrow label above every heading, "→" on every link, or "A · B · C" meta strings
- Default fonts: Inter, Roboto, Poppins, Montserrat, Open Sans
- From AGENTS.md: invented doctors, credentials, ratings, statistics or testimonials presented as real, and stock faces presented as specific doctors

## System

- **Grid:**
  - 12 columns, with content up to about 1320px wide.
  - Gutters of 24px on mobile and 32px on desktop.
  - Body text at most 68ch wide.
- **Type:**
  - At most two families.
  - Display sizes use `clamp()` up to about 96–120px for the hero.
  - Display tracking -0.02 to -0.03em.
  - Body text 17–18px with 1.6 line height.
  - The exact pair is in "Decisions" below.
- **Components:**
  - shadcn/ui on Radix primitives for behaviour: accordion, dialog or sheet, navigation menu, tabs. Restyle them to our tokens and never ship shadcn's default look.
  - Animated pieces may borrow ideas from Magic UI or Motion Primitives only if they pass the `site-motion` "Never" list. No Aceternity-style effects.
- **Icons:** lucide at 1.5 stroke, inline with text and functional, never decorative tiles.
- **Images:**
  - Always `next/image` with `sizes`.
  - Licensed (credits in `docs/image-credits.md`).
  - Meaningful alt text.

## Content model

- **Home:**
  - A hero with a one-sentence promise, a WhatsApp CTA and "Our services".
  - Services.
  - The scroll story "How a home visit works".
  - A preview of the doctors.
  - Standards and trust, without fake statistics.
  - The areas covered.
  - FAQ.
  - A closing CTA.
- **Doctors:** a list and a profile for each. Every doctor has a **"Chat on WhatsApp"** button with a ready-made message, for example "Hello, I'd like to consult Dr X." Placeholder doctors are clearly marked.
- **Services:** one page per service, or one page with anchored sections. Every service ends in a WhatsApp CTA.
- **WhatsApp links:**
  - Format: `https://wa.me/<number in international format, no + or spaces>?text=<URL-encoded message>`.
  - Build them in one helper and keep the number in `lib/data/contact.ts`.
  - Until the client provides a real number, use an obvious placeholder. Never use a random real-looking number.
- **Emergency notice (AGENTS.md):** "In a life-threatening emergency, call 102 for an ambulance". It stays visible even if the company offers urgent care.
- **Disclaimers:** health information is general and doesn't replace a consultation.

## Process

1. Before building a page or section, sketch two layouts in ASCII and choose the one that isn't the default you'd produce for any similar site.
2. Build it, then take Playwright screenshots on desktop (1440) and mobile (390).
3. Critique the screenshots against "Never" and fix what fails before showing the user.
4. Show the user the home page before building the rest.
5. Record every lasting choice under "Decisions", so later sessions follow it.

## Decisions

- 2026-12-13: English only.
- 2026-12-13: No booking or forms. Contact goes through WhatsApp.
- 2026-12-13: Neel and its logo are placeholders.
- 2026-12-13: Motion should be "vibey": image reveals, parallax and a scroll-driven process story. Calm, never flashy.
- 2026-12-13: **Direction B, "Clear sky", chosen.** The reference is `docs/design/previews/b-clear-sky.html`; build the real site to match it.
  - Type: **Plus Jakarta Sans** for everything (the user asked for a rounder face on 2026-12-13). Display at 600 with tight tracking (-0.04em on the hero), body at 400 and 500. The comparison is in `docs/design/previews/screens/font-comparison.jpg`; the alternatives were Nunito, Figtree, Outfit and Roboto.
  - Colour: white, navy ink `#0B1630`, accent blue `#2E4BD8`, soft wash `#F2F4FA`, sun `#F2B544` for small highlights, and WhatsApp green `#1F8F55` only on WhatsApp buttons.
  - Shape: photos with a 22px radius, buttons with a 14px radius.
  - The home page runs in this order: full-screen Himalaya hero; facts strip; word-by-word statement with two drifting photos; services list that swaps a large photo on hover or focus; navy process story; doctor cards; full-bleed "Where we visit" photo band; FAQ; dark rounded closing CTA with photo; four-column footer.
- 2026-12-13: The user approved the hero as is ("perfect"). Don't change it without asking.
- 2026-12-13: **Header exception to "Never":** the header stays fixed while scrolling and turns to frosted glass (white at about 72% with backdrop blur) once the page scrolls. It doesn't hide on scroll down. The user asked for this. Glass is allowed on the header only.
- 2026-12-13: The user approved **stock portraits with synthetic Nepali names** on doctor cards for the demo. The doctors section must always carry a visible note: "Sample profiles with stock photos. These are not real doctors."
- 2026-12-13: Process story on wide screens: step titles as a list, and only the active step's description, shown in a fixed slot under the list, so it fits a 1280×720 screen.
- 2026-12-13: **Built in Next.js.** The home page follows the preview section by section.
  - Inner pages open with a large title on white (`components/sections/page-intro.tsx`); only the home page has a photo hero, so only `/` gets the white-text header over a photo (`overlayHeaderPaths` in `lib/navigation.ts`).
  - Services is one page with anchored sections and a sticky index. Doctors is a grid of six sample profiles, and each profile has a WhatsApp button with the doctor's name in the message.
  - Content lives in `lib/data/*.ts`, photos in `assets/photos/`, and WhatsApp links come from `lib/whatsapp.ts` (number in `lib/data/contact.ts`, `null` until the client provides one).
- 2026-12-13: **Header refined to an Apple-like bar** at the user's request ("simple, premium, not flashy"): 14px links centred between logo and button, the current page marked with a small dot, a compact rounded WhatsApp button, and light or navy glass depending on the section underneath. Don't add more to it.

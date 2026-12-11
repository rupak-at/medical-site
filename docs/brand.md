# Brand: Neel (नील) (draft, awaiting final approval)

Built from the findings in [research.md](research.md), including the [Nepal section](research.md#nepal-launch-market-added-2026-12-11). Everything here is original. No name, colour, logo or layout is taken from a reviewed site.

**See it:** [`brand/logo.png`](brand/logo.png) (logo sheet) and [`brand/preview.html`](brand/preview.html) (colours, type and components, using the real tokens from `app/tokens.css`).

**Decisions so far:** name **Neel**, launch market **Nepal only**, languages **English and Nepali**, logo **B · Evening lake**, main colour **indigo** (chosen after the Nepal colour audit).

---

## 1. Name

**Neel (नील)** means indigo, the deep blue of the sky and of still water at dusk, and of the dye made in South Asia for centuries. It's short, easy to say and type in both English and Nepali, and gives the brand its colour.

- **Conflict check:** a quick search found [no Nepal health provider named Neel](https://wikiwand.com/en/articles/List_of_hospitals_in_Nepal). **This is not a trademark search.** Before launch: a trademark search with Nepal's Department of Industry, and checks on `neel.com.np` / `neel.health` and social handles.
- **Things to know:**
  - Neel is a common boy's name, which makes it friendly but harder to search for. Always pair it with a descriptor in early marketing ("Neel: find a doctor in Nepal").
  - नील also appears in नीलडाम (bruise). It's a mild association, but worth checking with a few Nepali speakers.

Other names considered: Nabz, Nadi, Neemly, Chhaya and Saathi Care (see git history for the comparison).

---

## 2. Positioning

**Audience**
- **Primary:** adults in Nepal (Kathmandu Valley, Pokhara, Biratnagar, Bharatpur and other cities) who book care for themselves *and for family*, especially ageing parents. Mostly on mobile, often on slower connections.
- **Secondary:** older adults booking for themselves, who need large text, Nepali, and a phone number to call.
- **Also:** Nepalis abroad booking care for family at home ([migrant workers already consult doctors in Nepal online](https://kathmandupost.com/national/2026/11/28/inside-nepal-s-growing-digital-healthcare-industry)).
- **Later:** doctors and clinics joining the platform.

**Promise:** *Know who you're seeing and what it costs before you book.*
- Every doctor's Nepal Medical Council (NMC) registration is checked, and we show the number.
- The fee is shown in रु before you book. Pay with the wallets people already use.
- Clinic visit or video call: you choose.
- Calm by design: no pop-ups, no upselling inside a care journey.

**Working tagline (draft):** *Care that lets you rest.* / *ढुक्क हुनुहोस्, हामी छौं।* (Nepali draft, roughly "Rest easy, we're here". Needs native-speaker review.)

### Tone of voice

| Trait | Do | Don't |
|---|---|---|
| **Calm** | "In an emergency, call 102 for an ambulance." | "⚠️ URGENT? Get help NOW!" |
| **Plain** | "See a doctor by video today." | "Leverage our omnichannel teleconsultation ecosystem." |
| **Honest** | "Fee: रु [amount]. The clinic confirms the final fee at the visit." | "Nepal's best doctors at the lowest prices!" |
| **Respectful** | "Booking for a parent? Add their details here." | "Hey there! 👋 Let's get you sorted!" |
| **Warm** | "We'll send an SMS reminder the evening before." | "Notification scheduled." |

Writing rules: sentence case everywhere, with no ALL-CAPS labels. Short sentences. Name the action on buttons ("Book video visit", not "Submit"). No medical advice, no superlatives ("best", "top", "No. 1"), and no invented numbers.

---

## 3. Languages: English and नेपाली

Most Nepali health sites lead with English because doctors, medical terms and younger city users are comfortable with it. But the person booking is often doing it *for a parent*, and many people outside the cities read Nepali more easily. Only one Nepali platform ([Mero Doctor](https://merodoctor.com/)) offers a real language switch. That's a gap.

**Plan**
- **Both languages from launch**, with a visible **"नेपाली / English"** switch in the header (not hidden in a menu). Each language has its own URL (`/en/...`, `/ne/...`) so pages can be shared and found in search.
- **In both languages at launch:** all interface text, the whole booking flow, the emergency notice, disclaimers, privacy text and doctor profile fields.
- **English first, Nepali later:** long health articles (each marked "नेपाली अनुवाद आउँदैछ" until translated).
- **Translation by people, not machines**, reviewed by a native speaker. Use everyday spoken Nepali (बोलचालको नेपाली) with the respectful **तपाईं** form, and keep English medical words people actually use (OPD, X-ray, video call).

**Local formats**
- **Dates:** show B.S. and A.D. together on anything to do with appointments, in the pattern *[B.S. day month year] · [A.D. day month year]*. Conversions must come from a tested library, never hand-calculated.
- **Money:** रु 1,500 in Nepali, Rs. 1,500 in English. NPR only.
- **Numbers:** Latin digits for phone numbers and codes in both languages, because they're easier to dial and copy. Devanagari digits in Nepali running text are an **open question for user testing**.
- **Phone:** +977 format, and a tap-to-call link everywhere a number appears.

---

## 4. Colour system

**Neel (indigo)** is the main colour: calm, deep, and used by none of the Nepali platforms reviewed (they use red/pink, teal/green and plum). **Haldi (turmeric)** is the warmth, the evening sun in the logo. **Neem (leaf green)** supports, for healing and nature, used sparingly. The greys carry a slight indigo tint so everything sits together.

All ratios were computed with the WCAG 2.x formula. AA needs **4.5:1** for normal text, **3:1** for large text and for non-text UI such as borders and focus rings.

### Palette

| Token | Hex | Role |
|---|---|---|
| `paper` | `#FFFFFF` | Page background |
| `rice` | `#F7F7F4` | Alternate section background |
| `stone-100` | `#EDEEF2` | Subtle fills, disabled backgrounds |
| `stone-200` | `#DDDFE6` | Decorative dividers only |
| `stone-500` | `#6C7180` | Form control borders |
| `stone-600` | `#535868` | Secondary text |
| `ink` | `#1C2030` | Body text and headings |
| `neel-50` / `neel-100` | `#EEF0F8` / `#DCE1F1` | Indigo tints |
| `neel-600` | `#3B4B8F` | Supporting indigo |
| **`neel-700`** → `primary` | `#2E3B73` | **Primary:** main buttons, links, logo |
| `neel-800` → `primary-strong` | `#232D57` | Primary hover / pressed |
| `neel-900` | `#1A2142` | Footer, deep sections |
| `neem-50` / `neem-100` | `#F1F6EF` / `#E1ECE0` | Green tints |
| **`neem-700`** → `secondary` | `#2C5527` | **Secondary:** supporting emphasis |
| `haldi-100` / `haldi-300` / **`haldi-400`** → `accent` | `#FCEFC7` / `#F4CD5E` / `#E9B330` | **Accent:** logo sun, highlights, focus ring. Never text on light backgrounds. |
| `success` / `success-bg` | `#1E6B52` / `#E5F3EC` | Confirmations |
| `warning` / `warning-bg` | `#7A4E00` / `#FDF1D8` | Cautions |
| `error` / `error-bg` | `#B42318` / `#FDECEA` | Errors, emergency icon |
| `info` / `info-bg` | `#2E4C8F` / `#EAF0FB` | Information, disclaimers |

**Components use the role names** (`bg-primary`, `text-on-primary`, `bg-accent` …), not the palette names. Changing the brand colour later is then a one-line change in `app/tokens.css`.

### Approved text/background pairs

| Text | Background | Ratio | Use |
|---|---|---|---|
| ink | paper | **16.17:1** | Body text |
| ink | rice | **15.07:1** | Body on alternate sections |
| ink | neel-50 | **14.21:1** | Text on indigo tint |
| ink | neem-50 | **14.76:1** | Text on green tint |
| ink | haldi-100 | **14.10:1** | Highlighted note |
| ink | haldi-300 | **10.58:1** | Highlight chip |
| ink | haldi-400 | **8.44:1** | Accent block |
| stone-600 | paper | **7.09:1** | Secondary text |
| stone-600 | rice | **6.60:1** | Secondary text on alternate sections |
| stone-600 | stone-100 | **6.11:1** | Text on disabled fill |
| stone-600 | neel-50 | **6.23:1** | Secondary text on indigo tint |
| neel-700 | paper | **10.56:1** | Links, indigo text |
| neel-700 | rice | **9.84:1** | Links on alternate sections |
| neel-700 | neel-50 | **9.28:1** | Text on indigo tint |
| neel-800 | neel-100 | **10.15:1** | Selected states |
| **paper** | **neel-700** | **10.56:1** | **Primary button** |
| paper | neel-800 | **13.25:1** | Primary button hover |
| paper | neel-900 | **15.67:1** | Footer text |
| haldi-300 | neel-900 | **10.25:1** | Footer links |
| haldi-300 | neel-700 | **6.91:1** | Warm text on indigo |
| neem-700 | paper | **8.62:1** | Green text |
| paper | neem-700 | **8.62:1** | Green button |
| neem-800 | neem-100 | **9.63:1** | Text on green tint |
| success | success-bg / paper | **5.60:1** / **6.40:1** | Success |
| warning | warning-bg / paper | **6.43:1** / **7.20:1** | Warning |
| error | error-bg / paper | **5.75:1** / **6.57:1** | Error |
| info | info-bg / paper | **7.21:1** / **8.25:1** | Info |

### Non-text contrast (3:1 needed)

| Element | Against | Ratio |
|---|---|---|
| stone-500 control border | paper / rice | **4.87:1** / **4.54:1** |
| neel-700 icons and controls | paper | **10.56:1** |
| Focus ring: ink inner ring | paper | **16.17:1** |
| Focus ring: haldi outer ring | ink inner ring | **8.44:1** |
| Focus ring: haldi outer ring | primary button | **5.51:1** |
| Focus ring: haldi outer ring | footer (neel-900) | **8.17:1** |
| ~~haldi-400 alone~~ | paper | ~~1.92:1~~ ❌ which is why the ring always pairs haldi with ink |

### Colour rules
- **Never use colour alone** to carry meaning. Status always has an icon and words.
- `info` is close to the brand indigo, so info messages always carry an "i" icon and a title.
- `stone-200` is for decoration only. Control borders use `stone-500`.
- The emergency notice uses `ink` text with a single `error`-coloured icon. It stays calm and doesn't use a red banner, so the site never looks like an emergency service.
- **Dark mode** is out of scope for v1. It needs its own contrast-checked palette.

---

## 5. Typography

| Role | English | Nepali | Settings |
|---|---|---|---|
| Headings | **Anek Latin** | **Anek Devanagari** | weight 600, width 87.5 |
| Body | **Noto Sans** | **Noto Sans Devanagari** | 400 regular, 600 for emphasis |

- Anek comes from Ek Type, an Indian foundry, and is drawn as one family across scripts, so English and Nepali headings look like they belong together. None of the reviewed sites use it.
- Noto Sans is very legible on low-end phones and has a matching Devanagari design.
- All four fonts load through `next/font` (self-hosted, no requests to Google from visitors). The Devanagari fonts **aren't preloaded**; browsers fetch them only when Nepali text appears.
- The font stacks put Latin first, then Devanagari, so mixed text ("OPD टिकट") uses the right font for each character automatically.

### Type scale (18px body, ratio about 1.25)

| Token | Size | Line height (English) | Use |
|---|---|---|---|
| `text-5xl` | 48 → 72px (fluid) | 1.02 | Display, one per page at most |
| `text-4xl` | 40 → 56px (fluid) | 1.08 | H1 |
| `text-3xl` | 36px | 1.15 | H2 |
| `text-2xl` | 30px | 1.25 | H3 |
| `text-xl` | 24px | 1.35 | H4, card titles |
| `text-lg` | 20px | 1.6 | Lead paragraphs |
| `text-base` | **18px** | 1.65 | **Body** |
| `text-sm` | 16px | 1.55 | Labels, hints, secondary text |
| `text-xs` | 14px | 1.5 | Captions and legal only. **The minimum size.** |

**Nepali line height** is set automatically on anything with `lang="ne"`: **1.8 for body text and 1.3 for headings**, because Devanagari needs room for the headline bar (शिरोरेखा) and vowel marks.

Rules: body line length is at most **68 characters** (`max-w-measure`). Use tabular numbers for fees, times and dates. Headings use balanced wrapping. Don't style single words in a headline differently. Never use letter-spacing on Devanagari, because it breaks the headline bar.

---

## 6. Spacing, radius and shadow

**Spacing:** Tailwind's 4px scale (`p-1` = 4px … `p-24` = 96px), plus semantic tokens:

| Token | Value | Utility |
|---|---|---|
| Gutter | 16 → 32px (fluid) | `px-gutter` |
| Section spacing | 48 → 96px (fluid) | `py-section` |
| Page width | 72rem (1152px) | `max-w-page` |
| Text measure | 68ch | `max-w-measure` |
| Tap target | 44px minimum | `min-h-tap`, `min-w-tap` |

**Radius:** a hierarchy, not one value everywhere.

| Token | Value | Use |
|---|---|---|
| `rounded-control` | 10px | Buttons, inputs, selects |
| `rounded-card` | 16px | Cards, panels |
| `rounded-sheet` | 24px | Dialogs, mobile bottom sheets, feature panels |
| `rounded-pill` | full | Chips, badges and avatars only |

**Elevation:** structure comes from borders and background changes. Shadows are only for things that float above the page.

| Token | Use |
|---|---|
| `shadow-raised` | Sticky header and bottom bar once scrolled |
| `shadow-overlay` | Menus, dialogs, popovers |

---

## 7. Imagery and iconography

**Photography**
- Real people in Nepal in ordinary moments: a daughter on the phone booking for her father, a clinic waiting room in Lalitpur, a video call at a kitchen table, a parent in Pokhara getting an SMS reminder. Natural, soft evening light where possible, to echo the logo. All ages, ethnicities and regions of Nepal, with modest and respectful framing.
- **Avoid:** stock doctors posing with stethoscopes, doctor cut-outs on pastel tiles, posters with big numbers, mountain-and-prayer-flag tourism clichés, and anyone looking distressed or in pain.
- **Decision (11 Dec 2026):** the owner approved free-licence stock photos (Pexels) as general imagery until real photos exist, so the site reads as medical at a glance. Credits are in `docs/image-credits.md`. Stock faces are still never shown as specific doctors or patients.
- **Until licensed photos exist:** use clearly labelled placeholders. **Never present AI-generated or stock faces as real doctors or patients.** Doctor profiles use a neutral placeholder avatar until a real, consented photo is supplied.

**Icons**
- [Lucide](https://lucide.dev) (open source, ISC licence): 24px grid, 1.75px stroke, rounded joins, in `ink` or `primary`.
- Icons always come with a visible text label, except universally understood controls (close, search), which get an `aria-label`.
- **Don't use** the red cross or red crescent emblems, which are legally protected under the Geneva Conventions and national laws. Avoid the caduceus (a common misuse) and ECG-trace clichés.

**Graphic device:** the **ripple**, the two short horizontal lines from the logo. Use it as a quiet divider under one key heading per page at most. Never use it as general decoration.

---

## 8. Logo: B · Evening lake

![Neel logo sheet](brand/logo.png)

**Idea:** the sun resting on still water, with two soft ripples. Dusk on a lake is the moment the day slows down. The brand promise is the same: *care that lets you rest*. Indigo is the water and calm, turmeric is the warmth.

**Wordmark:** "neel" in lowercase Anek Latin Medium (weight 500, width 95). It's lighter and wider than the headings, so it feels quiet and friendly, and its stroke matches the mark's lines. The Nepali नील uses Anek Devanagari at the same settings. **Both are converted to outlines**, so the files render identically everywhere with no font needed. Anek is under the SIL Open Font License, which permits this.

**Files** (all in `docs/brand/`; they move to `public/` in Phase 3):

| File | Use |
|---|---|
| `neel-lockup.svg` | Primary logo: header, documents |
| `neel-lockup-reversed.svg` | On indigo backgrounds |
| `neel-lockup-bilingual.svg` | neel and नील, for Nepal-facing print, signage and the about page |
| `neel-mark.svg` | Mark alone, 32px and up |
| `neel-mark-white.svg` | Mark on indigo, e.g. the app icon |
| `neel-mark-small.svg` | **Simplified** mark (one ripple, thicker lines) for 16–24px: favicon, browser tab |

**Usage**
- Minimum size: 16px for the simplified mark, 32px for the full mark, 96px wide for the lockup.
- Clear space: the height of the sun on every side.
- Colours: indigo lines with a haldi-400 sun on light backgrounds, or white lines with a haldi-300 sun on indigo. No other colours, gradients, shadows or outlines.
- **A known risk:** sunset-over-water marks are common for hotels and travel brands. Keep the wordmark next to the mark in early use, and always place it in a clearly medical context, until Neel is recognised on its own.

**Signature motion (optional):** on the first page load only, the sun rises 4px into place and fades in (transform and opacity, about 600ms). It doesn't run when reduced motion is on.

---

## 9. Motion principles

Motion is **calm, short and meaningful**. It explains what changed and never performs.

| Token | Value | Use |
|---|---|---|
| `--duration-instant` | 100ms | Press feedback |
| `--duration-quick` | 160ms | Hover, focus, toggles |
| `--duration-base` | 240ms | Menus, accordions, dialogs |
| `--duration-slow` | 360ms | Route / view transitions (the ceiling) |
| `ease-standard` | `cubic-bezier(0.2, 0, 0, 1)` | Most movement |
| `ease-enter` / `ease-exit` | decelerate / accelerate | Things appearing / leaving |

**Rules**
1. Animate only `transform` and `opacity`.
2. **Respect `prefers-reduced-motion`.** Durations drop to 0, and view transitions are turned off globally (already built into `globals.css`).
3. Motion answers a person's action (open, expand, confirm, go to the next step). There's no decorative motion on load, except the one logo moment above.
4. **Banned:** auto-advancing carousels, parallax, scroll-triggered fade-ins on every section, bouncy or springy overshoot, and autoplaying video. If video is ever used, it needs visible pause controls.
5. Route changes use React's `<ViewTransition>`, with a gentle cross-fade (lateral moves) or a short slide (going deeper, e.g. list → doctor profile).

---

## 10. Brand-level patterns for Nepal

From [research.md → Patterns & gaps](research.md#patterns--gaps) and the Nepal audit. These apply to every page:

1. **Emergency notice:** a slim bar at the top of every page and a repeat in the footer. **"In an emergency, call 102 for an ambulance."** / **"आपतकालीन अवस्थामा एम्बुलेन्सका लागि १०२ मा फोन गर्नुहोस्।"** It's a tap-to-call link, in ink on rice with a single red phone icon. (Police is 100, fire is 101; they're listed on the help page.)
2. **No interruptions on arrival:** no pop-ups (3 of 5 Nepali sites have one), no promo carousels, no app-install banners. The cookie notice is inline, with equal-weight accept and reject buttons.
3. **Show verification, don't claim it:** each doctor shows their **NMC registration number** and the date we checked it, with a "How we verify doctors" page. The NMC has no public online lookup, so we explain our own check honestly.
4. **Fee before booking,** in रु, with a note when the clinic confirms the final amount. **Payment options are named up front:** eSewa, Khalti, IME Pay, ConnectIPS, card, and pay at clinic.
5. **"Request a callback"** as an alternative to online forms, for people who'd rather talk.
6. **A privacy promise next to forms:** one plain sentence next to any field that asks for health information. Every such form is marked *"Needs a secure backend before launch."*
7. **A health information disclaimer:** *"General information only. This doesn't replace advice from a doctor."* / *"यो सामान्य जानकारी मात्र हो। यसले डाक्टरको सल्लाहको ठाउँ लिँदैन।"*
8. **Placeholders are obvious:** `Dr. Placeholder Name`, `[TESTIMONIAL PLACEHOLDER]`, `[PLACEHOLDER]` fees. No invented doctors, ratings or statistics.

All Nepali text in this document is a draft that a native speaker must review before launch.

---

## 11. Implementation

| File | Contents |
|---|---|
| `app/tokens.css` | Raw tokens and colour **roles** as CSS variables. **The single source of truth.** |
| `app/globals.css` | Maps tokens into Tailwind `@theme` and **removes Tailwind's default colours, sizes, radii, shadows and easings**, so only brand values can be used. It also has base type, Nepali line heights, the focus ring and reduced-motion handling. |
| `app/layout.tsx` | Loads Anek Latin and Noto Sans (preloaded), plus Anek Devanagari and Noto Sans Devanagari (not preloaded), through `next/font`. |

Available utilities include `bg-primary`, `bg-primary-strong`, `bg-primary-tint`, `text-on-primary`, `bg-secondary`, `bg-accent`, `bg-accent-tint`, `text-ink`, `text-stone-600`, `border-stone-500`, `bg-rice`, `bg-neel-900`, `font-heading`, `text-base` … `text-5xl`, `rounded-control` / `rounded-card` / `rounded-sheet` / `rounded-pill`, `shadow-raised` / `shadow-overlay`, `ease-standard`, `px-gutter`, `py-section`, `max-w-page`, `max-w-measure`, and `min-h-tap`.

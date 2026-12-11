# Brand (draft, awaiting approval)

Built from the findings in [research.md](research.md). Everything here is original. No name, colour, logo or layout is taken from a reviewed site.

**Visual preview:** open [`docs/brand/preview.html`](brand/preview.html) in a browser. It uses the real tokens from `app/tokens.css`.

---

## 1. Name options

A quick web search was run for each name. **This is not a trademark search.** The chosen name needs a proper trademark and domain check in every launch country before it's used publicly.

| Name | Meaning and rationale | Conflict check |
|---|---|---|
| **Nabz** (recommended) | Hindi/Urdu for "pulse" (नब्ज़ / نبض). *Nabz pakadna*, "to read someone's pulse", also means to understand what someone really needs. That's the brand promise: listen first. Short, ownable, easy to type. | No health brand found. Bangla and Nepali speakers know *nadi* better. English speakers say it "nubz", which is fine. |
| Nadi | "Pulse" in Sanskrit, Nepali, Hindi and Bangla. Recognised across the region. | ⚠️ Strongly associated with *Nadi astrology* (palm-leaf fortune-telling), which is a risky link for a medical brand. Also a city in Fiji. |
| Neemly | From *neem*, the medicinal tree found across South Asia. Friendly in English. | ⚠️ Easily confused with the existing [Neem Health](https://apps.apple.com/app/id6759346632) app (US). |
| Chhaya | "Shade, shelter": a calm place to rest. | ⚠️ A [Chhaya Care Hospital](https://www.publicservicesmap.in/hospitals/centre/chhaya-care-hospital-mau-uttar-pradesh-hosp9p163659) exists in Uttar Pradesh. Spelling varies (Chaya / Chhaya), which hurts search and typing. |
| Saathi Care | "Companion". | ❌ High conflict: several existing Saathi health products, including a [government AI health project](https://aikosh.indiaai.gov.in/home/use-cases/details/project_saathi_scalable_ai_for_gender_responsive_health.html) and [myUpchar's Saathi app](https://medicaldialogues.in/saathi-online-healthcare-app-launched-in-up). Not recommended. |

The rest of this document assumes **Nabz**. Only the logo wordmark depends on the name.

---

## 2. Positioning

**Audience**
- **Primary:** adults (about 25–55) in South Asian cities and towns who book care for themselves *and for family*, especially ageing parents. Mostly on mobile, and many read English as a second language.
- **Secondary:** older adults booking for themselves, who need large text, simple steps and a phone number to call.
- **Later:** doctors and clinics joining the platform.

**Promise:** *Know who you're seeing and what it costs before you book.*
- Every doctor's registration is checked, and you can check it too.
- The fee is shown before you book.
- Clinic visit or video call: you choose.
- No pop-ups, no upselling inside a care journey.

**Working tagline (draft):** *Care that listens first.*

### Tone of voice

| Trait | Do | Don't |
|---|---|---|
| **Calm** | "In an emergency, call your local emergency number." | "⚠️ URGENT? Get help NOW!" |
| **Plain** | "See a doctor by video today." | "Leverage our omnichannel teleconsultation ecosystem." |
| **Honest** | "Fee: Rs. [amount]. The clinic confirms the final fee at the visit." | "Affordable care for everyone!" |
| **Respectful** | "Booking for a parent? Add their details here." | "Hey there! 👋 Let's get you sorted!" |
| **Warm** | "We'll send a reminder the evening before." | "Notification scheduled." |

Writing rules: sentence case everywhere, with no ALL-CAPS labels. Short sentences. Name the action on buttons ("Book video visit", not "Submit"). No medical advice, no superlatives ("best", "top", "most trusted"), and no invented numbers.

---

## 3. Colour system

The palette's names come from the region's own materials. **Neem** (leaf green): healing, everyday medicine. **Neel** (indigo dye): depth and trust, used for secondary roles. **Haldi** (turmeric): warmth, used sparingly as an accent. This deliberately avoids hospital blue, which nearly every reviewed site uses.

All ratios were computed with the WCAG 2.x formula. AA needs **4.5:1** for normal text, **3:1** for large text and for non-text UI such as borders and focus rings.

### Palette

| Token | Hex | Role |
|---|---|---|
| `paper` | `#FFFFFF` | Page background |
| `rice` | `#F6F7F3` | Alternate section background |
| `stone-100` | `#ECEEE8` | Subtle fills, disabled backgrounds |
| `stone-200` | `#DCDFD7` | Decorative dividers only |
| `stone-500` | `#6E7569` | Form control borders |
| `stone-600` | `#545B50` | Secondary text |
| `ink` | `#1D221C` | Body text and headings |
| `neem-50` / `neem-100` | `#F1F6EF` / `#E1ECE0` | Green tints |
| `neem-600` | `#3A6B33` | Supporting green |
| **`neem-700`** | `#2C5527` | **Primary:** main buttons, links |
| `neem-800` | `#213F1E` | Primary hover / pressed |
| `neel-50` / `neel-100` | `#EEF0F8` / `#DCE1F1` | Indigo tints |
| `neel-600` | `#3B4B8F` | Supporting indigo |
| **`neel-700`** | `#2E3B73` | **Secondary:** secondary buttons, tags |
| `neel-800` | `#232D57` | Footer, deep sections |
| `haldi-100` / `haldi-300` / **`haldi-400`** | `#FCEFC7` / `#F4CD5E` / `#E9B330` | **Accent:** highlights, focus ring. Never text on light backgrounds. |
| `success` / `success-bg` | `#1E6B52` / `#E5F3EC` | Confirmations |
| `warning` / `warning-bg` | `#7A4E00` / `#FDF1D8` | Cautions |
| `error` / `error-bg` | `#B42318` / `#FDECEA` | Errors, emergency icon |
| `info` / `info-bg` | `#2E4C8F` / `#EAF0FB` | Information, disclaimers |

### Approved text/background pairs

| Text | Background | Ratio | Use |
|---|---|---|---|
| ink | paper | **16.18:1** | Body text |
| ink | rice | **15.04:1** | Body on alternate sections |
| ink | neem-50 | **14.77:1** | Text on green tint |
| ink | neel-50 | **14.22:1** | Text on indigo tint |
| ink | haldi-100 | **14.11:1** | Highlighted note |
| ink | haldi-300 | **10.59:1** | Highlight chip |
| ink | haldi-400 | **8.44:1** | Accent block |
| stone-600 | paper | **7.03:1** | Secondary text |
| stone-600 | rice | **6.53:1** | Secondary text on alternate sections |
| stone-600 | stone-100 | **6.01:1** | Text on disabled fill |
| neem-700 | paper | **8.62:1** | Links, green text |
| neem-700 | rice | **8.01:1** | Links on alternate sections |
| neem-800 | neem-100 | **9.61:1** | Text on green tint |
| paper | neem-700 | **8.62:1** | Primary button |
| paper | neem-800 | **11.70:1** | Primary button hover |
| paper | neem-600 | **6.30:1** | Supporting green fill |
| neel-700 | paper | **10.56:1** | Indigo text, secondary button |
| paper | neel-700 | **10.56:1** | Filled secondary button |
| paper | neel-800 | **13.25:1** | Footer text |
| haldi-300 | neel-800 | **8.67:1** | Footer links |
| success | success-bg | **5.60:1** | Success message |
| success | paper | **6.40:1** | Success text |
| warning | warning-bg | **6.43:1** | Warning message |
| warning | paper | **7.20:1** | Warning text |
| error | error-bg | **5.75:1** | Error message |
| error | paper | **6.57:1** | Error text |
| info | info-bg | **7.21:1** | Info message |
| info | paper | **8.25:1** | Info text |

### Non-text contrast (3:1 needed)

| Element | Against | Ratio |
|---|---|---|
| stone-500 control border | paper | **4.76:1** |
| stone-500 control border | rice | **4.42:1** |
| Focus ring: ink inner ring | paper | **16.18:1** |
| Focus ring: haldi outer ring | ink inner ring | **8.44:1** |
| Focus ring: haldi outer ring | neem-700 button | **4.50:1** |
| ~~haldi-400 alone~~ | paper | ~~1.92:1~~ ❌ which is why the ring always pairs haldi with ink |

### Colour rules
- **Never use colour alone** to carry meaning. Status always has an icon and words.
- `success` (teal-green) is a different hue from `neem` (leaf green), but it's always labelled anyway.
- `stone-200` is for decoration only. Control borders use `stone-500`.
- The emergency notice uses `ink` text with a single `error`-coloured icon. It stays calm and doesn't use a red banner, so the site never looks like an emergency service.
- **Dark mode** is out of scope for v1. It needs its own contrast-checked palette.

---

## 4. Typography

| Role | Font | Settings | Why |
|---|---|---|---|
| Headings | **Anek Latin** (Ek Type, an Indian foundry) | weight 600, width 87.5 (semi-condensed), slight negative tracking at display sizes | Has character without being decorative. It comes in matching **Anek Devanagari** and **Anek Bangla** versions, so headings look the same across scripts. None of the reviewed sites use it. |
| Body | **Noto Sans** | 400 regular, 600 for emphasis | Very legible at small sizes on low-end phones. It has matching Noto families for Devanagari, Bengali and Urdu. |

Both are loaded with `next/font/google` (self-hosted, no requests to Google from visitors).

**Local scripts (when added):** Anek Devanagari and Anek Bangla for headings. Noto Sans Devanagari, Noto Sans Bengali, and Noto Nastaliq Urdu for body text (Urdu needs a line height of about 2.0 and right-to-left layout).

### Type scale (18px body, ratio about 1.25)

| Token | Size | Line height | Use |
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

Rules: body line length is at most **68 characters** (`max-w-measure`). Use tabular numbers for fees, times and dates. Headings use balanced wrapping and paragraphs use pretty wrapping. Don't style single words in a headline differently.

---

## 5. Spacing, radius and shadow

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

Cards use a `stone-200` border, not a shadow.

---

## 6. Imagery and iconography

**Photography**
- Real people from the region in ordinary moments: a daughter on the phone booking for her father, a clinic waiting room, a video call at a kitchen table. Natural light, real skin tones, all ages, modest and respectful framing.
- **Avoid:** stock doctors posing with stethoscopes, doctor cut-outs on pastel tiles, glossy lab close-ups, and anyone looking distressed or in pain.
- **Until licensed photos exist:** use clearly labelled placeholders. **Never present AI-generated or stock faces as real doctors or patients.** Doctor profiles use a neutral placeholder avatar until a real, consented photo is supplied.

**Icons**
- [Lucide](https://lucide.dev) (open source, ISC licence): 24px grid, 1.75px stroke, rounded joins, in `ink` or `neem-700`.
- Icons always come with a visible text label, except universally understood controls (close, search), which get an `aria-label`.
- **Don't use** the red cross or red crescent emblems, which are legally protected under the Geneva Conventions and national laws. Avoid the caduceus (a common misuse) and ECG-trace clichés.

**Graphic device:** the "beat", a single soft rise in a line, taken from the logo. Use it at most once per page, for example under a key heading. Never use it as general decoration.

---

## 7. Motion principles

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
3. Motion answers a person's action (open, expand, confirm, go to the next step). There is no decorative motion on load.
4. **One signature moment:** the logo's beat rises once on the first page load (transform only, about 600ms), and only when motion is allowed.
5. **Banned:** auto-advancing carousels, parallax, scroll-triggered fade-ins on every section, bouncy or springy overshoot, and autoplaying video. If video is ever used, it needs visible pause controls.
6. Route changes use React's `<ViewTransition>`, with a gentle cross-fade (lateral moves) or a short slide (going deeper, e.g. list → doctor profile).

---

## 8. Logo concept

**Idea:** two fingertips resting on a wrist, feeling a single beat. Taking a pulse is the oldest act of care: human, attentive, unhurried. The tilted fingertips stop the mark reading as a face (and so avoid any resemblance to face-based mascots). A small turmeric dot marks the moment of the beat.

**Wordmark:** "nabz" in lowercase Anek Latin SemiBold at width 87.5, which feels approachable rather than institutional.

**Files (drafts):**
- [`brand/logo-mark.svg`](brand/logo-mark.svg): the mark, 48×48 grid
- [`brand/logo-lockup.svg`](brand/logo-lockup.svg): mark plus wordmark. ⚠️ The wordmark is live text and must be **converted to outlines** before production; an SVG used as an `<img>` can't load web fonts.

**Usage:**
- Minimum size: 16px for the mark alone, 96px wide for the lockup.
- Clear space: one fingertip's width on every side.
- Colours: neem-700 on light, or white with a haldi-300 dot on neem-700 / neel-800. No other recolouring, no effects, no outlines.
- The mark was checked at 64, 32 and 16px on light and dark backgrounds.

---

## 9. Brand-level patterns (from the research gaps)

These come from [research.md → Patterns & gaps](research.md#patterns--gaps) and apply to every page:

1. **Emergency notice:** a slim bar at the top of every page and a repeat in the footer. *"In an emergency, call your local emergency number."* It uses ink on rice with a single red phone icon.
2. **No interruptions on arrival:** no pop-ups, promo carousels or app-install banners. The cookie notice is inline, with equal-weight accept and reject buttons.
3. **Show verification, don't claim it:** each doctor shows how they were verified (the registration body and number, once real data exists), with a "How we verify doctors" explainer.
4. **Fee before booking:** always shown, with a note when the clinic confirms the final amount.
5. **A privacy promise next to forms:** one plain sentence next to any field that asks for health information. Every such form is marked *"Needs a secure backend before launch."*
6. **A health information disclaimer:** *"General information only. This doesn't replace advice from a doctor."*
7. **Placeholders are obvious:** `Dr. Placeholder Name`, `[TESTIMONIAL PLACEHOLDER]`, `[PLACEHOLDER]` fees. No invented doctors, ratings or statistics.

---

## 10. Implementation

| File | Contents |
|---|---|
| `app/tokens.css` | Raw tokens as CSS variables. **The single source of truth.** |
| `app/globals.css` | Maps tokens into Tailwind `@theme` and **removes Tailwind's default colours, sizes, radii, shadows and easings**, so only brand values can be used. It also has base type, the focus ring and reduced-motion handling. |
| `app/layout.tsx` | Loads Anek Latin (with the `wdth` axis) and Noto Sans through `next/font`. |

Available utilities include `bg-neem-700`, `text-ink`, `text-stone-600`, `border-stone-500`, `bg-rice`, `font-heading`, `text-base` … `text-5xl`, `rounded-control` / `rounded-card` / `rounded-sheet` / `rounded-pill`, `shadow-raised` / `shadow-overlay`, `ease-standard`, `px-gutter`, `py-section`, `max-w-page`, `max-w-measure`, and `min-h-tap`.

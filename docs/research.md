# Competitor research: medical and health platforms

Researched 2026-12-11. This is for inspiration and pattern-finding only. Nothing here (names, logos, copy, imagery, colours or distinctive layouts) is to be copied.

## How this was done

- Each homepage was loaded in headless Chromium at desktop (1440×900) and mobile (390×844) sizes, and screenshots were reviewed by eye.
- A script recorded objective facts from the live page: heading and body fonts, font sizes, text and button colours with their contrast ratios, nav labels, whether a skip link and `<main>` landmark exist, images without `alt`, form inputs without labels, whether any CSS handles `prefers-reduced-motion`, and where the first Tab press lands.
- Load times are a single run from one network location. Treat them as a rough feel, not a benchmark.
- Limits: homepages only, no sign-up or booking flows were completed, and the contrast script cannot measure text that sits on photos or video (those were judged by eye).

## Sites reviewed

| # | Site | Type | Region |
|---|------|------|--------|
| 1 | [Mayo Clinic](https://www.mayoclinic.org/) | Hospital network + health library | US (global patients) |
| 2 | [Cleveland Clinic](https://my.clevelandclinic.org/) | Hospital network + health library | US, UAE, UK, Canada |
| 3 | [NHS website](https://www.nhs.uk/) | Public health information + services | England |
| 4 | [MedlinePlus](https://medlineplus.gov/) | Government health information | US |
| 5 | [One Medical](https://www.onemedical.com/) | Membership primary care, in-person + virtual | US |
| 6 | [Teladoc Health](https://www.teladochealth.com/) | Telehealth | US |
| 7 | [Zocdoc](https://www.zocdoc.com/) | Doctor search and booking | US |
| 8 | [Practo](https://www.practo.com/) | Doctor booking, video consults, labs | India |
| 9 | [Apollo 24/7](https://www.apollo247.com/) | Hospital group's digital platform: consults, pharmacy, labs | India |
| 10 | [Marham](https://www.marham.pk/) | Doctor booking, video consults | Pakistan |
| 11 | [Praava Health](https://www.praavahealth.com/) | Clinic and diagnostics network | Bangladesh |

---

## 1. Mayo Clinic: [mayoclinic.org](https://www.mayoclinic.org/)

- **Positioning:** a world-leading hospital for serious and complex conditions. The page title itself claims "The world's best hospital". The audience is patients (including international ones), clinicians, researchers and donors.
- **Information architecture:** the nav is split by audience: Care at Mayo Clinic, Health Library, For Medical Professionals, Research & Education, Giving. "Request appointment", Register/Log in and Search sit on the right. The homepage runs: hero → find diseases A–Z plus search → why Mayo → international patients → locations → featured care areas → giving → a large footer.
- **Visual language:** a light-weight (300) custom serif display at 76px, a system sans body at 20px, near-black text (#080808) on white, square corners, a calm photo/video hero, and a deep navy footer. It's restrained and editorial.
- **Trust signals:** a #1 hospital ranking (cited to Newsweek), research and education, international locations.
- **Accessibility and performance:** has a skip link and `<main>`, no images missing alt, handles reduced motion, body text contrast 20:1. A cookie modal covers the hero on first load, desktop and mobile. There's no meta description. It loaded in about 2s.
- **Works well:** large 20px body text. The A–Z condition browser alongside search. Clear audience split.
- **Weak:** the main action, "Request appointment", is a thin ghost button on a photo and the least prominent thing in the hero. The thin serif on imagery relies on the photo staying dark.

## 2. Cleveland Clinic: [my.clevelandclinic.org](https://my.clevelandclinic.org/)

- **Positioning:** a non-profit academic medical centre, "every life deserves world class care". It speaks to patients across several countries.
- **Information architecture:** a top utility bar with a location switcher (Abu Dhabi, Canada, Florida, London, Nevada, Ohio), a phone number and MyChart. Main nav: Find a Provider, Locations and Directions, Services, Patients and Visitors, Health Library, plus a solid "Appointments" button. The homepage runs: video hero → featured services grid with line icons → cold and flu seasonal card → **"Not sure where to go for care?"** helper → Get Care / Need Help cards with phone numbers → why us → health library → a large blue footer.
- **Visual language:** Roboto, a 48px headline in white on video, mid-blue links (#007BC2), generous white space, thin line icons, and a chat bubble.
- **Trust signals:** heritage ("more than 100 years"), international recognition, named service lines.
- **Accessibility and performance:** the video hero has a visible **Pause** button, which is good practice. The link blue reaches only 4.55:1, just passing AA. The "Closures & Updates" pill (black on blue) is **4.3:1, which fails AA**. No skip link or `<main>` landmark was found. Handles reduced motion. **The load event took about 12.8s**, the slowest site here.
- **Works well:** the "Not sure where to go for care?" triage helper. Phone numbers shown next to tasks. The pause control.
- **Weak:** heavy, slow page. Lots of empty white space between sections on desktop. Blue-and-white hospital look.

## 3. NHS website: [nhs.uk](https://www.nhs.uk/)

- **Positioning:** the public front door for health information and services in England: "Find information and services to help you manage your health".
- **Information architecture:** search is prominent in the header. Nav: Health A to Z, NHS services, Healthy living, Mental health, Care and support. The homepage is mostly a **task list**: order a repeat prescription, view test results, book a GP appointment, register with a GP. Then service finders (pharmacy, dentist, GP). Then **"Help from NHS 111"**, with "for a life-threatening emergency call 999".
- **Visual language:** Frutiger, **19px body text**, dark slate text (#212B32) on white, a strong NHS blue band, real photos of staff, underlined links everywhere, and buttons with a solid bottom edge.
- **Trust signals:** it is the official public service, so it doesn't need to claim trust. Content is plain and practical.
- **Accessibility and performance:** has a skip link and `<main>`. Body contrast is 14.4:1. Thick, high-contrast focus indicator. The cookie banner sits inline (not a blocking modal), and "accept" and "reject" are **equally prominent**. It loaded in about 4s.
- **Works well:** this is the accessibility benchmark. Plain language, task-first design, emergency signposting, readable type.
- **Weak:** institutional and dense. Little warmth or personality, and it isn't designed for booking a specific doctor.

## 4. MedlinePlus: [medlineplus.gov](https://medlineplus.gov/)

- **Positioning:** "Trusted Health Information for You" from the US National Library of Medicine. For patients and families.
- **Information architecture:** Health Topics, Drugs & Supplements, Genetics, Medical Tests, Medical Encyclopedia, plus a prominent **Español** link. A featured topic, then icon tiles. "Easy-to-read" and "multiple languages" sections.
- **Visual language:** Lucida Grande / Arial, a **12.8px base size**, a fixed-width centred column, green and blue icon tiles, and an official-government banner across the top.
- **Trust signals:** it's a government source, says so plainly, and explains "here's how you know".
- **Accessibility and performance:** has a skip link. No `<main>` landmark was found. Heading contrast is 10.4:1. It loaded in about 2.6s.
- **Works well:** dedicated easy-to-read content and multilingual content. Honest, ad-free information.
- **Weak:** dated layout. Small text. The page doesn't use the width of large screens.

## 5. One Medical: [onemedical.com](https://www.onemedical.com/)

- **Positioning:** membership primary care, "Primary care designed for you", with in-office and remote appointments.
- **Information architecture:** a slim nav (Locations, For You, For Business, Log in, Sign up), a single hero action ("Book an appointment"), then services (mental health, annual physical, pharmacy), why the office experience differs, a video, **the membership price stated openly**, and a closing "Become a patient" call to action.
- **Visual language:** a high-contrast serif display (72px) in bright blue on a warm off-white, a geometric sans body at 18px, deep teal-green pill buttons, candid warm photography, and a single large decorative arc line.
- **Trust signals:** insurance acceptance, transparent membership cost, a brand association.
- **Accessibility and performance:** has `<main>`, handles reduced motion, and the primary button is 8.8:1. The blue headline on off-white is **3.69:1, which passes only as large text**. No skip link was found. It loaded in about 5s.
- **Works well:** one clear action, price transparency, and warm, human imagery instead of clinical stock photos.
- **Weak:** promotional banners stack above the header. The headline colour would fail if used at body size.

## 6. Teladoc Health: [teladochealth.com](https://www.teladochealth.com/)

- **Positioning:** virtual care 24/7, "Connecting you to better health". It serves individuals, employers and health plans.
- **Information architecture:** the top nav splits by audience (Individuals, Organizations, Clinicians) with a deep mega-menu. The hero has two actions: **"Get care now"** and **"No insurance needed"**. Then a services grid (24/7 care, primary care, mental health, condition management, specialty, healthy habits), B2B outcome stats, member story cards, insurer logos, and an app download.
- **Visual language:** a serif display headline on full-bleed photography, a geometric sans body, a deep purple and violet palette with pill buttons, and soft lavender section backgrounds.
- **Trust signals:** insurer logos, scale statistics, member testimonials with a **disclaimer that results vary**.
- **Accessibility and performance:** has `<main>`, handles reduced motion, CTA contrast 6.1:1. Body paragraph text is grey **(#78879A) at 3.66:1, which fails AA**, and only 12.8px. No skip link was found. It loaded in about 1.8s.
- **Works well:** the "No insurance needed" action removes a common fear. Clear audience routing. Testimonials come with a disclaimer.
- **Weak:** small, low-contrast body text. The page leans toward B2B marketing.

## 7. Zocdoc: [zocdoc.com](https://www.zocdoc.com/) (not audited live)

The homepage returned a bot-verification page to our headless browser and HTTP 403 to a plain fetch, so the notes below come from published coverage of Zocdoc's redesign, not a live audit.

- **Positioning:** find and book local doctors who take your insurance.
- **Information architecture:** a horizontal homepage search bar built around specialty, location and insurance. Search results show round provider headshots and **in-network / out-of-network markers** ([Zocdoc announcement](https://www.zocdoc.com/about/?p=1249), [Inc.](https://www.inc.com/zoe-henry/why-this-billion-dollar-new-york-startup-is-rebranding.html)).
- **Visual language:** a bright yellow brand with a friendly illustrated face ("Zee") as the logo, avatar and welcome face, designed to make healthcare feel less cold ([Fast Company](https://www.fastcompany.com/3056755/zocdocs-new-identity-puts-a-friendly-face-on-health-care)).
- **Trust signals:** patient reviews on provider profiles, and the number of insurance plans accepted.
- **Accessibility:** the verification wall itself relies on a visual slider, but it does offer an audio alternative.
- **Works well:** insurance-first search answers the patient's first practical question ("can I afford this doctor?"). Personality without looking clinical.
- **Weak:** couldn't assess.

## 8. Practo: [practo.com](https://www.practo.com/)

- **Positioning:** India-wide booking and video consultations: "India's top doctors via video consultation", plus medicines, lab tests and surgeries.
- **Information architecture:** nav: Find Doctors, Video Consult, Lab Tests, Surgeries, then For Corporates, For Providers, Security & help, Login / Signup. Below the header: a **city selector plus search** (doctors, clinics, hospitals). Four large service cards. Then **symptom-led entry points in plain language** ("Period doubts or pregnancy", "Acne, pimple or skin issues", "Cold, cough or fever", "Depression or anxiety", each with "Consult now"). Then in-clinic specialties with photos, doctor-written articles, a testimonial carousel, an app download and a dark footer.
- **Visual language:** Lato at 14px, a bright cyan accent, photos of doctors cut out on pastel tiles, and soft card shadows.
- **Trust signals:** "verified doctors", "confirmed appointments", articles by doctors, user testimonials.
- **Accessibility and performance:** **white text on the brand cyan is 2.18:1, a clear AA failure** ("View All Specialities", "See all articles", "Send SMS"). **No `<h1>`.** **3 search inputs have no label.** 2 images have no alt. No skip link or `<main>`. The first Tab shows no visible focus outline. It loaded in about 2.9s.
- **Works well:** plain-language symptom entry ("Cold, cough or fever" instead of "Pulmonology"). Location-aware search. Very clear service split.
- **Weak:** fails basic contrast and labelling. Mobile opens with a discount and app-install banner.

## 9. Apollo 24/7: [apollo247.com](https://www.apollo247.com/)

- **Positioning:** the digital arm of a large Indian hospital group: consults, pharmacy delivery, lab tests at home, insurance. Its own heading calls it "Your Most Trusted Healthcare Brand".
- **Information architecture:** nav: Buy Medicines, Find Doctors, Lab Tests, Circle Membership, Health Records, **Credit Card (New)**, **Buy Insurance (New)**. Homepage: a promo carousel (insurance) → four service tiles → **"Shop by category"** product grid → top booked tests with prices → articles → a very long SEO text block → a large link footer. Mobile has a **bottom tab bar** (Home, Doctors, Medicines, Lab Tests, Insurance, My Health).
- **Visual language:** Inter, pastel service tiles, product photography, a teal-blue action colour, and lots of badges ("New", "2hrs delivery").
- **Trust signals:** hospital group heritage, scale claims, an "AI" health assistant.
- **Accessibility and performance:** has `<main>`, and the action buttons are 5.95:1. The `<h1>` is styled at 14px. Paragraph text was measured at **10px**. 3 images have no alt. **The first Tab shows no focus outline.** No skip link. It loaded in about 3.8s.
- **Works well:** the mobile bottom tab bar. Prices shown up front for tests.
- **Weak:** it reads like a pharmacy shop. Credit card and insurance sales crowd out care, and that erodes clinical trust.

## 10. Marham: [marham.pk](https://www.marham.pk/)

- **Positioning:** "Pakistan's most trusted platform" to find doctors, book appointments or consult online.
- **Information architecture:** "Hello, Guest!", then a **city plus doctor search**. "How can we help you today?" offers **two big choices: Video Consultation vs In-clinic Visit**, then smaller tiles (Labs, Medicines, Weight Loss Clinic, Hospitals, Health Hub, Surgeries). After that: free anonymous "ask a doctor" Q&A, doctor cards **with ratings and consultation fees**, symptom and disease icon rows, user reviews, hospitals, "Why Marham?", and city-by-city doctor link lists. Mobile has a bottom bar (Home, Login, Helpline).
- **Visual language:** Open Sans, a deep blue (#014E78) action colour, pastel tiles with doctor cut-outs, and a light tint on cards.
- **Trust signals:** a **PMDC/PMC-verified doctor badge** (national medical council registration), a refund promise if the doctor is unavailable, secure payment, a helpline.
- **Accessibility and performance:** action text contrast is 8.9:1. **3 inputs have no label.** No skip link or `<main>`. Handles reduced motion. Fast: the load event fired in under 0.5s.
- **Works well:** the clearest "video or in person?" choice of any site here. Verifiable credentials (council registration) rather than vague claims. Fees shown before booking. A helpline.
- **Weak:** cluttered lower page. Small heading hierarchy (the `<h1>` is 18px). Generic stock imagery.

## 11. Praava Health: [praavahealth.com](https://www.praavahealth.com/)

- **Positioning:** a Bangladesh clinic and diagnostics network: "a one-stop-shop for your health", promising a better patient experience.
- **Information architecture:** a top bar with the **hotline number and email**, cart and My Account. Nav: Home, Services, Our Doctors, PraavaMD, About, Community, plus a "Book Appointment" button. A hero carousel, an about section with counters (departments, doctors, patients served), services, a newsletter, and a footer. Mobile has a floating booking button.
- **Visual language:** IBM Plex Sans, a distinctive deep plum/magenta brand colour (8.5:1 with white), all-caps nav, square buttons and photographic hero slides.
- **Trust signals:** physical locations, doctor listings, hotline.
- **Accessibility and performance:** **a promotional modal opens on load and covers the hero** (desktop and mobile). **13 `<h1>` elements** (one per carousel slide). **9 images have no alt.** 1 unlabeled input. No skip link or `<main>`. **The first Tab shows no visible focus.** It loaded in about 3.2s.
- **Works well:** a colour that stands apart from medical blue. The hotline is always visible.
- **Weak:** the pop-up on arrival, carousel-driven content, and weak semantics.

---

## Nepal (launch market): added 2026-12-11

Launch is Nepal only, so five Nepali platforms were audited the same way. An overview of the local market is in the [Kathmandu Post, Nov 2026](https://kathmandupost.com/national/2026/11/28/inside-nepal-s-growing-digital-healthcare-industry). One more platform, Hamro Doctor, was dropped: its old domain now redirects to a gambling site, so it isn't linked here.

### 12. Health at Home: [healthathome.com.np](https://healthathome.com.np/)
- **Positioning:** home healthcare services, "Looking for Quality Healthcare?"
- **Information architecture:** a very slim nav (Services, Login / Register). A **welcome modal opens on arrival** asking whether you're looking for care, providing care or referring a business.
- **Visual language:** system font, 72px headline, deep red (#B91C1C) buttons with teal secondary actions.
- **Accessibility:** **no `lang` attribute**, 1 unlabeled input, and the teal "Request a Callback" button is **3.74:1 (fails AA)**. Has `<main>`.
- **Works well:** the "request a callback" option suits people who would rather talk than type.
- **Weak:** the modal blocks the page before anything is visible.

### 13. Mero Doctor: [merodoctor.com](https://merodoctor.com/)
- **Positioning:** hospital OPD tickets, free instant consultation, specialist video consults, tests and health packages. The Nepali tagline under the logo means roughly "wherever you are, healthcare is there".
- **Information architecture:** nav: Find Doctors, Free Instant Consultation, Specialist Video Consultation, Health Packages, Book Tests, Book Hospital Appointment. **The only site with a clear ENG / नेपाली switch in the header.** A 5-step "how it works" strip (find, book, **pay with IME Pay / eSewa / Khalti / ConnectIPS**, start video, get report).
- **Visual language:** Poppins at 14px, a strong pink-red (#F5204E) with a teal hero, uppercase labels, and a photo carousel.
- **Accessibility:** **no `<h1>`**, 3 unlabeled inputs, 2 images missing alt, and **white on the brand pink is 4.04:1 (fails AA)**. Handles reduced motion.
- **Works well:** the language switch, local payment wallets named up front, and the step-by-step explanation.
- **Weak:** busy and loud, with small type and an auto-advancing carousel.

### 14. Grande International Hospital: [grandehospital.com](https://www.grandehospital.com/en)
- **Positioning:** a 200-bed private hospital in Kathmandu.
- **Information architecture:** Departments, Health Packages, International Patients, News & Events, Japan Screening, quick tiles (Book Appointment, Lab Report Download), and a chat bubble. There's an **"En" language selector**.
- **Visual language:** Inter at 14px, dark teal and green, building photography.
- **Accessibility and performance:** a **job vacancy modal opens on arrival**. The `<h1>` is styled at 16px. **The load event took about 22s**, the slowest site in this whole study.
- **Works well:** lab report download is a top-level task, which is a real patient need.
- **Weak:** slow, with an interruption that has nothing to do with patients.

### 15. Norvic International Hospital: [norvichospital.com](https://norvichospital.com/)
- **Positioning:** a private hospital in Kathmandu. The page title calls it the "Best Hospital in Kathmandu".
- **Information architecture:** Hospital Overview, Our Services, Find a Doctor, International Patients, Lab Report, News and Event, all in uppercase. A **promotional poster modal opens on arrival** (transplant success stories with doctor photos).
- **Accessibility:** **no `<h1>`**, no `<main>`, 3 unlabeled inputs, 3 images missing alt, and **teal buttons at 4.39:1 (fail AA)**.
- **Weak:** the poster pop-up, superlative claims, and weak semantics.

### 16. Nepal Mediciti: [nepalmediciti.com](https://www.nepalmediciti.com/)
- **Positioning:** "Complex care, without leaving Nepal". Says it's NABH International accredited.
- **Information architecture:** a top utility bar with opening hours, phone, **its own emergency line** and helpline, plus an English selector. Nav: About Us, Appointments, Departments, Health Packages, Services, International.
- **Visual language:** Montserrat 800 headline at 60px, a plum-purple hero with orange and blue accents, tracked uppercase labels, and medical-illustration imagery.
- **Accessibility:** has `<main>` and handles reduced motion. **The orange Search button (3.43:1) and blue "English" button (3.45:1) fail AA.** The cookie banner offers **equal-weight Accept and Reject**, the only Nepali site that does.
- **Works well:** an accreditation shown as a checkable fact, a respectful cookie choice, and the emergency number always visible.
- **Weak:** three loud brand colours and small body text (14px).

### What Nepal adds to the picture
- **Pop-ups are the norm:** 3 of 5 Nepali sites open a modal before showing anything (welcome, job advert, promo poster).
- **Language:** only Mero Doctor offers a real ENG / नेपाली switch. The hospitals offer an English selector but lead in English.
- **Colours in use:** red/pink (Mero Doctor, Health at Home), teal/green (Grande, Norvic, Health at Home), plum/purple (Mediciti). **Nobody uses deep indigo.**
- **Payments:** local wallets (eSewa, Khalti, IME Pay, ConnectIPS) are expected and should be named early.
- **Accessibility:** none of the five had a skip link. Four of five had a button colour that fails AA contrast.
- **Doctor verification:** doctors in Nepal register with the [Nepal Medical Council](https://nmc.org.np/). No public online lookup of the register was found, so a platform has to explain how it checks NMC numbers itself.
- **Emergency numbers:** **102 ambulance, 100 police, 101 fire** ([UK travel advice](https://www.gov.uk/foreign-travel-advice/nepal/getting-help), [Canada](https://travel.gc.ca/assistance/embassies-consulates/nepal)).

---

## Comparison at a glance

| Site | Body size | Skip link | `<main>` | Unlabeled inputs | Imgs w/o alt | Reduced-motion CSS | Notable contrast issue |
|---|---|---|---|---|---|---|---|
| Mayo Clinic | 20px | ✓ | ✓ | 0 | 0 | ✓ | none found |
| Cleveland Clinic | 16px | ✗ | ✗ | 0 | 0 | ✓ | pill 4.3:1 |
| NHS | 19px | ✓ | ✓ | 0 | 0 | ✗ (little motion) | none found |
| MedlinePlus | 12.8px | ✓ | ✗ | 0 | 0 | ✗ | none found |
| One Medical | 18px | ✗ | ✓ | 0 | 0 | ✓ | headline 3.69:1 (large text only) |
| Teladoc | 12.8px | ✗ | ✓ | 0 | 0 | ✓ | body text 3.66:1 |
| Practo | 14px | ✗ | ✗ | 3 | 2 | ✗ | buttons 2.18:1 |
| Apollo 24/7 | 10px (measured) | ✗ | ✓ | 0 | 3 | ✗ | none found |
| Marham | 16px | ✗ | ✗ | 3 | 0 | ✓ | none found |
| Praava Health | 22.7px (hero) | ✗ | ✗ | 1 | 9 | ✗ | none found |
| Health at Home | 18px | ✗ | ✓ | 1 | 0 | ✗ | teal button 3.74:1 |
| Mero Doctor | 14px | ✗ | ✓ | 3 | 2 | ✓ | brand pink 4.04:1 |
| Grande Hospital | 14px | ✗ | ✓ | 1 | 0 | ✗ | none found |
| Norvic Hospital | 16px | ✗ | ✗ | 3 | 3 | ✗ | teal buttons 4.39:1 |
| Nepal Mediciti | 14px | ✗ | ✓ | 0 | 0 | ✓ | orange 3.43:1, blue 3.45:1 |

Zocdoc is left out of this table because it couldn't be audited.

---

## Patterns & gaps

### Patterns worth keeping

1. **Task first, not brand first.** The best homepages lead with what the visitor came to do: a search for doctor or specialty plus location (Practo, Marham, Zocdoc), or a short task list (NHS).
2. **A clear "video or in person?" choice** (Marham, Practo, One Medical). It's the second question after "who do I see?"
3. **Plain-language entry points.** Symptom words ("Cold, cough or fever") work better than specialty names ("Pulmonology") for most people (Practo, Marham).
4. **A "not sure where to go?" helper** (Cleveland Clinic) and **emergency signposting** (NHS 111 / 999).
5. **Verifiable trust over superlatives.** Medical council registration badges (Marham), fees shown up front (Marham, Apollo test prices, One Medical membership), and testimonials with a "results vary" disclaimer (Teladoc).
6. **Large, readable body text:** 19–20px (NHS, Mayo) reads far better than 13–14px.
7. **Respectful consent and motion:** equal-weight accept/reject cookie buttons (NHS), a pause control on hero video (Cleveland).
8. **A mobile bottom tab bar** for the 3–5 core tasks (Apollo, Marham).
9. **Warmth without being cute:** a serif display paired with a humanist sans (Mayo, One Medical, Teladoc), and candid, human photography (One Medical, NHS).

### Gaps and opportunities nobody is doing well

1. **Accessibility in the South Asian market is weak.** None of the nine regional sites (including the five Nepali ones) had a skip link. Three had unlabeled search inputs. Practo's brand colour fails contrast. Apollo and Praava show no keyboard focus. **Opportunity: be the regional platform that genuinely meets WCAG 2.2 AA**, especially for older users and people with low vision.
2. **Interruptions before care.** Cookie modals (Mayo), promo pop-ups (Praava), discount and app banners (Practo) and promo carousels (Apollo) all stand between a worried person and the help they came for. **Opportunity: a calm first screen with one job.**
3. **Emergency guidance is almost absent.** Only the NHS shows it clearly on the homepage. None of the booking platforms do. **Opportunity: a calm, always-visible emergency notice** that doesn't make the site look like an emergency service.
4. **Commerce crowds out care.** Apollo pushes credit cards, insurance and product shopping alongside consultations. **Opportunity: care-first, with no upselling inside clinical journeys.**
5. **Small text is common.** Apollo (10px), Teladoc and MedlinePlus (12.8px) and Practo (14px) all use small body text. **Opportunity: 18px+ body text and generous line height as standard.**
6. **Vague trust claims.** "World's best", "most trusted" and "top doctors" are everywhere. Only Marham shows a checkable credential. **Opportunity: show exactly how doctors are verified** (registration body and number, and how to check it), and explain it in plain words.
7. **Privacy is barely mentioned** before people hand over health details. Only Marham mentions secure payment. **Opportunity: a short, plain-language privacy promise right next to every form** that asks for health information.
8. **Visual sameness.** Hospital blue on white, stock doctors with stethoscopes, and doctor cut-outs on pastel tiles. Only Praava (plum) and Zocdoc (yellow) break out. **Opportunity: a distinctive, calm identity** that still reads as clinical and trustworthy.
9. **Language.** Only MedlinePlus (Spanish) and the NHS address readers who aren't comfortable in English. In Nepal, only Mero Doctor offers a real ENG / नेपाली switch. **Opportunity: plan the design for local languages and scripts from day one** (longer strings, non-Latin fonts, right-to-left where needed).
10. **Reduced motion is often ignored.** Half the sites have no `prefers-reduced-motion` handling. **Opportunity: motion that is short, meaningful and always optional.**

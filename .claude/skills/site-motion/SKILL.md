---
name: site-motion
description: Animation rules and recipes for this healthcare site. Use whenever adding or changing any animation, transition, hover or press effect, image reveal, scroll effect, smooth scrolling, page transition, loading state, or when installing or choosing an animation library.
---

# Motion for this site

The client should feel, within seconds: *smooth, relaxed, alive, expensive*. Motion carries most of that.
Calm is not static: images move, the process section plays as you scroll, and buttons respond to the touch.
What makes motion feel cheap is noise: everything fading up the same way, bounces, glows and effects for their own sake.

Spend the boldness on **images** and on **one scroll story per page**. Keep text and UI motion quiet.

## Which tool for which job

| Job | Tool | Notes |
|---|---|---|
| Hover, focus, colour changes, button press | CSS / Tailwind `transition-*` | Default choice. No JavaScript. |
| Entrances, in-view reveals, mount and unmount, scroll-linked values | **Motion** (`motion/react`, v15) | Client components only. See "Motion rules". |
| Smooth scrolling | **Lenis** (`lenis/react`, 1.3.26 or later) | One provider in the root layout. |
| Moving between pages, shared image morphs | React `<ViewTransition>` | Built into React 19.3 and the App Router. Read `node_modules/next/dist/docs/app/guides/view-transitions.md` first. |
| A pinned, scrubbed scroll sequence (the process section) | Motion `useScroll` with sticky CSS by default; **GSAP ScrollTrigger** only if Motion can't do it cleanly | Never animate the same element with both GSAP and Motion. |

Before using any API you aren't certain of, check the installed types (`node_modules/motion/dist/react.d.ts`, `node_modules/motion-dom/dist/index.d.ts`) or motion.dev. Don't write from memory.

## Tokens

All durations and curves live in `app/tokens.css`, mirrored for JavaScript in `lib/motion.ts`. Components never inline magic numbers.

| Token | Value | Use |
|---|---|---|
| `--duration-instant` | 100ms | Press feedback |
| `--duration-quick` | 160ms | Hover and focus |
| `--duration-base` | 240ms | Menus, accordions, dialogs |
| `--duration-slow` | 360ms | Route transitions |
| `--duration-reveal` | 700ms | Section and text reveals |
| `--duration-image` | 1100ms | Image reveals and the hero sequence |
| `--curve-enter` | `cubic-bezier(0.22, 1, 0.36, 1)` | Anything arriving (decelerates, no overshoot) |
| `--curve-standard` | `cubic-bezier(0.65, 0, 0.35, 1)` | Moving things already on screen |
| `--curve-exit` | `cubic-bezier(0.4, 0, 1, 1)` | Leaving, at about 70% of the enter duration |

Springs, only for things the user drags or presses: `{ type: "spring", bounce: 0 }`, with a short visual duration around 0.3s. Never bouncy.

## The site's motion vocabulary

**1. Hero sequence (once, on load).** This is the page's signature moment, and it finishes in under 1.4s.
- The headline rises line by line: 20px and fade, `delayChildren: stagger(0.08)`.
- Then the sub-line and the CTAs follow.
- The hero image settles from `scale: 1.08` to `1` over `--duration-image` inside an `overflow: hidden` frame.
- Don't fade the hero image from 0: an invisible LCP image delays Largest Contentful Paint. Scale only, or start from a solid colour panel that slides away.
- An optional slow image crossfade or Ken Burns loop in the hero is allowed. If it runs longer than 5s, it needs a visible pause control (WCAG 2.2.2).

**2. Image reveal (the main "vibe" tool).** An image is covered by a panel in the brand colour. On entering view, the panel slides off with `scaleY` from 1 to 0 and `transform-origin: top`, while the image settles from `scale: 1.12` to `1`. This uses transform only.
- Use it on large photos, not on thumbnails.

**3. Scroll parallax on images.** Use `useScroll({ target, offset: ["start end", "end start"] })` and `useTransform` to move the image `y` between about -8% and 8% inside an `overflow: hidden` frame. Make the image about 16% taller than its frame.
- Images only. Never on text.
- At most one parallax layer per section.

**4. Process story ("How a home visit works").** This is the page's scroll story.
- A tall section with a sticky inner panel. The steps are listed on one side, and an image area is on the other.
- As the user scrolls, `scrollYProgress` drives:
  - a progress line that grows with `scaleY` (transform-origin top);
  - the active step's highlight, using opacity on the other steps;
  - the image for the active step, crossfading with a slight scale.
- On mobile, or with reduced motion, it becomes a normal stacked list. Each step fades in once in view, with no pinning.
- Keep it one per page. The steps must also read correctly without any motion.

**5. Section reveals.**
- Section headings and groups fade and rise 24px once in view: `whileInView`, `viewport={{ once: true, amount: 0.3 }}`.
- Group children stagger at `stagger(0.06)`, with at most about 6 staggered items.
- Don't reveal every paragraph, and don't use the same reveal on every section. Vary it: some sections use image reveals, some use text reveals, and some don't animate at all.

**6. Text with character (sparingly).** A big statement line can reveal word by word as it scrolls into view, with each word's opacity going from 0.2 to 1 along scroll progress. Use it once on the site, not per section.

**7. Buttons and links.**
- Press: `active:scale-[0.98]` at `--duration-instant`.
- Primary and WhatsApp CTA: the background darkens slightly, and the icon nudges 2px on hover.
- Links: an underline that grows with `scaleX` from the left.

**8. Cards (doctors and services).**
- On hover, the photo scales to 1.04 inside its frame over about 600ms with `--curve-enter`, and the text stays still.
- No tilt, no 3D, no glow, and no cursor spotlight.

**9. Header.**
- It is fixed and always visible (the user's choice).
- Over the hero it's transparent with white text.
- After about 24px of scroll it turns to frosted glass with a 1px hairline edge and slims from 80px to 60px, with the logo at 90%. Slimming is transform-only: the glass layer scales to 0.75 from the top and the row moves up 10px (no height animation).
- The glass matches what's under it: white at 80% over light sections, navy at 68% with white text over dark ones (any element with class `on-dark`). It crossfades in 500ms.
- It sits under the emergency bar at the top of the page, then pins to the top.

**10. Mobile menu, dialogs and FAQ.**
- Use `AnimatePresence`. Panels fade and slide 8–12px, and menu items stagger at 0.04.
- The FAQ answer fades in with a small slide. Don't animate `height` (AGENTS.md: transform and opacity only).

**11. Page transitions.**
- A quick crossfade between pages with `<ViewTransition>`.
- The doctor photo on a card morphs into the profile photo through a shared `name`.

## Motion rules (code)

- Animate only `transform` and `opacity` (AGENTS.md). The cover-panel trick (`scaleY`) replaces clip-path reveals.
- Keep Motion in small client wrappers in `components/motion/`, such as `<Reveal>`, `<ImageReveal>`, `<Parallax>` and `<ProcessStory>`, so pages stay Server Components. Import from `motion/react`.
- `staggerChildren` is deprecated in v15. Use `delayChildren: stagger(interval)` instead.
- Wrap the app once in `<MotionConfig reducedMotion="user">`.
- Lenis:
  - Mount `<ReactLenis root />` once.
  - Turn off the CSS `scroll-behavior: smooth` while Lenis runs, because they fight.
  - Use `lenis.scrollTo(target, { offset: -headerHeight })` for anchor links.
  - Add `data-lenis-prevent` on any inner scroll area, such as a menu or dialog.
- Use `will-change` only while something is animating. Never use it as a blanket rule.
- The process story must fit a 1280×720 viewport: list the step titles and show only the active step's description.
- Entrance animations must not shift layout. Transforms don't, so keep it that way.

## Never (these read as cheap or AI-made)

- The same fade-up on every section and every element
- Bouncy springs, overshoot or wobble
- Cursor followers, magnetic buttons, spotlight cards, beams, sparkles, meteors, rotating gradient borders, aurora or blob backgrounds, or glassmorphism shimmer
- Typewriter text, scrambled text, or number counters (and there are no real statistics to count anyway)
- Scroll-jacking: wheel hijacking, snap-scrolling full-page sections, or horizontal-scroll sections
- Infinite pulsing or bobbing CTAs
- Anything that makes the reader wait more than about 300ms before the main text is readable

## Accessibility (non-negotiable)

- With `prefers-reduced-motion`:
  - Lenis turns off its own smoothing.
  - `MotionConfig` drops transforms.
  - The global CSS block zeroes transitions.
  - Pinned sections fall back to stacked content.
- All content is visible and in order with JavaScript off and with reduced motion on.
- Nothing is communicated by motion alone.
- Focus styles are never animated away.

## Checking your work

- Use Playwright to take screenshots of the home page at 0ms, 500ms and 1500ms after load, to check the hero sequence.
- Take screenshots mid-scroll through the process section.
- Repeat with `reducedMotion: "reduce"` and check that everything is visible and static.
- Run `npm run lint` and `npm run build`.

/**
 * Motion tokens for JavaScript, mirroring app/tokens.css (see .claude/skills/site-motion).
 * Durations are in seconds, as Motion expects.
 */
export const duration = {
  instant: 0.1,
  quick: 0.16,
  base: 0.24,
  slow: 0.36,
  reveal: 0.7,
  image: 1.1,
  drift: 1.6,
} as const;

export const ease = {
  enter: [0.22, 1, 0.36, 1],
  standard: [0.65, 0, 0.35, 1],
  exit: [0.4, 0, 1, 1],
} as const satisfies Record<string, readonly [number, number, number, number]>;

/** Gap between staggered items, and the most items worth staggering. */
export const staggerStep = 0.06;
export const staggerMax = 6;

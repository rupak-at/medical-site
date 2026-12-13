"use client";

import "lenis/dist/lenis.css";
import { ReactLenis } from "lenis/react";
import { MotionConfig } from "motion/react";

/**
 * One smooth-scroll instance for the whole site, plus Motion's reduced-motion switch.
 * Lenis turns its own smoothing off for prefers-reduced-motion (respectReducedMotion).
 * In-page anchor links scroll smoothly and land below the fixed header.
 */
export function SmoothScroll({ children }: { children: React.ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <ReactLenis root options={{ lerp: 0.09, anchors: { offset: -96 }, stopInertiaOnNavigate: true }}>
        {children}
      </ReactLenis>
    </MotionConfig>
  );
}

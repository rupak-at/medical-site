"use client";

import { motion } from "motion/react";
import { duration, ease, staggerMax, staggerStep } from "@/lib/motion";

const elements = {
  div: motion.div,
  li: motion.li,
  p: motion.p,
  h2: motion.h2,
  span: motion.span,
} as const;

/**
 * Fades and rises 24px once in view (site-motion 5). Use on headings and small groups,
 * not on every paragraph. `order` staggers siblings by 60ms, up to six.
 * Content stays visible without JavaScript: see the <noscript> style in app/layout.tsx.
 */
export function Reveal({
  as = "div",
  order = 0,
  className,
  children,
  id,
}: {
  as?: keyof typeof elements;
  order?: number;
  className?: string;
  children: React.ReactNode;
  id?: string;
}) {
  const Element = elements[as];
  return (
    <Element
      id={id}
      data-reveal=""
      className={className}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{
        duration: duration.reveal,
        ease: ease.enter,
        delay: Math.min(order, staggerMax) * staggerStep,
      }}
    >
      {children}
    </Element>
  );
}

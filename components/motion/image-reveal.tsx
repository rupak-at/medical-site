"use client";

import { motion } from "motion/react";
import { duration, ease } from "@/lib/motion";

/**
 * Image reveal (site-motion 2): a navy panel lifts away (scaleY 1 → 0, from the top)
 * while the photo inside settles from 1.12 to 1. Transform only.
 * The frame sets the size and radius; pass a next/image with `fill` as the child.
 */
export function ImageReveal({
  className = "",
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <motion.div
      className={`relative overflow-hidden ${className}`}
      initial="hidden"
      whileInView="shown"
      viewport={{ once: true, amount: 0.25 }}
    >
      <motion.div
        className="absolute inset-0"
        data-reveal-image=""
        variants={{ hidden: { scale: 1.12 }, shown: { scale: 1 } }}
        transition={{ duration: duration.drift, ease: ease.enter }}
      >
        {children}
      </motion.div>
      <motion.div
        aria-hidden="true"
        data-reveal-cover=""
        className="absolute inset-0 origin-top bg-ink"
        variants={{ hidden: { scaleY: 1 }, shown: { scaleY: 0 } }}
        transition={{ duration: duration.image, ease: ease.standard }}
      />
    </motion.div>
  );
}

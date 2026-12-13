"use client";

import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";

/**
 * Scroll parallax for one image (site-motion 3). The image layer is 18% larger than its
 * frame and drifts between -amount% and +amount% as the frame crosses the viewport.
 * Reduced motion: a CSS rule on [data-parallax] holds it still (app/globals.css).
 */
export function Parallax({
  amount = 8,
  className = "",
  children,
}: {
  amount?: number;
  className?: string;
  children: React.ReactNode;
}) {
  const frame = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: frame, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [`${-amount}%`, `${amount}%`]);

  return (
    <div ref={frame} className={`relative overflow-hidden ${className}`}>
      <motion.div data-parallax="" className="absolute -inset-[9%]" style={{ y }}>
        {children}
      </motion.div>
    </div>
  );
}

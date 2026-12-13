"use client";

import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import { useRef } from "react";

/**
 * A statement that lights up word by word as it scrolls through the viewport
 * (site-motion 6). Used once on the site. Screen readers get the sentence whole.
 * Reduced motion: every word is fully visible (app/globals.css).
 */
export function ScrubWords({ text, className = "" }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.5"] });
  const words = text.split(/\s+/);

  return (
    <p ref={ref} className={className}>
      <span className="sr-only">{text}</span>
      <span data-scrub="" aria-hidden="true">
        {words.map((word, i) => (
          <Word key={i} progress={scrollYProgress} index={i} total={words.length}>
            {word}
          </Word>
        ))}
      </span>
    </p>
  );
}

function Word({
  progress,
  index,
  total,
  children,
}: {
  progress: MotionValue<number>;
  index: number;
  total: number;
  children: string;
}) {
  const opacity = useTransform(progress, [index / total, (index + 1) / total], [0.18, 1]);
  return (
    <>
      <motion.span style={{ opacity }}>{children}</motion.span>{" "}
    </>
  );
}

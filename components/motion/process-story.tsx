"use client";

import Image from "next/image";
import { motion, useMotionValueEvent, useScroll } from "motion/react";
import { useEffect, useRef, useState } from "react";
import type { Step } from "@/lib/data/site";

/**
 * "How a home visit works": the page's one scroll story (site-motion 4).
 * Layout lives in app/globals.css (.story*). Scroll progress drives the sun-coloured line,
 * which step is active, and which photo shows. Every step's text stays in the DOM and in order.
 */
export function ProcessStory({
  id,
  title,
  steps,
}: {
  id: string;
  title: string;
  steps: readonly Step[];
}) {
  const section = useRef<HTMLElement>(null);
  const [enhanced, setEnhanced] = useState(false);
  const [active, setActive] = useState(0);
  const { scrollYProgress } = useScroll({ target: section, offset: ["start start", "end end"] });

  useEffect(() => {
    // Opt in to the pinned layout only once hydrated, so it never strands content without JS.
    const frame = requestAnimationFrame(() => setEnhanced(true));
    return () => cancelAnimationFrame(frame);
  }, []);

  useMotionValueEvent(scrollYProgress, "change", (p) => {
    const next = Math.min(steps.length - 1, Math.floor(p * steps.length * 0.999));
    setActive((current) => (current === next ? current : next));
  });

  const titleId = `${id}-title`;

  return (
    <section
      ref={section}
      id={id}
      aria-labelledby={titleId}
      data-enhanced={enhanced || undefined}
      className="story on-dark relative bg-ink text-on-dark"
      style={{ "--steps": steps.length } as React.CSSProperties}
    >
      <div className="story-sticky wrap py-section">
        <div>
          <h2 id={titleId} className="text-[clamp(2.25rem,3.6vw,3.5rem)] leading-none tracking-[-0.035em]">
            {title}
          </h2>
          <div className="story-list">
            <div className="story-track" aria-hidden="true">
              <motion.div className="story-fill" style={{ scaleY: scrollYProgress }} />
            </div>
            <ol className="story-steps">
              {steps.map((step, i) => (
                <li key={step.title} className="story-step" data-active={i === active || undefined}>
                  <span className="story-num" aria-hidden="true">
                    {i + 1}
                  </span>
                  <div>
                    <h3 className="text-step">{step.title}</h3>
                    <p className="story-text">{step.text}</p>
                    <div className="story-inline-photo">
                      <Image
                        src={step.photo.src}
                        alt={step.photo.alt}
                        fill
                        sizes="(min-width: 960px) 1px, 92vw"
                        className="object-cover"
                      />
                    </div>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
        <div className="story-stage" aria-hidden="true">
          {steps.map((step, i) => (
            <div key={step.title} data-active={i === active || undefined}>
              <Image src={step.photo.src} alt="" fill sizes="45vw" className="object-cover" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

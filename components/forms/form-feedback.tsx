"use client";

import { useEffect, useRef } from "react";
import { CircleCheck } from "lucide-react";

/**
 * Error summary shown above a form after a failed submit. Takes focus so keyboard and
 * screen reader users land on it, and links each message to its field.
 */
export function ErrorSummary({
  title,
  errors,
  attempt,
}: {
  title: string;
  errors: readonly { href: string; message: string }[];
  /** Changes on every submit, so focus moves here again after each failed attempt. */
  attempt: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    ref.current?.focus();
  }, [attempt]);

  return (
    <div
      ref={ref}
      tabIndex={-1}
      aria-labelledby="error-summary-title"
      className="rounded-card border-2 border-error bg-error-bg p-5 outline-none focus-visible:shadow-[var(--focus-ring)]"
    >
      <h2 id="error-summary-title" className="text-xl text-error">
        {title}
      </h2>
      <ul className="mt-3 grid gap-1.5">
        {errors.map((e) => (
          <li key={e.href}>
            <a href={e.href} className="font-semibold text-error underline">
              {e.message}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Replaces a form after a valid preview submit. Focuses its heading so the change is announced. */
export function PreviewDone({
  title,
  body,
  again,
  onAgain,
}: {
  title: string;
  body: string;
  again: string;
  onAgain: () => void;
}) {
  const ref = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    ref.current?.focus();
  }, []);

  return (
    <div className="rounded-sheet border-l-4 border-success bg-success-bg p-6 sm:p-8">
      <h2 ref={ref} tabIndex={-1} className="flex items-center gap-3 text-2xl outline-none">
        <CircleCheck aria-hidden="true" className="size-7 shrink-0 text-success" />
        {title}
      </h2>
      <p className="mt-3 max-w-measure">{body}</p>
      <button
        type="button"
        onClick={onAgain}
        className="mt-5 min-h-tap font-semibold text-primary underline"
      >
        {again}
      </button>
    </div>
  );
}

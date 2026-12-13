/**
 * Placeholder brand: a sun resting on still water, and the word "neel".
 * The sun uses the brand sun colour; the water lines follow the text colour.
 */
export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2.5 text-[1.75rem] leading-none font-bold tracking-[-0.03em] ${className}`}>
      <svg viewBox="0 0 40 24" width="40" height="24" aria-hidden="true" className="shrink-0">
        <path d="M8 14a12 12 0 0 1 24 0Z" fill="var(--sun)" />
        <path d="M4 17.5h32M9 21h22" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </svg>
      <span>neel</span>
    </span>
  );
}

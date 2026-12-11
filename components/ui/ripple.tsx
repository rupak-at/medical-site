/** The brand "ripple": two short lines from the logo. Use at most once per page, under a key heading. */
export function Ripple({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      width="56"
      height="14"
      viewBox="0 0 56 14"
      className={`block text-accent ${className}`.trim()}
    >
      <path d="M2 3H54M14 11H42" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" />
    </svg>
  );
}

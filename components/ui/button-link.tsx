import Link from "next/link";
import type { ComponentProps } from "react";

const base =
  "inline-flex min-h-tap items-center justify-center gap-2 rounded-control border-2 px-5 py-2 text-center font-semibold no-underline transition-colors duration-[var(--duration-quick)] ease-standard active:translate-y-px";

const variants = {
  primary: "border-transparent bg-primary text-on-primary hover:bg-primary-strong",
  secondary: "border-primary bg-paper text-primary hover:bg-primary-tint",
  /** For indigo backgrounds. */
  inverse: "border-transparent bg-paper text-primary hover:bg-accent-tint",
  /** Turmeric, for the dark hero only: ink on haldi-400 is high contrast. */
  accent: "border-transparent bg-accent text-ink hover:bg-haldi-300",
} as const;

export type ButtonVariant = keyof typeof variants;

export function buttonClasses(variant: ButtonVariant = "primary", extra = "") {
  return `${base} ${variants[variant]} ${extra}`.trim();
}

export function ButtonLink({
  variant = "primary",
  className = "",
  ...props
}: ComponentProps<typeof Link> & { variant?: ButtonVariant }) {
  return <Link className={buttonClasses(variant, className)} {...props} />;
}

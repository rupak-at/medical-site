"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ComponentProps } from "react";

/** A link that marks itself as the current page (aria-current) when its section is open. */
export function NavLink({
  href,
  className = "",
  ...props
}: ComponentProps<typeof Link> & { href: string }) {
  const pathname = usePathname();
  const active = pathname === href || pathname.startsWith(`${href}/`);
  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      className={`${className} ${active ? "text-primary underline decoration-accent decoration-[3px] underline-offset-[0.4em]" : ""}`.trim()}
      {...props}
    />
  );
}

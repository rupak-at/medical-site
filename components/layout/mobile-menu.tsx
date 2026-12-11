"use client";

import { Menu, X } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";
import { NavLink } from "./nav-link";
import { buttonClasses } from "@/components/ui/button-link";
import Link from "next/link";

type Item = { href: string; label: string };

/** Disclosure-style menu for small screens. Closes on Escape and after choosing a link. */
export function MobileMenu({
  items,
  book,
  labels,
}: {
  items: Item[];
  book: Item;
  labels: { open: string; close: string; nav: string };
}) {
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <div className="lg:hidden">
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((v) => !v)}
        className="inline-flex min-h-tap min-w-tap items-center justify-center gap-2 rounded-control px-2 font-semibold text-ink hover:bg-primary-tint"
      >
        {open ? <X aria-hidden="true" className="size-6" /> : <Menu aria-hidden="true" className="size-6" />}
        <span className="sr-only sm:not-sr-only">{open ? labels.close : labels.open}</span>
      </button>

      <nav
        id={panelId}
        aria-label={labels.nav}
        hidden={!open}
        className="absolute inset-x-0 top-full z-20 border-b border-stone-200 bg-paper shadow-overlay"
      >
        <ul className="mx-auto flex max-w-page flex-col px-gutter py-3">
          {items.map((item) => (
            <li key={item.href}>
              <NavLink
                href={item.href}
                onClick={() => setOpen(false)}
                className="flex min-h-tap items-center border-b border-stone-100 text-lg text-ink no-underline"
              >
                {item.label}
              </NavLink>
            </li>
          ))}
          <li className="pt-4 pb-2">
            <Link href={book.href} onClick={() => setOpen(false)} className={buttonClasses("primary", "w-full")}>
              {book.label}
            </Link>
          </li>
        </ul>
      </nav>
    </div>
  );
}

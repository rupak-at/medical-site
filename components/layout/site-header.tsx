"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { AnimatePresence, motion, stagger } from "motion/react";
import { useLenis } from "lenis/react";
import { useEffect, useId, useRef, useState } from "react";
import { Logo } from "@/components/brand/logo";
import { duration, ease } from "@/lib/motion";
import { mainNav, overlayHeaderPaths, paths } from "@/lib/navigation";
import { whatsappHref } from "@/lib/whatsapp";

/**
 * Fixed header (site-motion 9). It sits in a zero-height sticky slot under the emergency bar,
 * so it never pushes content down. Over a dark photo hero it starts with white text;
 * after 24px of scroll it turns to frosted glass and tightens from 80px to 68px.
 * The tightening is done with transforms only (AGENTS.md).
 */
export function SiteHeader() {
  const pathname = usePathname();
  const overlay = overlayHeaderPaths.includes(pathname);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const menuId = useId();
  const menuButton = useRef<HTMLButtonElement>(null);
  const lenis = useLenis();

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 24);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  // Freeze the page behind the open menu, and let Escape close it.
  useEffect(() => {
    if (!open) return;
    lenis?.stop();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        menuButton.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      lenis?.start();
      window.removeEventListener("keydown", onKey);
    };
  }, [open, lenis]);

  const solid = scrolled || open;
  const light = overlay && !solid;

  return (
    <header
      style={{ viewTransitionName: "site-header" }}
      data-solid={solid || undefined}
      data-light={light || undefined}
      className="group/header relative text-ink data-light:text-white"
    >
      {/* Glass layer: scales down to 68px instead of animating height. */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-header origin-top bg-glass opacity-0 shadow-glass backdrop-blur-[18px] backdrop-saturate-[1.8] transition-[opacity,scale] duration-300 ease-enter group-data-solid/header:scale-y-85 group-data-solid/header:opacity-100"
      />
      <div className="wrap relative flex h-header items-center justify-between gap-6 transition-[translate] duration-300 ease-enter group-data-solid/header:-translate-y-1.5">
        <Link href={paths.home} className="rounded-sm" onClick={() => setOpen(false)}>
          <Logo />
          <span className="sr-only">, home</span>
        </Link>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex gap-9 text-sm font-medium">
            {mainNav.map((item) => {
              const current = pathname === item.href || pathname.startsWith(`${item.href}/`);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={current ? "page" : undefined}
                    className="link-grow py-2 aria-[current=page]:[background-size:100%_1px]"
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={whatsappHref()}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden min-h-11 items-center gap-2 rounded-button bg-whatsapp px-4.5 text-[0.9375rem] font-semibold text-white transition-[background-color,scale] duration-(--duration-quick) hover:bg-whatsapp-strong active:scale-98 sm:inline-flex"
          >
            WhatsApp us<span className="sr-only"> (opens WhatsApp in a new tab)</span>
          </a>
          <button
            ref={menuButton}
            type="button"
            aria-expanded={open}
            aria-controls={menuId}
            onClick={() => setOpen((value) => !value)}
            className="-mr-2 inline-flex size-tap items-center justify-center rounded-button lg:hidden"
          >
            {open ? <X aria-hidden="true" strokeWidth={1.8} /> : <Menu aria-hidden="true" strokeWidth={1.8} />}
            <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            id={menuId}
            data-lenis-prevent=""
            className="fixed inset-x-0 top-0 -z-10 h-dvh overflow-y-auto bg-white pt-header lg:hidden"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8, transition: { duration: duration.base * 0.7, ease: ease.exit } }}
            transition={{ duration: duration.base, ease: ease.enter }}
          >
            <nav aria-label="Main" className="wrap pt-8 pb-12">
              <motion.ul
                className="border-t border-line"
                initial="hidden"
                animate="shown"
                variants={{ shown: { transition: { delayChildren: stagger(0.04, { startDelay: 0.06 }) } } }}
              >
                {mainNav.map((item) => (
                  <motion.li
                    key={item.href}
                    className="border-b border-line"
                    variants={{ hidden: { opacity: 0, y: 10 }, shown: { opacity: 1, y: 0 } }}
                    transition={{ duration: duration.slow, ease: ease.enter }}
                  >
                    <Link
                      href={item.href}
                      aria-current={pathname === item.href ? "page" : undefined}
                      onClick={() => setOpen(false)}
                      className="block py-5 text-title font-semibold aria-[current=page]:text-accent"
                    >
                      {item.label}
                    </Link>
                  </motion.li>
                ))}
              </motion.ul>
              <a
                href={whatsappHref()}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 flex min-h-13 items-center justify-center rounded-button bg-whatsapp px-6 text-button font-semibold text-white"
              >
                Chat on WhatsApp<span className="sr-only"> (opens WhatsApp in a new tab)</span>
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

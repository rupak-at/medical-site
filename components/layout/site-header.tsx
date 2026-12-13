"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, MessageCircle, X } from "lucide-react";
import { AnimatePresence, motion, stagger } from "motion/react";
import { useLenis } from "lenis/react";
import { useEffect, useId, useRef, useState } from "react";
import { Logo } from "@/components/brand/logo";
import { duration, ease } from "@/lib/motion";
import { mainNav, overlayHeaderPaths, paths } from "@/lib/navigation";
import { whatsappHref } from "@/lib/whatsapp";

type Surface = "none" | "light" | "dark";

/**
 * Fixed header (site-motion 9). It sits in a zero-height sticky slot under the emergency bar,
 * so it never pushes content down.
 * - At the top: no background. White text over the home photo, ink elsewhere.
 * - After 24px of scroll: frosted glass with a hairline edge, slimmed from 80px to 60px.
 *   The glass is light over light sections and navy over dark ones (class
 *   "on-dark"), so it never turns a muddy grey.
 * Slimming is transform-only (AGENTS.md): the glass scales from the top, the row moves up.
 */
export function SiteHeader() {
  const pathname = usePathname();
  const overlay = overlayHeaderPaths.includes(pathname);
  const [scrolled, setScrolled] = useState(false);
  const [overDark, setOverDark] = useState(false);
  const [open, setOpen] = useState(false);
  const menuId = useId();
  const header = useRef<HTMLElement>(null);
  const menuButton = useRef<HTMLButtonElement>(null);
  const lenis = useLenis();

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      setScrolled(window.scrollY > 24);
      // What is under the middle of the bar, ignoring the bar itself?
      const under = document
        .elementsFromPoint(window.innerWidth / 2, 30)
        .find((el) => !header.current?.contains(el));
      setOverDark(Boolean(under?.closest(".on-dark")));
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [pathname]);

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

  const surface: Surface = open ? "light" : scrolled ? (overDark ? "dark" : "light") : "none";
  const whiteText = surface === "dark" || (surface === "none" && overlay);

  return (
    <header
      ref={header}
      style={{ viewTransitionName: "site-header" }}
      data-surface={surface}
      data-white={whiteText || undefined}
      className="group/header relative text-ink data-white:text-white"
    >
      {/* Glass: fades in, then scales to 60px tall instead of animating height. */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-header origin-top bg-glass opacity-0 shadow-glass backdrop-blur-[20px] backdrop-saturate-[1.8] transition-[opacity,scale,background-color,box-shadow] duration-500 ease-enter group-data-[surface=dark]/header:bg-glass-dark group-data-[surface=dark]/header:shadow-glass-dark group-data-[surface=light]/header:opacity-100 group-data-[surface=dark]/header:opacity-100 group-data-[surface=dark]/header:scale-y-75 group-data-[surface=light]/header:scale-y-75"
      />

      <div className="wrap relative grid h-header grid-cols-[1fr_auto] items-center gap-6 transition-[translate] duration-500 ease-enter group-data-[surface=dark]/header:-translate-y-2.5 group-data-[surface=light]/header:-translate-y-2.5 lg:grid-cols-[1fr_auto_1fr]">
        <Link
          href={paths.home}
          className="justify-self-start rounded-sm"
          onClick={() => setOpen(false)}
        >
          <Logo className="origin-left transition-[scale] duration-500 ease-enter group-data-[surface=dark]/header:scale-90 group-data-[surface=light]/header:scale-90" />
          <span className="sr-only">, home</span>
        </Link>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex gap-1 text-[0.875rem] font-medium tracking-[-0.005em]">
            {mainNav.map((item) => {
              const current = pathname === item.href || pathname.startsWith(`${item.href}/`);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={current ? "page" : undefined}
                    className="relative block px-4 py-2 opacity-75 transition-opacity duration-(--duration-quick) hover:opacity-100 aria-[current=page]:opacity-100 aria-[current=page]:after:absolute aria-[current=page]:after:bottom-0.5 aria-[current=page]:after:left-1/2 aria-[current=page]:after:size-1 aria-[current=page]:after:-translate-x-1/2 aria-[current=page]:after:rounded-full aria-[current=page]:after:bg-current"
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-1 justify-self-end">
          <a
            href={whatsappHref()}
            target="_blank"
            rel="noopener noreferrer"
            className="group/cta hidden h-9 items-center gap-1.5 rounded-full bg-whatsapp pr-4 pl-3.5 text-[0.875rem] font-semibold tracking-[-0.005em] text-white transition-[background-color,scale] duration-(--duration-quick) hover:bg-whatsapp-strong active:scale-97 sm:inline-flex"
          >
            <MessageCircle
              aria-hidden="true"
              strokeWidth={2}
              className="size-4 transition-transform duration-(--duration-base) ease-enter group-hover/cta:-rotate-8"
            />
            WhatsApp us<span className="sr-only"> (opens WhatsApp in a new tab)</span>
          </a>
          <button
            ref={menuButton}
            type="button"
            aria-expanded={open}
            aria-controls={menuId}
            onClick={() => setOpen((value) => !value)}
            className="-mr-2 inline-flex size-tap items-center justify-center rounded-full lg:hidden"
          >
            {open ? (
              <X aria-hidden="true" strokeWidth={1.6} className="size-5.5" />
            ) : (
              <Menu aria-hidden="true" strokeWidth={1.6} className="size-5.5" />
            )}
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
            <nav aria-label="Main" className="wrap pt-6 pb-12">
              <motion.ul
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
                      className="block py-4.5 text-title font-semibold aria-[current=page]:text-accent"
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
                className="mt-8 flex min-h-13 items-center justify-center gap-2 rounded-full bg-whatsapp px-6 text-button font-semibold text-white"
              >
                <MessageCircle aria-hidden="true" strokeWidth={1.8} className="size-5" />
                Chat on WhatsApp<span className="sr-only"> (opens WhatsApp in a new tab)</span>
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

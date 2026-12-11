import { Logo } from "@/components/logo";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { localePath, type Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/get-dictionary";
import { mainNav, paths } from "@/lib/navigation";
import { LanguageSwitcher } from "./language-switcher";
import { MobileMenu } from "./mobile-menu";
import { NavLink } from "./nav-link";

export function SiteHeader({ locale, t }: { locale: Locale; t: Dictionary }) {
  const items = mainNav.map((item) => ({
    href: localePath(locale, item.path),
    label: t.nav[item.key],
  }));
  const book = { href: localePath(locale, paths.book), label: t.common.bookAppointment };

  return (
    <header className="relative border-b border-stone-200 bg-paper">
      <Container className="flex items-center justify-between gap-4 py-3">
        <Logo href={localePath(locale)} label={t.common.homeLabel} />

        <nav aria-label={t.common.mainNav} className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {items.map((item) => (
              <li key={item.href}>
                <NavLink
                  href={item.href}
                  className="inline-flex min-h-tap items-center rounded-control px-3 font-semibold text-ink no-underline hover:bg-primary-tint"
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <LanguageSwitcher current={locale} label={t.common.language} />
          {/* Wrapped so `hidden` doesn't fight the button's own display class. */}
          <div className="hidden md:block">
            <ButtonLink href={book.href}>{book.label}</ButtonLink>
          </div>
          <MobileMenu
            items={items}
            book={book}
            labels={{ open: t.common.menu, close: t.common.closeMenu, nav: t.common.mainNav }}
          />
        </div>
      </Container>
    </header>
  );
}

import Link from "next/link";
import { ChevronRight, type LucideIcon } from "lucide-react";
import type { ReactNode } from "react";
import { Container } from "@/components/ui/container";

export type Crumb = { label: string; href?: string };

/**
 * Top of every inner page: breadcrumbs, the page's only h1, a short lead and an
 * optional medical icon on the right. Light wash, matching the home hero.
 */
export function PageBanner({
  trail,
  breadcrumbLabel,
  title,
  lead,
  icon: Icon,
  leading,
  children,
}: {
  /** Home first, current page last (without href). */
  trail: readonly Crumb[];
  breadcrumbLabel: string;
  title: string;
  lead?: string;
  icon?: LucideIcon;
  /** Shown before the title, e.g. a doctor's avatar. */
  leading?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <section className="border-b border-stone-200 bg-neel-25">
      <Container className="flex items-center justify-between gap-8 py-8 md:py-12">
        <div className="min-w-0">
          <nav aria-label={breadcrumbLabel}>
            <ol className="flex flex-wrap items-center gap-1 text-sm text-stone-600">
              {trail.map((crumb, i) => (
                <li key={crumb.label} className="flex items-center gap-1">
                  {i > 0 && <ChevronRight aria-hidden="true" className="size-4 text-stone-500" />}
                  {crumb.href ? (
                    <Link href={crumb.href} className="text-primary underline">
                      {crumb.label}
                    </Link>
                  ) : (
                    <span aria-current="page">{crumb.label}</span>
                  )}
                </li>
              ))}
            </ol>
          </nav>
          <div className="mt-4 flex flex-col gap-5 sm:flex-row sm:items-center">
            {leading}
            <div>
              <h1 className="text-4xl text-ink">{title}</h1>
              {lead && <p className="mt-3 max-w-[62ch] text-lg text-stone-600">{lead}</p>}
            </div>
          </div>
          {children}
        </div>
        {Icon && (
          <span
            aria-hidden="true"
            className="hidden size-32 shrink-0 items-center justify-center rounded-pill bg-paper text-primary shadow-raised lg:flex"
          >
            <Icon className="size-14" strokeWidth={1.5} />
          </span>
        )}
      </Container>
    </section>
  );
}

import Link from "next/link";
import { Building2, PhoneCall, Stethoscope, Video, type LucideIcon } from "lucide-react";
import { Container } from "@/components/ui/container";
import { localePath, type Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/get-dictionary";
import { paths } from "@/lib/navigation";

type Shortcut = { key: "find" | "video" | "clinic" | "help"; icon: LucideIcon; path: string; tone: string };

const shortcuts: readonly Shortcut[] = [
  { key: "find", icon: Stethoscope, path: paths.doctors, tone: "bg-neel-50 text-primary" },
  { key: "video", icon: Video, path: `${paths.doctors}?mode=video`, tone: "bg-neem-50 text-secondary" },
  { key: "clinic", icon: Building2, path: `${paths.doctors}?mode=clinic`, tone: "bg-accent-tint text-ink" },
  { key: "help", icon: PhoneCall, path: paths.callback, tone: "bg-neel-50 text-primary" },
];

/** The four main tasks, overlapping the bottom of the hero. */
export function ServiceShortcuts({ locale, t }: { locale: Locale; t: Dictionary["home"]["shortcuts"] }) {
  return (
    <nav aria-label={t.label} className="relative z-10 -mt-16">
      <Container>
        <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {shortcuts.map(({ key, icon: Icon, path, tone }) => (
            <li key={key}>
              <Link
                href={localePath(locale, path)}
                className="flex h-full items-center gap-4 rounded-card bg-paper p-4 text-ink no-underline shadow-raised transition-[box-shadow,transform] duration-(--duration-quick) hover:-translate-y-0.5 hover:shadow-overlay sm:p-5"
              >
                <span className={`flex size-12 shrink-0 items-center justify-center rounded-pill ${tone}`}>
                  <Icon aria-hidden="true" className="size-6" strokeWidth={1.75} />
                </span>
                <span>
                  <span className="block font-semibold">{t[key].title}</span>
                  <span className="block text-sm text-stone-600">{t[key].body}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </nav>
  );
}

import Link from "next/link";
import { Building2, Video } from "lucide-react";
import { Container } from "@/components/ui/container";
import { localePath, type Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/get-dictionary";
import { paths } from "@/lib/navigation";

export function CareModes({ locale, t }: { locale: Locale; t: Dictionary["home"]["modes"] }) {
  const modes = [
    { key: "clinic", icon: Building2, copy: t.clinic },
    { key: "video", icon: Video, copy: t.video },
  ] as const;

  return (
    <section aria-labelledby="modes-title" className="bg-rice py-section">
      <Container>
        <h2 id="modes-title" className="text-3xl">
          {t.title}
        </h2>
        <ul className="mt-8 grid gap-4 md:grid-cols-2">
          {modes.map(({ key, icon: Icon, copy }) => (
            <li key={key} className="flex flex-col rounded-card border border-stone-200 bg-paper p-6 sm:p-8">
              <Icon aria-hidden="true" className="size-8 text-primary" strokeWidth={1.75} />
              <h3 className="mt-4 text-2xl">{copy.title}</h3>
              <p className="mt-2 max-w-measure text-stone-600">{copy.body}</p>
              <p className="mt-auto pt-6">
                <Link
                  href={`${localePath(locale, paths.doctors)}?mode=${key}`}
                  className="font-semibold text-primary underline"
                >
                  {copy.cta}
                </Link>
              </p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

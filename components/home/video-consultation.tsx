import Image from "next/image";
import { CircleCheck, Video } from "lucide-react";
import videoPhoto from "@/public/images/video-consultation.webp";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { localePath, type Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/get-dictionary";
import { paths } from "@/lib/navigation";

export function VideoConsultation({ locale, t }: { locale: Locale; t: Dictionary["home"]["video"] }) {
  return (
    <section aria-labelledby="video-title" className="pb-section">
      <Container className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <Image
          src={videoPhoto}
          alt={t.photoAlt}
          sizes="(min-width: 1024px) 36rem, 100vw"
          className="aspect-[4/3] w-full rounded-sheet object-cover"
        />
        <div>
          <h2 id="video-title" className="text-4xl">
            {t.title}
          </h2>
          <p className="mt-4 max-w-[48ch] text-lg text-stone-600">{t.lead}</p>
          <ul className="mt-6 grid gap-3">
            {t.points.map((point) => (
              <li key={point} className="flex gap-3">
                <CircleCheck aria-hidden="true" className="mt-0.5 size-6 shrink-0 text-secondary" />
                {point}
              </li>
            ))}
          </ul>
          <ButtonLink href={`${localePath(locale, paths.doctors)}?mode=video`} className="mt-8">
            <Video aria-hidden="true" className="size-5" />
            {t.cta}
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}

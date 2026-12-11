import { PhoneCall } from "lucide-react";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { siteContact, telHref } from "@/lib/data/contact";
import { localePath, type Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/get-dictionary";
import { paths } from "@/lib/navigation";

export function BookingHelp({ locale, t }: { locale: Locale; t: Dictionary["home"]["help"] }) {
  return (
    <section aria-labelledby="help-title" className="bg-primary py-section text-on-primary">
      <Container className="grid gap-8 md:grid-cols-[1.6fr_1fr] md:items-center">
        <div>
          <h2 id="help-title" className="text-3xl">
            {t.title}
          </h2>
          <p className="mt-3 max-w-measure text-lg">{t.body}</p>
        </div>
        <div className="flex flex-col items-start gap-4 md:items-end">
          <ButtonLink href={localePath(locale, paths.callback)} variant="inverse">
            <PhoneCall aria-hidden="true" className="size-5" />
            {t.cta}
          </ButtonLink>
          <p className="text-sm">
            {t.phoneLabel}{" "}
            <a href={telHref(siteContact.phone)} className="font-semibold text-on-primary underline">
              {siteContact.phone}
            </a>
          </p>
        </div>
      </Container>
    </section>
  );
}

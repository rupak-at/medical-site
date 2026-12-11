import { SearchX } from "lucide-react";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { localePath } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { paths } from "@/lib/navigation";

export default async function NotFound() {
  const { locale, t } = await getDictionary();
  return (
    <section className="bg-neel-25">
      <Container className="flex flex-col items-center py-section text-center">
        <title>{`${t.notFound.metaTitle} · ${t.meta.siteName}`}</title>
        <span className="flex size-28 items-center justify-center rounded-pill bg-paper text-primary shadow-raised">
          <SearchX aria-hidden="true" className="size-12" strokeWidth={1.5} />
        </span>
        <h1 className="mt-8 text-4xl">{t.notFound.title}</h1>
        <p className="mt-4 max-w-measure text-lg text-stone-600">{t.notFound.body}</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <ButtonLink href={localePath(locale)}>{t.notFound.home}</ButtonLink>
          <ButtonLink href={localePath(locale, paths.doctors)} variant="secondary">
            {t.common.findDoctor}
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}

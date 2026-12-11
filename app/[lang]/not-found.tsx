import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { localePath } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { paths } from "@/lib/navigation";

export default async function NotFound() {
  const { locale, t } = await getDictionary();
  return (
    <Container className="py-section">
      <title>{`${t.notFound.metaTitle} · ${t.meta.siteName}`}</title>
      <h1 className="text-4xl">{t.notFound.title}</h1>
      <p className="mt-4 max-w-measure text-lg text-stone-600">{t.notFound.body}</p>
      <div className="mt-8 flex flex-wrap gap-3">
        <ButtonLink href={localePath(locale)}>{t.notFound.home}</ButtonLink>
        <ButtonLink href={localePath(locale, paths.doctors)} variant="secondary">
          {t.common.findDoctor}
        </ButtonLink>
      </div>
    </Container>
  );
}

import type { Metadata } from "next";
import { Suspense } from "react";
import { DoctorDirectory, DoctorDirectorySkeleton } from "@/components/doctors/doctor-directory";
import { Container } from "@/components/ui/container";
import { Notice } from "@/components/ui/notice";
import { Ripple } from "@/components/ui/ripple";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { pageMetadata } from "@/lib/metadata";
import { paths } from "@/lib/navigation";

export async function generateMetadata(): Promise<Metadata> {
  const { locale, t } = await getDictionary();
  return pageMetadata({
    locale,
    path: paths.doctors,
    title: t.doctors.metaTitle,
    description: t.doctors.metaDescription,
    siteName: t.meta.siteName,
  });
}

export default async function DoctorsPage({ searchParams }: PageProps<"/[lang]/doctors">) {
  const { locale, t } = await getDictionary();
  return (
    <Container className="py-10 md:py-14">
      <h1 className="text-4xl">{t.doctors.title}</h1>
      <Ripple className="mt-5" />
      <p className="mt-5 max-w-measure text-lg text-stone-600">{t.doctors.lead}</p>

      <Notice title={t.doctors.sample.title} tone="warning" className="mt-8">
        <p>{t.doctors.sample.body}</p>
      </Notice>

      <div className="mt-8">
        <Suspense fallback={<DoctorDirectorySkeleton label={t.doctors.results.loading} />}>
          <DoctorDirectory locale={locale} t={t.doctors} searchParams={searchParams} />
        </Suspense>
      </div>
    </Container>
  );
}

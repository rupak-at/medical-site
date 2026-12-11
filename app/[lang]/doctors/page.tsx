import type { Metadata } from "next";
import { Stethoscope } from "lucide-react";
import { Suspense } from "react";
import { DoctorDirectory, DoctorDirectorySkeleton } from "@/components/doctors/doctor-directory";
import { Container } from "@/components/ui/container";
import { Notice } from "@/components/ui/notice";
import { PageBanner } from "@/components/ui/page-banner";
import { localePath } from "@/lib/i18n/config";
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
    <>
      <PageBanner
        trail={[{ label: t.common.home, href: localePath(locale) }, { label: t.doctors.title }]}
        breadcrumbLabel={t.common.breadcrumb}
        title={t.doctors.title}
        lead={t.doctors.lead}
        icon={Stethoscope}
      />
      <Container className="py-8 md:py-12">
        <Notice title={t.doctors.sample.title} tone="warning">
          <p>{t.doctors.sample.body}</p>
        </Notice>
        <div className="mt-8">
          <Suspense fallback={<DoctorDirectorySkeleton label={t.doctors.results.loading} />}>
            <DoctorDirectory locale={locale} t={t.doctors} searchParams={searchParams} />
          </Suspense>
        </div>
      </Container>
    </>
  );
}

import { buildStrapiMetadata } from '@/lib/seo';
import type { Metadata } from 'next';
import { connection } from 'next/server';
import { Suspense } from 'react';
import { PageLoadingSkeleton } from '@/components/common/PageLoadingSkeleton';
import { DoctorsAndHospitalsScreen } from '@/screens/industries/DoctorsAndHospitalsScreen';
import { getLandingData, getResolvedPageBySlug } from '@/lib/strapi';
import type { HeroSection } from '@/types/strapi';

export async function generateMetadata(): Promise<Metadata> {
  const pageRes = await getResolvedPageBySlug('doctors-and-hospitals-websites');
  return buildStrapiMetadata(pageRes.data?.page?.seo, {
  title: 'Walstar Technologies | Healthcare Websites for Doctors & Hospitals',
  description:
    'We design and build secure, fast websites for doctors, clinics and hospitals, with online booking, SEO and WhatsApp built in.',
});
}

async function DoctorsAndHospitalsContent() {
  await connection();
  const [{ data }, pageRes] = await Promise.all([
    getLandingData(),
    getResolvedPageBySlug('doctors-and-hospitals-websites'),
  ]);
  const sections = pageRes.data?.page?.sections ?? [];
  const heroFromStrapi = sections.find(
    (s): s is HeroSection => s.__component === 'sections.hero'
  );
  return (
    <DoctorsAndHospitalsScreen
      siteSetting={data.siteSetting}
      navbar={data.navbar}
      services={data.services}
      products={data.products}
      footer={data.footer}
      heroSection={heroFromStrapi ?? null}
      strapiSections={sections as Array<Record<string, unknown> & { __component?: string }>}
    />
  );
}

export default function DoctorsAndHospitalsWebsitesPage() {
  return (
    <Suspense fallback={<PageLoadingSkeleton />}>
      <DoctorsAndHospitalsContent />
    </Suspense>
  );
}

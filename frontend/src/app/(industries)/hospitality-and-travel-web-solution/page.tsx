import { buildStrapiMetadata } from '@/lib/seo';
import type { Metadata } from 'next';
import { connection } from 'next/server';
import { Suspense } from 'react';
import { PageLoadingSkeleton } from '@/components/common/PageLoadingSkeleton';
import { HospitalityTravelScreen } from '@/screens/industries/HospitalityTravelScreen';
import { getLandingData, getResolvedPageBySlug } from '@/lib/strapi';
import type { HeroSection } from '@/types/strapi';

export async function generateMetadata(): Promise<Metadata> {
  const pageRes = await getResolvedPageBySlug('hospitality-and-travel-web-solution');
  return buildStrapiMetadata(pageRes.data?.page?.seo, {
  title: 'Walstar Technologies | Hospitality & Travel Web Solutions',
  description:
    'Attract more travelers, showcase your destinations, and grow your travel business with modern, fast, and conversion-focused travel websites.',
});
}

async function HospitalityTravelContent() {
  await connection();
  const [{ data }, pageRes] = await Promise.all([
    getLandingData(),
    getResolvedPageBySlug('hospitality-and-travel-web-solution'),
  ]);
  const sections = pageRes.data?.page?.sections ?? [];
  const heroFromStrapi = sections.find(
    (s): s is HeroSection => s.__component === 'sections.hero'
  );
  return (
    <HospitalityTravelScreen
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

export default function HospitalityTravelPage() {
  return (
    <Suspense fallback={<PageLoadingSkeleton />}>
      <HospitalityTravelContent />
    </Suspense>
  );
}

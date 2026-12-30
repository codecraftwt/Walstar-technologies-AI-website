import { buildStrapiMetadata } from '@/lib/seo';
import type { Metadata } from 'next';
import { connection } from 'next/server';
import { Suspense } from 'react';
import { PageLoadingSkeleton } from '@/components/common/PageLoadingSkeleton';
import { EcommerceRetailScreen } from '@/screens/industries/EcommerceRetailScreen';
import { getLandingData, getResolvedPageBySlug } from '@/lib/strapi';
import type { HeroSection } from '@/types/strapi';

export async function generateMetadata(): Promise<Metadata> {
  const pageRes = await getResolvedPageBySlug('ecommerce-retail');
  return buildStrapiMetadata(pageRes.data?.page?.seo, {
  title: 'Walstar Technologies | eCommerce & Retail Website Development',
  description:
    'Custom-built eCommerce solutions for retail brands and online stores focused on delivering seamless shopping experiences and increasing conversions.',
});
}

async function EcommerceRetailContent() {
  await connection();
  const [{ data }, pageRes] = await Promise.all([
    getLandingData(),
    getResolvedPageBySlug('ecommerce-retail'),
  ]);
  const sections = pageRes.data?.page?.sections ?? [];
  const heroFromStrapi = sections.find(
    (s): s is HeroSection => s.__component === 'sections.hero'
  );
  return (
    <EcommerceRetailScreen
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

export default function EcommerceRetailPage() {
  return (
    <Suspense fallback={<PageLoadingSkeleton />}>
      <EcommerceRetailContent />
    </Suspense>
  );
}

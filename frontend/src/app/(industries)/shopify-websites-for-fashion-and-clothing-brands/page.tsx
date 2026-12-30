import { buildStrapiMetadata } from '@/lib/seo';
import type { Metadata } from 'next';
import { connection } from 'next/server';
import { Suspense } from 'react';
import { PageLoadingSkeleton } from '@/components/common/PageLoadingSkeleton';
import { FashionClothingScreen } from '@/screens/industries/FashionClothingScreen';
import { getLandingData, getResolvedPageBySlug } from '@/lib/strapi';
import type { HeroSection } from '@/types/strapi';

export async function generateMetadata(): Promise<Metadata> {
  const pageRes = await getResolvedPageBySlug('shopify-websites-for-fashion-and-clothing-brands');
  return buildStrapiMetadata(pageRes.data?.page?.seo, {
  title: 'Walstar Technologies | Fashion & Clothing Shopify Website Development',
  description: 'Shopify stores for fashion and apparel brands, designed to showcase collections, simplify shopping and grow online sales.',
});
}

async function FashionClothingContent() {
  await connection();
  const [{ data }, pageRes] = await Promise.all([
    getLandingData(),
    getResolvedPageBySlug('shopify-websites-for-fashion-and-clothing-brands'),
  ]);
  const sections = pageRes.data?.page?.sections ?? [];
  const heroFromStrapi = sections.find(
    (section): section is HeroSection => section.__component === 'sections.hero'
  );

  return (
    <FashionClothingScreen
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

export default function FashionClothingBrandsPage() {
  return (
    <Suspense fallback={<PageLoadingSkeleton />}>
      <FashionClothingContent />
    </Suspense>
  );
}

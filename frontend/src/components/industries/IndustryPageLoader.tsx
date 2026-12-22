import { connection } from 'next/server';
import { Suspense } from 'react';
import { PageLoadingSkeleton } from '@/components/common/PageLoadingSkeleton';
import { IndustryEditorialLayout } from '@/components/industries/IndustryEditorialLayout';
import { INDUSTRY_SCREENS } from '@/data/industry-screens';
import { getLandingData, getResolvedPageBySlug } from '@/lib/strapi';
import type { HeroSection } from '@/types/strapi';

async function IndustryPageContent({
  slug,
  strapiSlug,
}: {
  slug: string;
  strapiSlug?: string;
}) {
  await connection();
  const content = INDUSTRY_SCREENS[slug];
  const [{ data }, pageRes] = await Promise.all([
    getLandingData(),
    getResolvedPageBySlug(strapiSlug || slug),
  ]);
  const sections = pageRes.data?.page?.sections ?? [];
  const heroFromStrapi = sections.find(
    (s): s is HeroSection => s.__component === 'sections.hero'
  );

  return (
    <IndustryEditorialLayout
      content={content}
      strapiSections={sections as Array<Record<string, unknown> & { __component?: string }>}
      siteSetting={data.siteSetting}
      navbar={data.navbar}
      services={data.services}
      products={data.products}
      footer={data.footer}
      heroSection={heroFromStrapi ?? null}
    />
  );
}

export function IndustryPageLoader({
  slug,
  strapiSlug,
}: {
  slug: string;
  strapiSlug?: string;
}) {
  return (
    <Suspense fallback={<PageLoadingSkeleton />}>
      <IndustryPageContent slug={slug} strapiSlug={strapiSlug} />
    </Suspense>
  );
}

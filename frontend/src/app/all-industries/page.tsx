import { buildStrapiMetadata } from '@/lib/seo';
import type { Metadata } from 'next';
import { connection } from 'next/server';
import { Suspense } from 'react';
import { HeroBlock } from '@/components/common/HeroBlock';
import { PageLoadingSkeleton } from '@/components/common/PageLoadingSkeleton';
import { WalstarTopbar } from '@/components/common/WalstarBranding';
import {
  ALL_INDUSTRIES,
  IndustryGrid,
  type IndustryGridItem,
} from '@/components/industries/IndustryGrid';
import { WalstarFooter } from '@/components/layout/WalstarFooter';
import { getLandingData, getResolvedPageBySlug, getStrapiMediaUrl } from '@/lib/strapi';
import type { HeroSection } from '@/types/strapi';

export async function generateMetadata(): Promise<Metadata> {
  const pageRes = await getResolvedPageBySlug('all-industries');
  return buildStrapiMetadata(pageRes.data?.page?.seo, {
  title: 'All Industries | Walstar Technologies',
  description:
    'Explore industry-specific web development, eCommerce, and digital solutions crafted by Walstar Technologies.',
});
}

const HERO_SECTION: HeroSection = {
  id: 0,
  __component: 'sections.hero',
  variant: 'compact',
  chip: 'All Industries',
  headlinePrefix: 'Tailored Digital Solutions',
  headlineSerif: 'For Every Industry',
  description:
    'We design and engineer high-converting websites, eCommerce stores, and custom web platforms tailored to your sector.',
  backgroundImage: {
    id: 0,
    url: '/images/contact-hero-building.jpg',
    alternativeText: 'Walstar Industries Hero',
  },
};

async function AllIndustriesContent() {
  await connection();
  const [{ data }, pageRes] = await Promise.all([
    getLandingData(),
    getResolvedPageBySlug('all-industries'),
  ]);
  const heroSection =
    (pageRes.data?.page?.sections?.find(
      (s) => s.__component === 'sections.hero',
    ) as HeroSection | undefined) ?? HERO_SECTION;
  const industryItems: IndustryGridItem[] =
    data.industries && data.industries.length > 0
      ? data.industries.map((ind) => ({
          slug: ind.slug,
          name: ind.title,
          description: ind.description || '',
          href: ind.route || `/${ind.slug}`,
          imageUrl: getStrapiMediaUrl(ind.featuredImage?.url) || undefined,
          iconUrl: getStrapiMediaUrl(ind.icon?.url) || undefined,
        }))
      : ALL_INDUSTRIES;

  return (
    <>
      <WalstarTopbar siteSetting={data.siteSetting} />
      <HeroBlock
        section={heroSection}
        navbar={data.navbar}
        siteSetting={data.siteSetting}
        includeNavbar={true}
        currentPath="/all-industries"
        pageType="service"
        services={data.services}
        products={data.products}
      />
      <main>
        <IndustryGrid industries={industryItems} />
      </main>
      <WalstarFooter footer={data.footer} siteSetting={data.siteSetting} />
    </>
  );
}

export default function AllIndustriesPage() {
  return (
    <Suspense fallback={<PageLoadingSkeleton />}>
      <AllIndustriesContent />
    </Suspense>
  );
}

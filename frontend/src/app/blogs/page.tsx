import type { Metadata } from 'next';
import { connection } from 'next/server';
import { Suspense } from 'react';
import { BlogsGrid } from '@/components/blogs/BlogsGrid';
import { HeroBlock } from '@/components/common/HeroBlock';
import { PageLoadingSkeleton } from '@/components/common/PageLoadingSkeleton';
import { WalstarTopbar } from '@/components/common/WalstarBranding';
import { WalstarFooter } from '@/components/layout/WalstarFooter';
import { getLandingData } from '@/lib/strapi';
import type { HeroSection } from '@/types/strapi';

export const metadata: Metadata = {
  title: 'Blogs | Walstar Technologies',
  description:
    'Insights, guides, and engineering perspectives on web design, mobile app development, and digital transformation.',
};

const HERO_SECTION: HeroSection = {
  id: 0,
  __component: 'sections.hero',
  variant: 'compact',
  chip: 'Our Blog',
  headlinePrefix: 'Insights, Ideas & ',
  headlineSerif: 'Engineering Stories',
  description:
    'Practical guides and perspectives on mobile app development, modern web design, and digital growth.',
  backgroundImage: {
    id: 0,
    url: '/images/contact-hero-building.jpg',
    alternativeText: 'Walstar Technologies Blog',
  },
};

async function BlogsPageContent() {
  await connection();
  const { data } = await getLandingData();
  return (
    <>
      <WalstarTopbar siteSetting={data.siteSetting} />
      <HeroBlock
        section={HERO_SECTION}
        navbar={data.navbar}
        siteSetting={data.siteSetting}
        includeNavbar={true}
        currentPath="/blogs"
        pageType="blog"
        services={data.services}
        products={data.products}
      />
      <main>
        <BlogsGrid />
      </main>
      <WalstarFooter footer={data.footer} siteSetting={data.siteSetting} />
    </>
  );
}

export default function BlogsPage() {
  return (
    <Suspense fallback={<PageLoadingSkeleton />}>
      <BlogsPageContent />
    </Suspense>
  );
}

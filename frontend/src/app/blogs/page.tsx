import type { Metadata } from 'next';
import { connection } from 'next/server';
import { Suspense } from 'react';
import { BlogsGrid } from '@/components/blogs/BlogsGrid';
import { HeroBlock } from '@/components/common/HeroBlock';
import { PageLoadingSkeleton } from '@/components/common/PageLoadingSkeleton';
import { WalstarTopbar } from '@/components/common/WalstarBranding';
import { WalstarFooter } from '@/components/layout/WalstarFooter';
import { buildStrapiMetadata } from '@/lib/seo';
import { getBlogPosts, getLandingData, getResolvedPageBySlug, getStrapiMediaUrl } from '@/lib/strapi';
import type { HeroSection } from '@/types/strapi';

export async function generateMetadata(): Promise<Metadata> {
  const pageRes = await getResolvedPageBySlug('blogs');
  return buildStrapiMetadata(pageRes.data?.page?.seo, {
    title: 'Blogs | Walstar Technologies',
    description:
      'Insights, guides, and engineering perspectives on web design, mobile app development, and digital transformation.',
  });
}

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
  const [{ data }, strapiBlogs, pageRes] = await Promise.all([
    getLandingData(),
    getBlogPosts(),
    getResolvedPageBySlug('blogs'),
  ]);
  const heroSection =
    (pageRes.data?.page?.sections?.find(
      (s) => s.__component === 'sections.hero',
    ) as HeroSection | undefined) ?? HERO_SECTION;
  const blogItems =
    strapiBlogs.length > 0
      ? strapiBlogs.map((b) => ({
          slug: b.slug,
          href: `/${b.slug}`,
          title: b.title,
          category: b.category,
          excerpt: b.hero?.description ?? b.excerpt ?? undefined,
          readTime: b.readTime ?? undefined,
          publishedAt: b.publishedLabel ?? undefined,
          imageUrl:
            getStrapiMediaUrl(b.featuredImage?.url) ||
            b.featuredImageUrl ||
            getStrapiMediaUrl(b.hero?.backgroundImage?.url) ||
            b.heroBannerUrl ||
            undefined,
        }))
      : undefined;
  return (
    <>
      <WalstarTopbar siteSetting={data.siteSetting} />
      <HeroBlock
        section={heroSection}
        navbar={data.navbar}
        siteSetting={data.siteSetting}
        includeNavbar={true}
        currentPath="/blogs"
        pageType="blog"
        services={data.services}
        products={data.products}
      />
      <main>
        <BlogsGrid blogs={blogItems} />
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

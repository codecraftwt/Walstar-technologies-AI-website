import { buildStrapiMetadata } from '@/lib/seo';
import type { Metadata } from 'next';
import { connection } from 'next/server';
import { Suspense } from 'react';
import { HeroBlock } from '@/components/common/HeroBlock';
import { PageLoadingSkeleton } from '@/components/common/PageLoadingSkeleton';
import { WalstarTopbar } from '@/components/common/WalstarBranding';
import { IndustryGrid, type IndustryGridItem } from '@/components/industries/IndustryGrid';
import { WalstarFooter } from '@/components/layout/WalstarFooter';
import { getLandingData, getResolvedPageBySlug, getStrapiMediaUrl } from '@/lib/strapi';
import type { HeroSection } from '@/types/strapi';

export async function generateMetadata(): Promise<Metadata> {
  const pageRes = await getResolvedPageBySlug('all-migrations');
  return buildStrapiMetadata(pageRes.data?.page?.seo, {
  title: 'Platform Migrations | Walstar Technologies',
  description:
    'Zero-downtime, SEO-safe website and eCommerce platform migrations to WordPress and Shopify.',
});
}

const MIGRATION_GRID_ITEMS: IndustryGridItem[] = [
  {
    slug: 'drupal-to-wordpress',
    name: 'Drupal to WordPress',
    tagline: 'Enterprise CMS Migration',
    description:
      'Zero-downtime, SEO-safe migration from Drupal to WordPress with complete content, taxonomy, and URL redirect preservation.',
    href: '/drupal-to-wordpress',
    imageUrl: '/images/contact-hero-building.jpg',
  },
  {
    slug: 'joomla-to-wordpress',
    name: 'Joomla to WordPress',
    tagline: 'SEO-Safe CMS Upgrade',
    description:
      'Migrate your Joomla website to WordPress without losing rankings, traffic, or structured content.',
    href: '/joomla-to-wordpress',
    imageUrl: '/images/contact-hero-building.jpg',
  },
  {
    slug: 'hubspot-to-wordpress',
    name: 'HubSpot to WordPress',
    tagline: 'Lower Licensing Costs',
    description:
      'Upgrade your HubSpot CMS website to WordPress for full design freedom, better SEO control, and lower costs.',
    href: '/hubspot-to-wordpress',
    imageUrl: '/images/contact-hero-building.jpg',
  },
  {
    slug: 'squarespace-to-wordpress',
    name: 'Squarespace to WordPress',
    tagline: 'Scalable Publishing',
    description:
      'Move from Squarespace to WordPress for custom plugins, full ownership, and stronger organic growth.',
    href: '/squarespace-to-wordpress',
    imageUrl: '/images/contact-hero-building.jpg',
  },
  {
    slug: 'magento-to-shopify',
    name: 'Magento to Shopify',
    tagline: 'High-Speed eCommerce',
    description:
      'Migrate your Magento store to Shopify without data loss — preserving products, customers, orders, and SEO.',
    href: '/magento-to-shopify',
    imageUrl: '/images/contact-hero-building.jpg',
  },
  {
    slug: 'bigcommerce-to-shopify',
    name: 'BigCommerce to Shopify',
    tagline: 'Seamless Store Transfer',
    description:
      'Switch from BigCommerce to Shopify with zero downtime, Shop Pay checkout, and full catalog accuracy.',
    href: '/bigcommerce-to-shopify',
    imageUrl: '/images/contact-hero-building.jpg',
  },
];

const HERO_SECTION: HeroSection = {
  id: 0,
  __component: 'sections.hero',
  variant: 'compact',
  chip: 'Platform Migrations',
  headlinePrefix: 'Seamless Website &',
  headlineSerif: 'eCommerce Migrations',
  description:
    'Zero-downtime, SEO-safe migrations from legacy CMS and eCommerce platforms to WordPress and Shopify.',
  backgroundImage: {
    id: 0,
    url: '/images/contact-hero-building.jpg',
    alternativeText: 'Walstar Platform Migrations',
  },
};

async function AllMigrationsContent() {
  await connection();
  const [{ data }, pageRes] = await Promise.all([
    getLandingData(),
    getResolvedPageBySlug('all-migrations'),
  ]);
  const heroSection =
    (pageRes.data?.page?.sections?.find(
      (s) => s.__component === 'sections.hero',
    ) as HeroSection | undefined) ?? HERO_SECTION;
  const migrationItems: IndustryGridItem[] =
    data.migrations && data.migrations.length > 0
      ? data.migrations.map((mig) => ({
          slug: mig.slug,
          name: mig.title,
          description: mig.description || '',
          href: mig.route || `/${mig.slug}`,
          imageUrl: getStrapiMediaUrl(mig.featuredImage?.url) || undefined,
          iconUrl: getStrapiMediaUrl(mig.icon?.url) || undefined,
        }))
      : MIGRATION_GRID_ITEMS;

  return (
    <>
      <WalstarTopbar siteSetting={data.siteSetting} />
      <HeroBlock
        section={heroSection}
        navbar={data.navbar}
        siteSetting={data.siteSetting}
        includeNavbar={true}
        currentPath="/all-migrations"
        pageType="service"
        services={data.services}
        products={data.products}
      />
      <main>
        <IndustryGrid
          industries={migrationItems}
          pill="PLATFORM MIGRATIONS"
          headingPrefix="Explore Our "
          headingSerif="Migration Services"
          description="Select your current platform to see our zero-downtime, SEO-safe migration process, benchmarks, and deliverables."
        />
      </main>
      <WalstarFooter footer={data.footer} siteSetting={data.siteSetting} />
    </>
  );
}

export default function AllMigrationsPage() {
  return (
    <Suspense fallback={<PageLoadingSkeleton />}>
      <AllMigrationsContent />
    </Suspense>
  );
}

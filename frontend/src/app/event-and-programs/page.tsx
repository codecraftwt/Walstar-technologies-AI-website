import type { Metadata } from 'next';
import { connection } from 'next/server';
import { Suspense } from 'react';
import { HeroBlock } from '@/components/common/HeroBlock';
import { PageLoadingSkeleton } from '@/components/common/PageLoadingSkeleton';
import { WalstarTopbar } from '@/components/common/WalstarBranding';
import { EventsGrid } from '@/components/events/EventsGrid';
import { WalstarFooter } from '@/components/layout/WalstarFooter';
import { buildStrapiMetadata } from '@/lib/seo';
import { getEvents, getLandingData, getResolvedPageBySlug } from '@/lib/strapi';
import type { HeroSection } from '@/types/strapi';

export async function generateMetadata(): Promise<Metadata> {
  const pageRes = await getResolvedPageBySlug('event-and-programs');
  return buildStrapiMetadata(pageRes.data?.page?.seo, {
    title: 'Events & Programs | Walstar Technologies',
    description:
      'Explore past and upcoming webinars, workshops, and community programs from Walstar Technologies.',
  });
}

const HERO_SECTION: HeroSection = {
  id: 0,
  __component: 'sections.hero',
  variant: 'compact',
  chip: 'Events & Programs',
  headlinePrefix: 'Events & ',
  headlineSerif: 'Programs',
  description:
    'Explore our upcoming webinars, workshops, and community initiatives across English, Marathi, and Hindi.',
  backgroundImage: {
    id: 0,
    url: '/images/contact-hero-building.jpg',
    alternativeText: 'Walstar Technologies Events & Programs',
  },
};

async function EventsAndProgramsContent() {
  await connection();
  const [{ data }, strapiEvents, pageRes] = await Promise.all([
    getLandingData(),
    getEvents(),
    getResolvedPageBySlug('event-and-programs'),
  ]);

  const eventItems =
    strapiEvents.length > 0
      ? strapiEvents.map((e) => ({
          slug: e.slug,
          href: `/event/${e.slug}`,
          title: e.title,
          category: e.category,
          description: e.shortDescription,
          date: e.date,
          time: e.time,
          imageUrl: e.imageUrl,
        }))
      : undefined;

  const heroSection =
    (pageRes.data?.page?.sections?.find(
      (s) => s.__component === 'sections.hero',
    ) as HeroSection | undefined) ?? HERO_SECTION;

  return (
    <>
      <WalstarTopbar siteSetting={data.siteSetting} />
      <HeroBlock
        section={heroSection}
        navbar={data.navbar}
        siteSetting={data.siteSetting}
        includeNavbar={true}
        currentPath="/event-and-programs"
        pageType="about"
        services={data.services}
        products={data.products}
      />
      <main>
        <EventsGrid events={eventItems} />
      </main>
      <WalstarFooter footer={data.footer} siteSetting={data.siteSetting} />
    </>
  );
}

export default function EventsAndProgramsPage() {
  return (
    <Suspense fallback={<PageLoadingSkeleton />}>
      <EventsAndProgramsContent />
    </Suspense>
  );
}

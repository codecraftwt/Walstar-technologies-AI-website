import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { connection } from 'next/server';
import { Suspense } from 'react';
import { PageLoadingSkeleton } from '@/components/common/PageLoadingSkeleton';
import { EventDetailTemplate } from '@/components/events/EventDetailTemplate';
import { getEventBySlug } from '@/components/events/events-data';
import { buildStrapiMetadata } from '@/lib/seo';
import {
  getEventBySlugFromStrapi,
  getLandingData,
  getResolvedPageBySlug,
} from '@/lib/strapi';
import type { HeroSection } from '@/types/strapi';

interface EventPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({
  params,
}: EventPageProps): Promise<Metadata> {
  const { slug } = await params;
  const event = (await getEventBySlugFromStrapi(slug)) ?? getEventBySlug(slug);
  if (!event) {
    return {
      title: 'Event Not Found | Walstar Technologies',
    };
  }
  return buildStrapiMetadata(undefined, {
    title: `${event.title} | Walstar Technologies`,
    description: event.shortDescription,
    ogImageUrl: event.imageUrl,
  });
}

async function EventDetailContent({ slug }: { slug: string }) {
  await connection();
  const [strapiEvent, { data }, pageRes] = await Promise.all([
    getEventBySlugFromStrapi(slug),
    getLandingData(),
    getResolvedPageBySlug('event-and-programs'),
  ]);
  const event = strapiEvent ?? getEventBySlug(slug);
  if (!event) {
    notFound();
  }

  const pageHero = pageRes.data?.page?.sections?.find(
    (s) => s.__component === 'sections.hero'
  ) as HeroSection | undefined;

  return (
    <EventDetailTemplate
      event={event}
      navbar={data.navbar}
      siteSetting={data.siteSetting}
      footer={data.footer}
      services={data.services}
      products={data.products}
      heroBackgroundImage={pageHero?.backgroundImage}
    />
  );
}

export default async function EventDetailPage({ params }: EventPageProps) {
  const { slug } = await params;
  return (
    <Suspense fallback={<PageLoadingSkeleton />}>
      <EventDetailContent slug={slug} />
    </Suspense>
  );
}

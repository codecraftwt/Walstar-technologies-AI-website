import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { connection } from 'next/server';
import { Suspense } from 'react';
import { PageLoadingSkeleton } from '@/components/common/PageLoadingSkeleton';
import { EventDetailTemplate } from '@/components/events/EventDetailTemplate';
import { getEventBySlug } from '@/components/events/events-data';
import { getEventBySlugFromStrapi, getLandingData } from '@/lib/strapi';

interface EventPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({
  params,
}: EventPageProps): Promise<Metadata> {
  const { slug } = await params;
  const event = getEventBySlug(slug);
  if (!event) {
    return {
      title: 'Event Not Found | Walstar Technologies',
    };
  }
  return {
    title: `${event.title} | Walstar Technologies`,
    description: event.shortDescription,
  };
}

async function EventDetailContent({ slug }: { slug: string }) {
  await connection();
  const [strapiEvent, { data }] = await Promise.all([
    getEventBySlugFromStrapi(slug),
    getLandingData(),
  ]);
  const event = strapiEvent ?? getEventBySlug(slug);
  if (!event) {
    notFound();
  }

  return (
    <EventDetailTemplate
      event={event}
      navbar={data.navbar}
      siteSetting={data.siteSetting}
      footer={data.footer}
      services={data.services}
      products={data.products}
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

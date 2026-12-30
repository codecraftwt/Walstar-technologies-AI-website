import type { Metadata } from 'next';
import { Suspense } from 'react';
import { connection } from 'next/server';
import { PageLoadingSkeleton } from '@/components/common/PageLoadingSkeleton';
import { buildStrapiMetadata } from '@/lib/seo';
import { HomeScreen } from '@/screens/homepage/HomeScreen';
import { getLandingData } from '@/lib/strapi';

export async function generateMetadata(): Promise<Metadata> {
  const { data } = await getLandingData();
  return buildStrapiMetadata(data.page?.seo, {
    title: 'Walstar Technologies | AI, Automation & Software',
    description:
      'We combine AI, intelligent automation, and modern software engineering to help brands innovate faster and scale with confidence.',
  });
}

async function LandingContent() {
  await connection();
  const { data, source } = await getLandingData();
  return <HomeScreen data={data} source={source} />;
}

export default function HomePage() {
  return (
    <Suspense fallback={<PageLoadingSkeleton />}>
      <LandingContent />
    </Suspense>
  );
}

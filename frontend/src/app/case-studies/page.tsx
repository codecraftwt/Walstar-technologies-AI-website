import type { Metadata } from 'next';
import { connection } from 'next/server';
import { Suspense } from 'react';
import { PageLoadingSkeleton } from '@/components/common/PageLoadingSkeleton';
import { getLandingData, getResolvedPageBySlug } from '@/lib/strapi';
import { CaseStudiesScreen } from '@/screens/case-studies/CaseStudiesScreen';

export const metadata: Metadata = {
  title: 'Case Studies | Walstar Technologies',
  description:
    'Explore real-world projects and client success stories from Walstar Technologies.',
};

async function CaseStudiesOverviewContent() {
  await connection();
  const [{ data }, pageRes] = await Promise.all([
    getLandingData(),
    getResolvedPageBySlug('case-studies'),
  ]);
  return <CaseStudiesScreen data={data} page={pageRes.data?.page} />;
}

export default function CaseStudiesPage() {
  return (
    <Suspense fallback={<PageLoadingSkeleton />}>
      <CaseStudiesOverviewContent />
    </Suspense>
  );
}

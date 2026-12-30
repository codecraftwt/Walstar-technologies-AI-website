import type { Metadata } from 'next';
import { Suspense } from 'react';
import { PageLoadingSkeleton } from '@/components/common/PageLoadingSkeleton';
import { ResolvedPageView } from '@/components/page-renderer/ResolvedPageView';
import { buildStrapiMetadata } from '@/lib/seo';
import { getResolvedPageBySlug } from '@/lib/strapi';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const pageRes = await getResolvedPageBySlug(slug);
  const page = pageRes.data?.page;
  return buildStrapiMetadata(page?.seo, {
    title: page?.title
      ? `${page.title} | Walstar Technologies`
      : 'Walstar Technologies | AI, Automation & Software',
    description:
      'We combine AI, intelligent automation, and modern software engineering to help brands innovate faster and scale with confidence.',
  });
}


export default function DynamicPageRoute({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense fallback={<PageLoadingSkeleton />}>
      <ResolvedPageView params={params} />
    </Suspense>
  );
}

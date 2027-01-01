import { notFound } from 'next/navigation';
import { connection } from 'next/server';
import type { Metadata } from 'next';
import { Suspense } from 'react';
import { buildStrapiMetadata } from '@/lib/seo';
import { getCaseStudyBySlug, getLandingData, getResolvedPageBySlug } from '@/lib/strapi';
import { DynamicCaseStudyScreen } from '@/screens/case-studies/DynamicCaseStudyScreen';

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
      : 'Case Studies | Walstar Technologies',
    description:
      'Explore real projects and measurable business results delivered by Walstar Technologies.',
  });
}

async function CaseStudyRouteContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  await connection();
  const { slug } = await params;
  const decodedSlug = decodeURIComponent(slug);

  const [landingRes, pageRes, caseStudy] = await Promise.all([
    getLandingData(),
    getResolvedPageBySlug(decodedSlug),
    getCaseStudyBySlug(decodedSlug),
  ]);

  if (!caseStudy && !pageRes.data?.page) {
    notFound();
  }

  return (
    <DynamicCaseStudyScreen
      data={landingRes.data}
      caseStudy={caseStudy}
      page={pageRes.data?.page}
    />
  );
}

export default function CaseStudyDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense fallback={<div className="min-h-screen animate-pulse bg-[#F3F4F6]" />}>
      <CaseStudyRouteContent params={params} />
    </Suspense>
  );
}

import { getResolvedPageBySlug } from '@/lib/strapi';
import { buildStrapiMetadata } from '@/lib/seo';
import type { Metadata } from 'next';
import { IndustryPageLoader } from '@/components/industries/IndustryPageLoader';

export async function generateMetadata(): Promise<Metadata> {
  const pageRes = await getResolvedPageBySlug('real-estate');
  return buildStrapiMetadata(pageRes.data?.page?.seo, {
  title: 'Walstar Technologies | Real Estate Website Development',
  description:
    'High-converting websites for real estate developers, brokers, and agencies featuring property showcases and site-visit booking.',
});
}

export default function RealEstatePage() {
  return <IndustryPageLoader slug="real-estate" />;
}

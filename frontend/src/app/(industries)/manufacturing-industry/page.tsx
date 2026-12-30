import { getResolvedPageBySlug } from '@/lib/strapi';
import { buildStrapiMetadata } from '@/lib/seo';
import type { Metadata } from 'next';
import { IndustryPageLoader } from '@/components/industries/IndustryPageLoader';

export async function generateMetadata(): Promise<Metadata> {
  const pageRes = await getResolvedPageBySlug('manufacturing-industry');
  return buildStrapiMetadata(pageRes.data?.page?.seo, {
  title: 'Walstar Technologies | Manufacturing & Industrial Web Solutions',
  description:
    'Structured B2B manufacturing websites featuring product specification catalogs, ISO credentials, and RFQ workflows.',
});
}

export default function ManufacturingIndustryPage() {
  return <IndustryPageLoader slug="manufacturing-industry" />;
}

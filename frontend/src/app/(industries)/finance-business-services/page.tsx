import { getResolvedPageBySlug } from '@/lib/strapi';
import { buildStrapiMetadata } from '@/lib/seo';
import type { Metadata } from 'next';
import { IndustryPageLoader } from '@/components/industries/IndustryPageLoader';

export async function generateMetadata(): Promise<Metadata> {
  const pageRes = await getResolvedPageBySlug('finance-business-services');
  return buildStrapiMetadata(pageRes.data?.page?.seo, {
  title: 'Walstar Technologies | Finance & Business Services Web Solutions',
  description:
    'Authoritative websites for financial advisors, accounting firms, and business consultants designed for trust and client intake.',
});
}

export default function FinanceBusinessServicesPage() {
  return <IndustryPageLoader slug="finance-business-services" />;
}

import { getResolvedPageBySlug } from '@/lib/strapi';
import { buildStrapiMetadata } from '@/lib/seo';
import type { Metadata } from 'next';
import { IndustryPageLoader } from '@/components/industries/IndustryPageLoader';

export async function generateMetadata(): Promise<Metadata> {
  const pageRes = await getResolvedPageBySlug('legal-web-solutions');
  return buildStrapiMetadata(pageRes.data?.page?.seo, {
  title: 'Walstar Technologies | Legal Services & Law Firm Web Development',
  description:
    'Professional websites for law firms and attorneys featuring practice area pages, attorney profiles, and confidential consultations.',
});
}

export default function LegalWebSolutionsPage() {
  return <IndustryPageLoader slug="legal-services" strapiSlug="legal-web-solutions" />;
}

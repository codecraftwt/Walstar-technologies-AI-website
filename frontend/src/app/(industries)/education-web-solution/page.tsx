import { getResolvedPageBySlug } from '@/lib/strapi';
import { buildStrapiMetadata } from '@/lib/seo';
import type { Metadata } from 'next';
import { IndustryPageLoader } from '@/components/industries/IndustryPageLoader';

export async function generateMetadata(): Promise<Metadata> {
  const pageRes = await getResolvedPageBySlug('education-web-solution');
  return buildStrapiMetadata(pageRes.data?.page?.seo, {
  title: 'Walstar Technologies | Education & E-Learning Website Development',
  description:
    'Modern websites for schools, academies, and EdTech platforms featuring course catalogs and admissions inquiries.',
});
}

export default function EducationWebSolutionPage() {
  return <IndustryPageLoader slug="education-elearning" strapiSlug="education-web-solution" />;
}

import type { Metadata } from 'next';
import { IndustryPageLoader } from '@/components/industries/IndustryPageLoader';

export const metadata: Metadata = {
  title: 'Walstar Technologies | Education & E-Learning Website Development',
  description:
    'Modern websites for schools, academies, and EdTech platforms featuring course catalogs and admissions inquiries.',
};

export default function EducationWebSolutionPage() {
  return <IndustryPageLoader slug="education-elearning" strapiSlug="education-web-solution" />;
}

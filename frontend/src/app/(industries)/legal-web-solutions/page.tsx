import type { Metadata } from 'next';
import { IndustryPageLoader } from '@/components/industries/IndustryPageLoader';

export const metadata: Metadata = {
  title: 'Walstar Technologies | Legal Services & Law Firm Web Development',
  description:
    'Professional websites for law firms and attorneys featuring practice area pages, attorney profiles, and confidential consultations.',
};

export default function LegalWebSolutionsPage() {
  return <IndustryPageLoader slug="legal-services" strapiSlug="legal-web-solutions" />;
}

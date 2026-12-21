import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { IndustryPageLoader } from '@/components/industries/IndustryPageLoader';
import { INDUSTRY_SCREENS } from '@/data/industry-screens';

const SLUG_MAP: Record<string, string> = {
  'shopify-websites-for-fashion-and-clothing-brands': 'fashion-ecommerce',
  'logistic-and-transportation': 'logistics-transportation',
  'education-web-solution': 'education-elearning',
  'real-estate': 'real-estate',
  'saas-technology': 'saas-technology',
  'manufacturing-industry': 'manufacturing-industry',
  'finance-business-services': 'finance-business-services',
  'legal-web-solutions': 'legal-services',
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const key = SLUG_MAP[slug];
  const content = key ? INDUSTRY_SCREENS[key] : undefined;
  if (!content) {
    return { title: 'Industry Not Found | Walstar Technologies' };
  }
  return {
    title: `Walstar Technologies | ${content.hero.chip}`,
    description: content.hero.description,
  };
}

export default async function IndustryDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const key = SLUG_MAP[slug];
  if (!key || !INDUSTRY_SCREENS[key]) {
    notFound();
  }
  return <IndustryPageLoader slug={key} />;
}

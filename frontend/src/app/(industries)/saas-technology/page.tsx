import type { Metadata } from 'next';
import { IndustryPageLoader } from '@/components/industries/IndustryPageLoader';

export const metadata: Metadata = {
  title: 'Walstar Technologies | SaaS & Technology Website Development',
  description:
    'Clean, modern marketing websites for SaaS, AI, and tech companies built to explain complex products and drive demos.',
};

export default function SaasTechnologyPage() {
  return <IndustryPageLoader slug="saas-technology" />;
}

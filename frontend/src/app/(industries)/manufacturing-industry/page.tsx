import type { Metadata } from 'next';
import { IndustryPageLoader } from '@/components/industries/IndustryPageLoader';

export const metadata: Metadata = {
  title: 'Walstar Technologies | Manufacturing & Industrial Web Solutions',
  description:
    'Structured B2B manufacturing websites featuring product specification catalogs, ISO credentials, and RFQ workflows.',
};

export default function ManufacturingIndustryPage() {
  return <IndustryPageLoader slug="manufacturing-industry" />;
}

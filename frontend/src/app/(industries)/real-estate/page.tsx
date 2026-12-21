import type { Metadata } from 'next';
import { IndustryPageLoader } from '@/components/industries/IndustryPageLoader';

export const metadata: Metadata = {
  title: 'Walstar Technologies | Real Estate Website Development',
  description:
    'High-converting websites for real estate developers, brokers, and agencies featuring property showcases and site-visit booking.',
};

export default function RealEstatePage() {
  return <IndustryPageLoader slug="real-estate" />;
}

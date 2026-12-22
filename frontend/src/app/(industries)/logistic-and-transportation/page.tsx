import type { Metadata } from 'next';
import { IndustryPageLoader } from '@/components/industries/IndustryPageLoader';

export const metadata: Metadata = {
  title: 'Walstar Technologies | Logistics & Transportation Web Solutions',
  description:
    'Modern B2B logistics and freight websites featuring shipment quote workflows, service coverage maps, and fleet credibility.',
};

export default function LogisticAndTransportationPage() {
  return <IndustryPageLoader slug="logistics-transportation" strapiSlug="logistic-and-transportation" />;
}

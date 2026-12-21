import type { Metadata } from 'next';
import { IndustryPageLoader } from '@/components/industries/IndustryPageLoader';

export const metadata: Metadata = {
  title: 'Walstar Technologies | Finance & Business Services Web Solutions',
  description:
    'Authoritative websites for financial advisors, accounting firms, and business consultants designed for trust and client intake.',
};

export default function FinanceBusinessServicesPage() {
  return <IndustryPageLoader slug="finance-business-services" />;
}

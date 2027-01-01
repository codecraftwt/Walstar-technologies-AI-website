import type { Metadata } from 'next';
import { ThankYouGlassCard } from './ThankYouGlassCard';

export const metadata: Metadata = {
  title: 'Thank You for Reaching Out | Walstar Technologies',
  description:
    'Your request has been received. Our team is excited to connect with you.',
  robots: { index: false, follow: false },
};

export default function ShopifyPartnerThankYouPage() {
  return <ThankYouGlassCard />;
}

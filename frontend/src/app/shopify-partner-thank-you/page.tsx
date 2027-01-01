import type { Metadata } from 'next';
import Script from 'next/script';
import { ThankYouGlassCard } from './ThankYouGlassCard';

export const metadata: Metadata = {
  title: 'Thank You for Reaching Out | Walstar Technologies',
  description:
    'Your request has been received. Our team is excited to connect with you.',
  robots: { index: false, follow: false },
};

export default function ShopifyPartnerThankYouPage() {
  return (
    <>
      <Script
        src="https://www.googletagmanager.com/gtm.js?id=GTM-P39JPDXM"
        strategy="afterInteractive"
      />
      <Script id="gtm-p39jpdxm-init" strategy="afterInteractive">
        {`window.dataLayer = window.dataLayer || []; function gtag(){dataLayer.push(arguments);} gtag('js', new Date());`}
      </Script>
      <ThankYouGlassCard />
    </>
  );
}

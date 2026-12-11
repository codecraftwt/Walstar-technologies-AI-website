import type { Metadata } from 'next';
import { Suspense } from 'react';
import { PageLoadingSkeleton } from '@/components/common/PageLoadingSkeleton';
import { EcommerceRetailScreen } from '@/screens/industries/EcommerceRetailScreen';
import { getSiteSetting } from '@/lib/strapi';

export const metadata: Metadata = {
  title: 'Walstar Technologies | eCommerce & Retail Website Development',
  description:
    'Custom-built eCommerce solutions for retail brands and online stores focused on delivering seamless shopping experiences and increasing conversions.',
};

async function getCachedSiteSetting() {
  'use cache';
  const { data } = await getSiteSetting();
  return data;
}

async function EcommerceRetailContent() {
  const siteSetting = await getCachedSiteSetting();
  return <EcommerceRetailScreen siteSetting={siteSetting} />;
}

export default function EcommerceRetailPage() {
  return (
    <Suspense fallback={<PageLoadingSkeleton />}>
      <EcommerceRetailContent />
    </Suspense>
  );
}

import type { Metadata } from 'next';
import { connection } from 'next/server';
import { Suspense } from 'react';
import { PageLoadingSkeleton } from '@/components/common/PageLoadingSkeleton';
import { HospitalityTravelScreen } from '@/screens/industries/HospitalityTravelScreen';
import { getLandingData } from '@/lib/strapi';

export const metadata: Metadata = {
  title: 'Walstar Technologies | Hospitality & Travel Web Solutions',
  description:
    'Attract more travelers, showcase your destinations, and grow your travel business with modern, fast, and conversion-focused travel websites.',
};

async function HospitalityTravelContent() {
  await connection();
  const { data } = await getLandingData();
  return (
    <HospitalityTravelScreen
      siteSetting={data.siteSetting}
      navbar={data.navbar}
      services={data.services}
      products={data.products}
      footer={data.footer}
    />
  );
}

export default function HospitalityTravelPage() {
  return (
    <Suspense fallback={<PageLoadingSkeleton />}>
      <HospitalityTravelContent />
    </Suspense>
  );
}

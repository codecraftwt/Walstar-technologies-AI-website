import type { Metadata } from 'next';
import { Suspense } from 'react';
import { PageLoadingSkeleton } from '@/components/common/PageLoadingSkeleton';
import { HospitalityTravelScreen } from '@/screens/industries/HospitalityTravelScreen';
import { getSiteSetting } from '@/lib/strapi';

export const metadata: Metadata = {
  title: 'Walstar Technologies | Hospitality & Travel Web Solutions',
  description:
    'Attract more travelers, showcase your destinations, and grow your travel business with modern, fast, and conversion-focused travel websites.',
};

async function getCachedSiteSetting() {
  'use cache';
  const { data } = await getSiteSetting();
  return data;
}

async function HospitalityTravelContent() {
  const siteSetting = await getCachedSiteSetting();
  return <HospitalityTravelScreen siteSetting={siteSetting} />;
}

export default function HospitalityTravelPage() {
  return (
    <Suspense fallback={<PageLoadingSkeleton />}>
      <HospitalityTravelContent />
    </Suspense>
  );
}

import type { Metadata } from 'next';
import { Suspense } from 'react';
import { PageLoadingSkeleton } from '@/components/common/PageLoadingSkeleton';
import { DoctorsAndHospitalsScreen } from '@/screens/industries/DoctorsAndHospitalsScreen';
import { getSiteSetting } from '@/lib/strapi';

export const metadata: Metadata = {
  title: 'Walstar Technologies | Healthcare Websites for Doctors & Hospitals',
  description:
    'We design and build secure, fast websites for doctors, clinics and hospitals, with online booking, SEO and WhatsApp built in.',
};

async function getCachedSiteSetting() {
  'use cache';
  const { data } = await getSiteSetting();
  return data;
}

async function DoctorsAndHospitalsContent() {
  const siteSetting = await getCachedSiteSetting();
  return <DoctorsAndHospitalsScreen siteSetting={siteSetting} />;
}

export default function DoctorsAndHospitalsWebsitesPage() {
  return (
    <Suspense fallback={<PageLoadingSkeleton />}>
      <DoctorsAndHospitalsContent />
    </Suspense>
  );
}

import type { Metadata } from 'next';
import { connection } from 'next/server';
import { Suspense } from 'react';
import { PageLoadingSkeleton } from '@/components/common/PageLoadingSkeleton';
import { DoctorsAndHospitalsScreen } from '@/screens/industries/DoctorsAndHospitalsScreen';
import { getLandingData } from '@/lib/strapi';

export const metadata: Metadata = {
  title: 'Walstar Technologies | Healthcare Websites for Doctors & Hospitals',
  description:
    'We design and build secure, fast websites for doctors, clinics and hospitals, with online booking, SEO and WhatsApp built in.',
};

async function DoctorsAndHospitalsContent() {
  await connection();
  const { data } = await getLandingData();
  return (
    <DoctorsAndHospitalsScreen
      siteSetting={data.siteSetting}
      navbar={data.navbar}
      services={data.services}
      products={data.products}
      footer={data.footer}
    />
  );
}

export default function DoctorsAndHospitalsWebsitesPage() {
  return (
    <Suspense fallback={<PageLoadingSkeleton />}>
      <DoctorsAndHospitalsContent />
    </Suspense>
  );
}

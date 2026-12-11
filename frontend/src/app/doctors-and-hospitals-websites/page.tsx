import type { Metadata } from 'next';
import { DoctorsAndHospitalsScreen } from '@/screens/industries/DoctorsAndHospitalsScreen';
import { getSiteSetting } from '@/lib/strapi';

export const metadata: Metadata = {
  title: 'Walstar Technologies | Healthcare Websites for Doctors & Hospitals',
  description:
    'We design and build secure, fast websites for doctors, clinics and hospitals, with online booking, SEO and WhatsApp built in.',
};

export default async function DoctorsAndHospitalsWebsitesPage() {
  const { data: siteSetting } = await getSiteSetting();
  return <DoctorsAndHospitalsScreen siteSetting={siteSetting} />;
}

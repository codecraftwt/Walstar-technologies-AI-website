import type { Metadata } from 'next';
import { connection } from 'next/server';
import { Suspense } from 'react';
import { PageLoadingSkeleton } from '@/components/common/PageLoadingSkeleton';
import { getLandingData, getPageBySlug } from '@/lib/strapi';
import { AgencyPartnersScreen } from '@/screens/agency-partners/AgencyPartnersScreen';
import type { AgencyPartnersSection } from '@/types/strapi';

export const metadata: Metadata = {
  title: 'Agency Partners | Walstar Technologies',
  description:
    'Walstar Technologies becomes your AI-powered white-label execution layer helping you deliver faster, smarter, and at scale without hiring.',
};

async function AgencyPartnersContent() {
  await connection();
  const [{ data }, page] = await Promise.all([
    getLandingData(),
    getPageBySlug('agency-partners'),
  ]);

  const section = page.data?.sections?.find(
    (s): s is AgencyPartnersSection =>
      s.__component === 'sections.agency-partners'
  );

  return (
    <AgencyPartnersScreen
      section={section}
      navbar={data.navbar}
      footer={data.footer}
      siteSetting={data.siteSetting}
      services={data.services}
      products={data.products}
    />
  );
}

export default function AgencyPartnersPage() {
  return (
    <Suspense fallback={<PageLoadingSkeleton />}>
      <AgencyPartnersContent />
    </Suspense>
  );
}

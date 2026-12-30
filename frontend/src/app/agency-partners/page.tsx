import { buildStrapiMetadata } from '@/lib/seo';
import type { Metadata } from 'next';
import { connection } from 'next/server';
import { Suspense } from 'react';
import { PageLoadingSkeleton } from '@/components/common/PageLoadingSkeleton';
import { getLandingData, getResolvedPageBySlug } from '@/lib/strapi';
import { AgencyPartnersScreen } from '@/screens/agency-partners/AgencyPartnersScreen';
import type { AgencyPartnersSection } from '@/types/strapi';

export async function generateMetadata(): Promise<Metadata> {
  const pageRes = await getResolvedPageBySlug('agency-partners');
  return buildStrapiMetadata(pageRes.data?.page?.seo, {
  title: 'Agency Partners | Walstar Technologies',
  description:
    'Walstar Technologies becomes your AI-powered white-label execution layer helping you deliver faster, smarter, and at scale without hiring.',
});
}

async function AgencyPartnersContent() {
  await connection();
  const [{ data }, pageRes] = await Promise.all([
    getLandingData(),
    getResolvedPageBySlug('agency-partners'),
  ]);

  const sections = pageRes.data?.page?.sections ?? [];
  const legacySection = sections.find(
    (s): s is AgencyPartnersSection =>
      s.__component === 'sections.agency-partners'
  );
  const splitSections = sections.filter(
    (s) =>
      s.__component?.startsWith('sections.agency-') &&
      s.__component !== 'sections.agency-partners'
  );
  const section =
    splitSections.length > 0
      ? (Object.assign({}, legacySection ?? {}, ...splitSections) as AgencyPartnersSection)
      : legacySection;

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

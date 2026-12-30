import Image from 'next/image';
import { notFound } from 'next/navigation';
import { connection } from 'next/server';
import type { Metadata } from 'next';
import { Suspense } from 'react';
import { buildStrapiMetadata } from '@/lib/seo';
import { getResolvedPageBySlug } from '@/lib/strapi';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const pageRes = await getResolvedPageBySlug(slug);
  const page = pageRes.data?.page;
  return buildStrapiMetadata(page?.seo, {
    title: page?.title
      ? `${page.title} | Walstar Technologies`
      : 'Case Studies | Walstar Technologies',
    description:
      'Explore real projects and measurable business results delivered by Walstar Technologies.',
  });
}
import { DetailShell } from '@/components/common/DetailShell';
import { WalstarButton } from '@/components/common/WalstarButton';
import { getCaseStudyBySlug, getLandingData, getResolvedPageBySlug, getStrapiMediaUrl } from '@/lib/strapi';
import { RapidRecoveryClinicScreen } from '@/screens/case-studies/RapidRecoveryClinicScreen';
import { SteadfastGolfScreen } from '@/screens/case-studies/SteadfastGolfScreen';
import { TerraBellaFlowersScreen } from '@/screens/case-studies/TerraBellaFlowersScreen';
import { MiraiClinicalScreen } from '@/screens/case-studies/MiraiClinicalScreen';
import { JockeyAustraliaScreen } from '@/screens/case-studies/JockeyAustraliaScreen';
import { PatientCapitalScreen } from '@/screens/case-studies/PatientCapitalScreen';
import { FredAiScreen } from '@/screens/case-studies/FredAiScreen';
import { AlcoEazeScreen } from '@/screens/case-studies/AlcoEazeScreen';
import { NamaScreen } from '@/screens/case-studies/NamaScreen';
import { EverByXScreen } from '@/screens/case-studies/EverByXScreen';
import { AgeDefyScreen } from '@/screens/case-studies/AgeDefyScreen';
import { MacwellScreen } from '@/screens/case-studies/MacwellScreen';
import { ItineraryInsidersScreen } from '@/screens/case-studies/ItineraryInsidersScreen';
import { OnhandSolutionScreen } from '@/screens/case-studies/OnhandSolutionScreen';
import { EzyrackScreen } from '@/screens/case-studies/EzyrackScreen';
import { SiroScreen } from '@/screens/case-studies/SiroScreen';
import { AiFitnessCoachingScreen } from '@/screens/case-studies/AiFitnessCoachingScreen';
import { KonduskarKiaScreen } from '@/screens/case-studies/KonduskarKiaScreen';
import { TopTutorsConnectScreen } from '@/screens/case-studies/TopTutorsConnectScreen';
import { EcosTravelScreen } from '@/screens/case-studies/EcosTravelScreen';
import { RoverDentScreen } from '@/screens/case-studies/RoverDentScreen';
import type { LandingPayload, PageItem } from '@/types/strapi';

const CASE_STUDY_SCREENS: Record<
  string,
  React.ComponentType<{ data: LandingPayload; page?: PageItem | null }>
> = {
  'rapid-recovery-clinic': RapidRecoveryClinicScreen,
  'steadfast-golf': SteadfastGolfScreen,
  'terra-bella-flowers': TerraBellaFlowersScreen,
  'mirai-clinical-organic-growth': MiraiClinicalScreen,
  'jockey-australia-e-commerce-website-revamp-mothers-day-campaign': JockeyAustraliaScreen,
  'building-a-high-conversion-patient-financing-website-for-ophthalmology': PatientCapitalScreen,
  'fred-ai-ai-strategy-automation-website': FredAiScreen,
  'building-a-high-converting-shopify-store-for-a-fast-growing-wellness-brand': AlcoEazeScreen,
  'elevating-a-premium-activewear-brand-through-modern-e-commerce-experiences': NamaScreen,
  'building-a-luxury-shopify-experience-for-a-global-fashion-brand': EverByXScreen,
  'building-a-premium-e-commerce-experience-for-a-modern-wellness-brand': AgeDefyScreen,
  'building-a-premium-brand-presence-for-a-global-creative-agency': MacwellScreen,
  'itinerary-insiders-travel-planning-itinerary-website': ItineraryInsidersScreen,
  'onhand-solution-business-digitalization-website': OnhandSolutionScreen,
  'building-a-modern-e-commerce-experience-for-modular-storage-solutions': EzyrackScreen,
  'siro-strategic-growth-advisory-website': SiroScreen,
  'ai-fitness-coaching-platform-transforming-personal-training-with-smart-technology':
    AiFitnessCoachingScreen,
  'fast-website-delivery-building-online-presence-for-family-business': KonduskarKiaScreen,
  'top-tutors-connect': TopTutorsConnectScreen,
  'ecostravel-blog-website': EcosTravelScreen,
  roverdent: RoverDentScreen,
};

async function CaseStudyContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const caseStudy = await getCaseStudyBySlug(decodeURIComponent(slug));

  if (!caseStudy) {
    notFound();
  }

  const fallbackCover = '/images/placeholder.png';
  const coverUrl = getStrapiMediaUrl(caseStudy.coverImage?.url) || fallbackCover;

  return (
    <article className="overflow-hidden rounded-2xl border border-[#e3e8f2] bg-white shadow-sm">
      <div
        className="relative flex h-60 items-end p-8 text-white"
        style={{
          background:
            caseStudy.themeVariant === 'b'
              ? 'linear-gradient(180deg,transparent 30%,rgba(10,10,30,.85)),linear-gradient(120deg,#324a8f,#9fb6e8 55%,#e0cfc4)'
              : 'linear-gradient(180deg,transparent 30%,rgba(10,10,30,.85)),linear-gradient(120deg,#c98a5a,#e9c7a4 50%,#7a5a45)',
        }}
      >
        {coverUrl ? (
          <Image
            src={coverUrl}
            alt={caseStudy.coverImage?.alternativeText || caseStudy.title}
            fill
            sizes="100vw"
            className="-z-10 object-cover brightness-75"
          />
        ) : null}
        <div>
          <span className="inline-block rounded-full bg-white/20 px-3 py-1 text-xs">
            {caseStudy.category}
          </span>
          <h1 className="mt-2 text-3xl font-semibold">{caseStudy.title}</h1>
        </div>
      </div>
      <div className="space-y-6 p-8">
        <div className="grid gap-4 rounded-xl bg-[#f3f5f9] p-4 sm:grid-cols-2">
          <div>
            <p className="text-[11px] uppercase tracking-wider text-[#5d6280]">
              {caseStudy.metaOneLabel}
            </p>
            <p className="font-semibold text-[#12123a]">{caseStudy.metaOneValue}</p>
          </div>
          <div>
            <p className="text-[11px] uppercase tracking-wider text-[#5d6280]">
              {caseStudy.metaTwoLabel}
            </p>
            <p className="font-semibold text-[#12123a]">{caseStudy.metaTwoValue}</p>
          </div>
        </div>
        {caseStudy.summary ? (
          <p className="text-base font-medium text-[#12123a]">{caseStudy.summary}</p>
        ) : null}
        {caseStudy.content ? (
          <div className="whitespace-pre-wrap leading-relaxed text-[#5d6280]">
            {caseStudy.content}
          </div>
        ) : null}
        <WalstarButton variant="blue" href="/#footer-consultation">
          Discuss a Similar Project
        </WalstarButton>
      </div>
    </article>
  );
}

async function CaseStudyRouteContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  await connection();
  const { slug } = await params;
  const decodedSlug = decodeURIComponent(slug);
  const ScreenComponent = CASE_STUDY_SCREENS[decodedSlug];
  if (ScreenComponent) {
    const [landingRes, pageRes] = await Promise.all([
      getLandingData(),
      getResolvedPageBySlug(decodedSlug),
    ]);
    return <ScreenComponent data={landingRes.data} page={pageRes.data?.page} />;
  }

  return (
    <DetailShell backHref="/#case" backLabel="← Back to Case Studies">
      <CaseStudyContent params={params} />
    </DetailShell>
  );
}

export default function CaseStudyDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense fallback={<div className="min-h-screen animate-pulse bg-[#F3F4F6]" />}>
      <CaseStudyRouteContent params={params} />
    </Suspense>
  );
}

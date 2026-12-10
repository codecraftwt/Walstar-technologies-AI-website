import { CaseStudyChallengesMatrix } from '@/components/case-studies/CaseStudyChallengesMatrix';
import { CaseStudyClientOverview } from '@/components/case-studies/CaseStudyClientOverview';
import { CaseStudyDeliverablesBento } from '@/components/case-studies/CaseStudyDeliverablesBento';
import { CaseStudyEditorialLayout } from '@/components/case-studies/CaseStudyEditorialLayout';
import { CaseStudyExecutionTimeline } from '@/components/case-studies/CaseStudyExecutionTimeline';
import { CaseStudyMetaBar } from '@/components/case-studies/CaseStudyMetaBar';
import { CaseStudyOverviewSplit } from '@/components/case-studies/CaseStudyOverviewSplit';
import {
  CaseStudyResultsGrid,
  type CaseStudyResultItem,
} from '@/components/case-studies/CaseStudyResultsGrid';
import { HeroBlock } from '@/components/common/HeroBlock';
import { LetsTalkSection } from '@/components/common/LetsTalkSection';
import { WalstarTopbar } from '@/components/common/WalstarBranding';
import { WalstarFooter } from '@/components/layout/WalstarFooter';
import type {
  HeroSection,
  LandingPayload,
  PageItem,
  SvcApproachGridSection,
  SvcCapabilitiesSection,
  SvcCtaSection,
  SvcIntroSection,
  SvcProcessSection,
} from '@/types/strapi';

export interface CaseStudyDefaults {
  hero: HeroSection;
  intro: SvcIntroSection;
  meta: { title: string; description: string }[];
  capabilities: SvcCapabilitiesSection;
  process: SvcProcessSection;
  approach: SvcApproachGridSection;
  results?: CaseStudyResultItem[];
  cta: SvcCtaSection;
}

function parseBulletLines(raw?: string | null): string[] {
  if (!raw) return [];
  return raw
    .split('\n')
    .map((line) => line.replace(/^[•\-✓]\s*/, '').trim())
    .filter(Boolean);
}

export function CaseStudyRenderer({
  data,
  page,
  defaultLayout = 'layout_1',
  defaults,
}: {
  data: LandingPayload;
  page?: PageItem | null;
  defaultLayout?: 'layout_1' | 'layout_2';
  defaults: CaseStudyDefaults;
}) {
  const activeLayout = page?.caseStudyLayout ?? defaultLayout;
  const sections = page?.sections ?? [];

  const heroSection =
    (sections.find((s) => s.__component === 'sections.hero') as HeroSection | undefined) ??
    defaults.hero;
  const introSection =
    (sections.find((s) => s.__component === 'sections.svc-intro') as SvcIntroSection | undefined) ??
    defaults.intro;
  const capabilitiesSection =
    (sections.find(
      (s) => s.__component === 'sections.svc-capabilities'
    ) as SvcCapabilitiesSection | undefined) ?? defaults.capabilities;
  const processSection =
    (sections.find(
      (s) => s.__component === 'sections.svc-process'
    ) as SvcProcessSection | undefined) ?? defaults.process;
  const approachSection =
    (sections.find(
      (s) => s.__component === 'sections.svc-approach-grid'
    ) as SvcApproachGridSection | undefined) ?? defaults.approach;
  const ctaSection =
    (sections.find((s) => s.__component === 'sections.svc-cta') as SvcCtaSection | undefined) ??
    defaults.cta;

  const validMeta = (introSection.metaItems ?? []).filter(
    (m) => m.title?.trim() || m.description?.trim()
  );
  const metaItems = validMeta.length > 0 ? validMeta : defaults.meta;

  const overviewCards =
    introSection.clientOverviewCards && introSection.clientOverviewCards.length > 0
      ? introSection.clientOverviewCards.map((c, idx) => ({
          tag: idx === 0 ? 'CLIENT' : 'OBJECTIVE',
          title: c.title || '',
          description: c.description || '',
        }))
      : [
          {
            tag: 'CLIENT',
            title: heroSection.headlinePrefix?.trim() || 'Client Overview',
            description: introSection.description || '',
          },
          {
            tag: 'OBJECTIVE',
            title: metaItems[2]?.description || 'Digital Solution',
            description:
              'Delivered a tailored digital solution focused on performance, usability, and measurable business growth.',
          },
        ];

  const capItems = capabilitiesSection.capabilityItems ?? [];
  const businessPoints = parseBulletLines(capItems[0]?.description);
  const technicalPoints = parseBulletLines(capItems[1]?.description);

  const steps = (processSection.steps ?? []).map((s, idx) => ({
    number: s.number || `0${idx + 1}`,
    title: s.title || '',
    description: s.description || '',
  }));

  const deliverableItems = (approachSection.cards ?? []).map((c) => c.title || '').filter(Boolean);

  if (activeLayout === 'layout_2') {
    return (
      <CaseStudyEditorialLayout
        data={data}
        heroSection={heroSection}
        meta={metaItems.map((m) => ({
          label: m.title || '',
          value: m.description || '',
        }))}
        sidebarTitle="KEY DELIVERABLES"
        sidebarItems={deliverableItems.slice(0, 4)}
        overviewHeading={`${introSection.headingPrefix || ''}${introSection.headingSerif || ''}${introSection.headingSuffix || ''}`.replace(
          /\n/g,
          ' '
        )}
        overviewParagraphs={[introSection.description || '']}
        overviewCallout={overviewCards[0]?.description || introSection.description || ''}
        challengesHeading={`${capabilitiesSection.headingPrefix || ''}${capabilitiesSection.headingSerif || ''}`.replace(
          /\n/g,
          ' '
        )}
        businessChallenges={businessPoints}
        technicalChallenges={technicalPoints}
        solutionHeading={`${processSection.headingPrefix || ''}${processSection.headingSerif || ''}`.replace(
          /\n/g,
          ' '
        )}
        solutionSteps={steps.map((s) => ({
          number: s.number,
          title: s.title.replace(/\n/g, ' '),
          description: s.description,
        }))}
        results={defaults.results}
        capabilitiesHeading={`${approachSection.headingPrefix || ''}${approachSection.headingSerif || ''}`.replace(
          /\n/g,
          ' '
        )}
        capabilitiesSummary={approachSection.description || ''}
        capabilitiesList={deliverableItems}
        ctaSection={ctaSection}
      />
    );
  }

  return (
    <div className="min-h-screen bg-[#f5f6f8] text-[#11142d]">
      <WalstarTopbar siteSetting={data.siteSetting} />

      <HeroBlock
        section={heroSection}
        navbar={data.navbar}
        siteSetting={data.siteSetting}
        services={data.services}
        products={data.products}
        includeNavbar={true}
        pageType="case-studies"
      />

      <CaseStudyOverviewSplit
        pill={introSection.pill || 'OVERVIEW'}
        headingPrefix={introSection.headingPrefix || ''}
        headingSerif={introSection.headingSerif || ''}
        headingSuffix={introSection.headingSuffix || ''}
        description={introSection.description || ''}
        ctaLabel={introSection.ctaLabel || 'Discuss a Similar Project ↗'}
        ctaHref={introSection.ctaHref || '#footer-consultation'}
      />

      <CaseStudyMetaBar
        items={metaItems.map((m) => ({
          title: m.title || '',
          description: m.description || '',
        }))}
      />

      <CaseStudyClientOverview
        pill={introSection.clientOverviewPill || 'OVERVIEW'}
        headingPrefix={introSection.clientOverviewHeadingPrefix || 'Client '}
        headingSerif={introSection.clientOverviewHeadingSerif || 'Overview'}
        cards={overviewCards}
      />

      <CaseStudyChallengesMatrix
        pill={capabilitiesSection.pill || 'CHALLENGES'}
        headingPrefix={capabilitiesSection.headingPrefix || 'The Problems Holding\nBack '}
        headingSerif={capabilitiesSection.headingSerif || 'Growth'}
        columns={[
          {
            badge: '01 • BUSINESS',
            title: capItems[0]?.title || 'Business Challenges',
            points: businessPoints,
          },
          {
            badge: '02 • TECHNICAL',
            title: capItems[1]?.title || 'Technical Challenges',
            points: technicalPoints,
          },
        ]}
      />

      <CaseStudyExecutionTimeline
        pill={processSection.pill || 'STRATEGY'}
        headingPrefix={processSection.headingPrefix || 'Built Around '}
        headingSerif={processSection.headingSerif || 'Measurable Results'}
        steps={steps}
      />

      {deliverableItems.length > 0 ? (
        <CaseStudyDeliverablesBento
          pill={approachSection.pill || 'KEY CAPABILITIES'}
          headingPrefix={approachSection.headingPrefix || 'What the Project '}
          headingSerif={approachSection.headingSerif || 'Delivers'}
          description={approachSection.description || ''}
          items={deliverableItems}
        />
      ) : defaults.results && defaults.results.length > 0 ? (
        <CaseStudyResultsGrid results={defaults.results} />
      ) : null}

      <LetsTalkSection section={ctaSection} />

      <WalstarFooter footer={data.footer} siteSetting={data.siteSetting} />
    </div>
  );
}

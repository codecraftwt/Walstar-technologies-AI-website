import {
  BenefitGridSection,
  FlexibilitySection,
  LetsTalkSection,
  ProcessGridSection,
  ServiceChallengesSection,
  ServiceIntroSection,
  WalstarCompactHeader,
  WalstarTopbar,
} from '@/components/common';
import { HeroBlock } from '@/components/common/HeroBlock';
import { CapabilitiesBlock } from '@/components/home/CapabilitiesSection';
import { FaqSection } from '@/components/home/FaqSection';
import { WalstarFooter } from '@/components/layout/WalstarFooter';
import type { LandingPayload, PageSection } from '@/types/strapi';

function renderWhiteLabelSection(
  section: PageSection,
  idx: number,
  isFirstHero: boolean,
  data: LandingPayload,
  currentPath: string
) {
  switch (section.__component) {
    case 'sections.hero':
      return (
        <HeroBlock
          key={`hero-${idx}`}
          section={section}
          navbar={data.navbar ?? data.page.navbar}
          services={data.services}
          products={data.products}
          siteSetting={data.siteSetting}
          currentPath={currentPath}
          includeNavbar={isFirstHero}
          pageType={data.page.pageType}
        />
      );
    case 'sections.svc-intro':
      return (
        <ServiceIntroSection
          key={`white-label-intro-${idx}`}
          section={section}
          defaults={{
            pill: 'White-Label & Dedicated Teams',
            headingPrefix: 'Your Technology Partner Behind\nEvery ',
            headingSerif: 'Successful Project',
            image: '/images/about/who-we-are.jpg',
            alt: 'Dedicated development team collaborating',
          }}
        />
      );
    case 'sections.svc-challenges':
      return (
        <ServiceChallengesSection
          key={`white-label-challenges-${idx}`}
          section={section}
          defaults={{
            pill: 'White-Label & Dedicated Teams',
            headingPrefix: 'Scale Engineering Capacity Without',
            headingSerif: 'Hiring Overhead',
          }}
        />
      );
    case 'sections.svc-capabilities':
    case 'sections.capabilities':
      return (
        <CapabilitiesBlock
          key={`white-label-capabilities-${idx}`}
          section={section}
          fallbackServices={data.services}
          forceSection80Width
        />
      );
    case 'sections.svc-flexibility':
      return (
        <FlexibilitySection
          key={`white-label-flexibility-${idx}`}
          section={section}
        />
      );
    case 'sections.svc-benefits':
      return (
        <BenefitGridSection
          key={`white-label-benefits-${idx}`}
          section={section}
        />
      );
    case 'sections.svc-process':
      return (
        <ProcessGridSection
          key={`white-label-process-${idx}`}
          section={section}
          columns={3}
          defaults={{
            pill: 'Process',
            headingPrefix: 'Our Partnership &\n',
            headingSerif: 'Development Process',
          }}
        />
      );
    case 'sections.svc-cta':
      return (
        <LetsTalkSection
          key={`white-label-cta-${idx}`}
          section={section}
        />
      );
    case 'sections.faq-section':
      return (
        <FaqSection key={`white-label-faq-${idx}`} section={section} />
      );
    default:
      return null;
  }
}

export function WhiteLabelScreen({
  data,
  source,
  currentPath = '/services/white-label-development-dedicated-teams',
}: {
  data: LandingPayload;
  source: 'strapi' | 'fallback';
  currentPath?: string;
}) {
  const sections = data.page.sections ?? [];
  const hasHeroFirst = sections[0]?.__component === 'sections.hero';
  const lastSection = sections[sections.length - 1];
  const trailingCta =
    lastSection?.__component === 'sections.cta-band' ? lastSection : null;
  const middleSections = trailingCta ? sections.slice(0, -1) : sections;

  return (
    <div className="min-h-screen bg-[#f5f6f8] text-[#001930]">
      <WalstarTopbar siteSetting={data.siteSetting} />

      {!hasHeroFirst ? (
        <WalstarCompactHeader
          navbar={data.navbar ?? data.page.navbar}
          services={data.services}
          products={data.products}
          siteSetting={data.siteSetting}
          title={data.page.title}
          summary={data.page.summary}
          currentPath={currentPath}
        />
      ) : null}

      {middleSections.map((section, idx) =>
        renderWhiteLabelSection(
          section,
          idx,
          idx === 0 && hasHeroFirst,
          data,
          currentPath
        )
      )}

      <WalstarFooter
        footer={data.footer ?? data.page.footer}
        siteSetting={data.siteSetting}
        source={source}
        trailingCta={trailingCta}
      />
    </div>
  );
}

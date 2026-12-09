import {
  AiApproachSection,
  AiChallengesSection,
  AiIntroSection,
} from '@/components/ai';
import { BenefitsSection } from '@/components/common/BenefitsSection';
import { HeroBlock } from '@/components/common/HeroBlock';
import { LetsTalkSection } from '@/components/common/LetsTalkSection';
import { ProcessSection } from '@/components/common/ProcessSection';
import {
  WalstarCompactHeader,
  WalstarTopbar,
} from '@/components/common/WalstarBranding';
import { CapabilitiesBlock } from '@/components/home/CapabilitiesSection';
import { FaqSection } from '@/components/home/FaqSection';
import { WalstarFooter } from '@/components/layout/WalstarFooter';
import type { LandingPayload, PageSection } from '@/types/strapi';

function renderAiSection(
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
      return <AiIntroSection key={`ai-intro-${idx}`} section={section} />;
    case 'sections.svc-challenges':
      return <AiChallengesSection key={`ai-challenges-${idx}`} section={section} />;
    case 'sections.svc-capabilities':
    case 'sections.capabilities':
      return (
        <CapabilitiesBlock
          key={`ai-capabilities-${idx}`}
          section={section}
          fallbackServices={data.services}
          forceSection80Width
        />
      );
    case 'sections.svc-benefits':
      return <BenefitsSection key={`ai-benefits-${idx}`} section={section} />;
    case 'sections.svc-process':
      return <ProcessSection key={`ai-process-${idx}`} section={section} />;
    case 'sections.svc-approach':
      return <AiApproachSection key={`ai-approach-${idx}`} section={section} />;
    case 'sections.svc-cta':
      return <LetsTalkSection key={`ai-cta-${idx}`} section={section} />;
    case 'sections.faq-section':
      return <FaqSection key={`ai-faq-${idx}`} section={section} />;
    default:
      return null;
  }
}

export function AiScreen({
  data,
  source,
  currentPath = '/services/ai-solutions-business-automation',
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
        renderAiSection(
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

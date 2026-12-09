import {
  ApproachGridSection,
  BenefitGridSection,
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

function renderAmazonEbcSection(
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
          key={`amazon-ebc-intro-${idx}`}
          section={section}
          defaults={{
            pill: 'Amazon Brand & Marketplace',
            headingPrefix: 'Helping Brands Build a\n',
            headingSerif: 'Stronger Presence',
            headingSuffix: ' on Amazon',
            image: '/images/case-studies/jockey-australia.jpg',
            alt: 'Amazon EBC and Brand Store creative design',
          }}
        />
      );
    case 'sections.svc-challenges':
      return (
        <ServiceChallengesSection
          key={`amazon-ebc-challenges-${idx}`}
          section={section}
          defaults={{
            pill: 'Amazon EBC & Brand Content',
            headingPrefix: 'Stand Out on Amazon With',
            headingSerif: 'High-Converting Content',
          }}
        />
      );
    case 'sections.svc-capabilities':
    case 'sections.capabilities':
      return (
        <CapabilitiesBlock
          key={`amazon-ebc-capabilities-${idx}`}
          section={section}
          fallbackServices={data.services}
          forceSection80Width
        />
      );
    case 'sections.svc-benefits':
      return (
        <BenefitGridSection
          key={`amazon-ebc-benefits-${idx}`}
          section={section}
        />
      );
    case 'sections.svc-process':
      return (
        <ProcessGridSection
          key={`amazon-ebc-process-${idx}`}
          section={section}
          columns={3}
          defaults={{
            pill: 'Process',
            headingPrefix: 'Our Amazon Marketplace\n',
            headingSerif: 'Development Process',
          }}
        />
      );
    case 'sections.svc-approach-grid':
    case 'sections.svc-approach':
      return (
        <ApproachGridSection
          key={`amazon-ebc-approach-${idx}`}
          section={section}
          defaults={{
            pill: 'Our Approach',
            headingPrefix: 'Built for Seamless Shopping &\nReliable ',
            headingSerif: 'Store Management',
            description:
              'Every Amazon brand needs clear product storytelling, compliant A+ modules, and an intuitive Brand Store that turns marketplace traffic into loyal customers.',
            cards: [
              { icon: 'layout-grid', title: 'Catalog & listing alignment' },
              { icon: 'document-list', title: 'Conversion-focused A+ module copy' },
              { icon: 'palette', title: 'Consistent brand visual identity' },
              { icon: 'bars', title: 'Structured product comparison tables' },
              { icon: 'smartphone-tablet', title: 'Mobile-friendly module layouts' },
              { icon: 'store', title: 'Multi-page Brand Store navigation' },
              { icon: 'shield-lock', title: 'Amazon guideline compliance' },
              { icon: 'users-group', title: 'Customer-centric product storytelling' },
              { icon: 'gauge', title: 'High-resolution visual optimization' },
              { icon: 'wrench', title: 'Ongoing storefront updates & support' },
            ],
          }}
        />
      );
    case 'sections.svc-cta':
      return (
        <LetsTalkSection
          key={`amazon-ebc-cta-${idx}`}
          section={section}
        />
      );
    case 'sections.faq-section':
      return <FaqSection key={`amazon-ebc-faq-${idx}`} section={section} />;
    default:
      return null;
  }
}

export function AmazonEbcScreen({
  data,
  source,
  currentPath = '/services/amazon-ebc-brand-content',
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
        renderAmazonEbcSection(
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

import {
  ApproachGridSection,
  BenefitsSection,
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

function renderWebSaasSection(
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
          key={`web-saas-intro-${idx}`}
          section={section}
          defaults={{
            pill: 'Web & SaaS',
            headingPrefix: 'Build Powerful Web Experiences\n and ',
            headingSerif: 'Scalable SaaS Products',
            image: '/images/services/web-saas.png',
            alt: 'Team working with web application dashboards',
          }}
        />
      );
    case 'sections.svc-challenges':
      return (
        <ServiceChallengesSection
          key={`web-saas-challenges-${idx}`}
          section={section}
          defaults={{
            pill: 'Web & SaaS',
            headingPrefix: 'Build Digital Products That',
            headingSerif: 'Scale With You',
          }}
        />
      );
    case 'sections.svc-capabilities':
    case 'sections.capabilities':
      return (
        <CapabilitiesBlock
          key={`web-saas-capabilities-${idx}`}
          section={section}
          fallbackServices={data.services}
          forceSection80Width
        />
      );
    case 'sections.svc-benefits':
      return (
        <BenefitsSection
          key={`web-saas-benefits-${idx}`}
          section={section}
        />
      );
    case 'sections.svc-process':
      return (
        <ProcessGridSection
          key={`web-saas-process-${idx}`}
          section={section}
          defaults={{
            pill: 'Process',
            headingPrefix: 'Our Web & SaaS Product\n',
            headingSerif: 'Development Process',
          }}
        />
      );
    case 'sections.svc-approach-grid':
    case 'sections.svc-approach':
      return (
        <ApproachGridSection
          key={`web-saas-approach-${idx}`}
          section={section}
          defaults={{
            pill: 'Our Approach',
            headingPrefix: 'Built for Performance,\n',
            headingSerif: 'Flexibility & Growth',
            description:
              'A successful website or SaaS product needs more than attractive design. It\n requires a strong technical foundation, a smooth user experience, and the\n flexibility to adapt as business needs change.\n At Walstar Technologies, we focus on building digital products with:',
            cards: [
              { icon: 'layout-grid', title: 'Responsive and user-friendly interfaces' },
              { icon: 'network-nodes', title: 'Scalable and maintainable application architecture' },
              { icon: 'bolt', title: 'Performance-focused development' },
              { icon: 'shield-lock', title: 'Secure authentication and access management' },
              { icon: 'gear', title: 'API and third-party service integrations' },
              { icon: 'gear', title: 'Flexible product features and functionality' },
              { icon: 'wrench', title: 'Ongoing technical maintenance and improvements' },
            ],
          }}
        />
      );
    case 'sections.svc-cta':
      return (
        <LetsTalkSection
          key={`web-saas-cta-${idx}`}
          section={section}
        />
      );
    case 'sections.faq-section':
      return <FaqSection key={`web-saas-faq-${idx}`} section={section} />;
    default:
      return null;
  }
}

export function WebSaasScreen({
  data,
  source,
  currentPath = '/services/web-saas-product-development',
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
        renderWebSaasSection(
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

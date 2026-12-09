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

function renderEcommerceSection(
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
          key={`ecommerce-intro-${idx}`}
          section={section}
          defaults={{
            pill: 'ECommerce Solutions',
            headingPrefix: 'Build an Online Store\nReady for ',
            headingSerif: "What's Next",
            image: '/images/case-studies/jockey-australia.jpg',
            alt: 'Online store and eCommerce shopping experience',
          }}
        />
      );
    case 'sections.svc-challenges':
      return (
        <ServiceChallengesSection
          key={`ecommerce-challenges-${idx}`}
          section={section}
          defaults={{
            pill: 'ECommerce & Shopify Solutions',
            headingPrefix: 'Build Online Stores That',
            headingSerif: 'Convert Visitors',
          }}
        />
      );
    case 'sections.svc-capabilities':
    case 'sections.capabilities':
      return (
        <CapabilitiesBlock
          key={`ecommerce-capabilities-${idx}`}
          section={section}
          fallbackServices={data.services}
          forceSection80Width
        />
      );
    case 'sections.svc-benefits':
      return (
        <BenefitGridSection
          key={`ecommerce-benefits-${idx}`}
          section={section}
        />
      );
    case 'sections.svc-process':
      return (
        <ProcessGridSection
          key={`ecommerce-process-${idx}`}
          section={section}
          columns={3}
          defaults={{
            pill: 'Process',
            headingPrefix: 'Our eCommerce\n',
            headingSerif: 'Development Process',
          }}
        />
      );
    case 'sections.svc-approach-grid':
    case 'sections.svc-approach':
      return (
        <ApproachGridSection
          key={`ecommerce-approach-${idx}`}
          section={section}
          defaults={{
            pill: 'Our Approach',
            headingPrefix: 'Built for Seamless Shopping &\nReliable ',
            headingSerif: 'Store Management',
            description:
              'Every online store needs fast performance, intuitive navigation, and dependable backend workflows to convert visitors into repeat customers.',
            cards: [
              { icon: 'layout-grid', title: 'Responsive storefront design' },
              { icon: 'layers', title: 'Clear product and catalog management' },
              { icon: 'shield-lock', title: 'Secure payment and checkout flows' },
              { icon: 'users-group', title: 'Customer account management' },
              { icon: 'analytics-bars', title: 'SEO-friendly store architecture' },
              { icon: 'smartphone-tablet', title: 'Mobile-optimized shopping experience' },
              { icon: 'sliders', title: 'Automated order & fulfillment workflows' },
              { icon: 'api-plug', title: 'Shipping and inventory integrations' },
              { icon: 'gauge', title: 'Speed and performance optimization' },
              { icon: 'wrench', title: 'Scalable architecture for growing catalogs' },
            ],
          }}
        />
      );
    case 'sections.svc-cta':
      return (
        <LetsTalkSection
          key={`ecommerce-cta-${idx}`}
          section={section}
        />
      );
    case 'sections.faq-section':
      return <FaqSection key={`ecommerce-faq-${idx}`} section={section} />;
    default:
      return null;
  }
}

export function EcommerceScreen({
  data,
  source,
  currentPath = '/services/ecommerce-shopify-solutions',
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
        renderEcommerceSection(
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

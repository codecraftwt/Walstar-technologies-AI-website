import {
  ApproachGridSection,
  BenefitsSection,
  LetsTalkSection,
  ProcessSection,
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

function renderDigitalMarketingSection(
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
          key={`digital-marketing-intro-${idx}`}
          section={section}
          defaults={{
            pill: 'Growth & Visibility',
            headingPrefix: 'SEO, AI Search Visibility &',
            headingSerif: 'Performance Marketing',
            image: '/images/services/digital-marketing.png',
            alt: 'Marketing team reviewing performance dashboards',
          }}
        />
      );
    case 'sections.svc-challenges':
      return (
        <ServiceChallengesSection
          key={`digital-marketing-challenges-${idx}`}
          section={section}
          defaults={{
            pill: 'Digital Marketing & Performance Growth',
            headingPrefix: 'Turn Digital Presence Into',
            headingSerif: 'Measurable Growth',
          }}
        />
      );
    case 'sections.svc-capabilities':
    case 'sections.capabilities': {
      const normalizedSection =
        section.__component === 'sections.svc-capabilities'
          ? {
              ...section,
              showCardCta: section.showCardCta ?? true,
              capabilityItems: (section.capabilityItems ?? []).map((item) => {
                const isCtaCard =
                  item.ctaStyle === 'button' ||
                  item.isWide ||
                  item.title?.toLowerCase().includes('ready to accelerate');
                if (!isCtaCard) return item;
                return {
                  ...item,
                  isWide: typeof item.isWide === 'boolean' ? item.isWide : true,
                  ctaStyle: item.ctaStyle ?? ('button' as const),
                  description:
                    item.description?.trim() ||
                    "Let's strengthen your online presence with strategic digital marketing, targeted campaigns, and data-driven strategies that attract the right audience, generate qualified leads, and drive sustainable business growth.",
                  ctaLabel: item.ctaLabel?.trim() || 'Get Started ↗',
                  ctaHref: item.ctaHref?.trim() || '#footer-consultation',
                };
              }),
            }
          : { ...section, showCardCta: section.showCardCta ?? true };
      return (
        <CapabilitiesBlock
          key={`digital-marketing-capabilities-${idx}`}
          section={normalizedSection}
          fallbackServices={data.services}
          forceSection80Width
        />
      );
    }
    case 'sections.svc-benefits':
      return (
        <BenefitsSection
          key={`digital-marketing-benefits-${idx}`}
          section={section}
        />
      );
    case 'sections.svc-process':
      return (
        <ProcessSection
          key={`digital-marketing-process-${idx}`}
          section={section}
        />
      );
    case 'sections.svc-approach-grid':
    case 'sections.svc-approach':
      return (
        <ApproachGridSection
          key={`digital-marketing-approach-${idx}`}
          section={section}
          layout="split"
          defaults={{
            pill: 'Your goals first',
            headingPrefix: 'Digital Growth Strategies\nTailored to ',
            headingSerif: 'Your Business',
            description:
              'Every business has different audiences, competition, budgets, and growth\nobjectives. We develop digital marketing strategies around your specific\nneeds rather than applying the same approach to every business.',
            cards: [
              { icon: 'document-text', title: 'Useful Content' },
              { icon: 'gear', title: 'Sound Technical Foundations' },
              { icon: 'target-arrow', title: 'Relevant Audience Targeting' },
              { icon: 'growth-chart', title: 'Transparent Reporting' },
              { icon: 'trending-up', title: 'Continuous Improvement' },
            ],
          }}
        />
      );
    case 'sections.svc-cta':
      return (
        <LetsTalkSection
          key={`digital-marketing-cta-${idx}`}
          section={section}
        />
      );
    case 'sections.faq-section':
      return (
        <FaqSection key={`digital-marketing-faq-${idx}`} section={section} />
      );
    default:
      return null;
  }
}

export function DigitalMarketingScreen({
  data,
  source,
  currentPath = '/services/digital-marketing-performance-growth',
}: {
  data: LandingPayload;
  source: 'strapi' | 'fallback';
  currentPath?: string;
}) {
  const sections = data.page.sections ?? [];
  const hasHeroFirst = sections[0]?.__component === 'sections.hero';
  const lastSection = sections[sections.length - 1];
  const rawTrailingCta =
    lastSection?.__component === 'sections.cta-band' ? lastSection : null;
  const trailingCta = rawTrailingCta
    ? {
        ...rawTrailingCta,
        heading:
          rawTrailingCta.heading?.trim() || 'For Instant Support, Please Contact Us',
        subheading:
          rawTrailingCta.subheading?.trim() || 'Have a project in mind?',
      }
    : null;
  const middleSections = rawTrailingCta ? sections.slice(0, -1) : sections;

  return (
    <div className="min-h-screen bg-[#F3F4F6] text-[#001930]">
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
        renderDigitalMarketingSection(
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

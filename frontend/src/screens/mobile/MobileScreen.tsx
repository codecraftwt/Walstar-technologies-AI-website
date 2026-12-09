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

function renderMobileSection(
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
          key={`mobile-intro-${idx}`}
          section={section}
          defaults={{
            pill: 'Mobile App Development',
            headingPrefix: 'Build Powerful Mobile Apps That\n Connect ',
            headingSerif: 'Your Business With\n',
            headingSuffix: 'Customers',
            image: '/images/services/mobile-app.png',
            alt: 'Person holding a smartphone showing app analytics',
          }}
        />
      );
    case 'sections.svc-challenges':
      return (
        <ServiceChallengesSection
          key={`mobile-challenges-${idx}`}
          section={section}
          defaults={{
            pill: 'Mobile App Development',
            headingPrefix: 'Build Mobile Experiences That',
            headingSerif: 'Engage Users',
          }}
        />
      );
    case 'sections.svc-capabilities':
    case 'sections.capabilities':
      return (
        <CapabilitiesBlock
          key={`mobile-capabilities-${idx}`}
          section={section}
          fallbackServices={data.services}
          forceSection80Width
        />
      );
    case 'sections.svc-benefits':
      return (
        <BenefitsSection
          key={`mobile-benefits-${idx}`}
          section={section}
        />
      );
    case 'sections.svc-process':
      return (
        <ProcessGridSection
          key={`mobile-process-${idx}`}
          section={section}
          columns={4}
          defaults={{
            pill: 'Process',
            headingPrefix: 'Our Mobile App\n',
            headingSerif: 'Development Process',
          }}
          ctaCard={{
            title: 'Ready to Launch\nYour Mobile App?',
            description:
              "Let's discuss your requirements and plan the right build.",
            ctaLabel: 'Start Your Project ↗',
            ctaHref: '#contact',
          }}
        />
      );
    case 'sections.svc-approach-grid':
    case 'sections.svc-approach':
      return (
        <ApproachGridSection
          key={`mobile-approach-${idx}`}
          section={section}
          defaults={{
            pill: 'Our Approach',
            headingPrefix: 'Built for Performance,\n',
            headingSerif: 'Usability & Scalability',
            description:
              'A successful mobile application needs more than attractive screens. It should\n provide a reliable experience, work smoothly across supported devices, and\n adapt as your business grows.\n\nWe select the development technologies and architecture based on the\n application’s functionality, target platforms, and long-term requirements.',
            cards: [
              { icon: 'layout-grid', title: 'Intuitive and user-friendly interfaces' },
              { icon: 'responsive-devices', title: 'Responsive experiences across supported devices' },
              { icon: 'gauge', title: 'Performance-focused application development' },
              { icon: 'shield-lock', title: 'Secure authentication and data handling' },
              { icon: 'api-plug', title: 'API and third-party service integrations' },
              { icon: 'layers', title: 'Scalable application architecture' },
              { icon: 'clipboard-check', title: 'Testing and quality assurance' },
              { icon: 'wrench', title: 'Ongoing maintenance and technical support' },
            ],
          }}
        />
      );
    case 'sections.svc-cta':
      return (
        <LetsTalkSection
          key={`mobile-cta-${idx}`}
          section={section}
        />
      );
    case 'sections.faq-section':
      return <FaqSection key={`mobile-faq-${idx}`} section={section} />;
    default:
      return null;
  }
}

export function MobileScreen({
  data,
  source,
  currentPath = '/services/mobile-app-development',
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
        renderMobileSection(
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

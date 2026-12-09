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

function renderCybersecuritySection(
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
          key={`cybersecurity-intro-${idx}`}
          section={section}
          defaults={{
            pill: 'Cybersecurity & Managed IT',
            headingPrefix: 'Keep Your Business Technology\nSecure, ',
            headingSerif: 'Supported & Running',
            image: '/images/contact-hero-building.jpg',
            alt: 'Cybersecurity and managed IT operations',
          }}
        />
      );
    case 'sections.svc-challenges':
      return (
        <ServiceChallengesSection
          key={`cybersecurity-challenges-${idx}`}
          section={section}
          defaults={{
            pill: 'Cybersecurity & Managed IT',
            headingPrefix: 'Protect Your Systems With',
            headingSerif: 'Proactive IT Support',
          }}
        />
      );
    case 'sections.svc-capabilities':
    case 'sections.capabilities':
      return (
        <CapabilitiesBlock
          key={`cybersecurity-capabilities-${idx}`}
          section={section}
          fallbackServices={data.services}
          forceSection80Width
        />
      );
    case 'sections.svc-benefits':
      return (
        <BenefitGridSection
          key={`cybersecurity-benefits-${idx}`}
          section={section}
        />
      );
    case 'sections.svc-process':
      return (
        <ProcessGridSection
          key={`cybersecurity-process-${idx}`}
          section={section}
          columns={3}
          defaults={{
            pill: 'Process',
            headingPrefix: 'Our IT Security &\n',
            headingSerif: 'Support Process',
          }}
        />
      );
    case 'sections.svc-approach-grid':
    case 'sections.svc-approach':
      return (
        <ApproachGridSection
          key={`cybersecurity-approach-${idx}`}
          section={section}
          columns={2}
          defaults={{
            pill: 'Technologies',
            headingPrefix: 'Technologies &\n',
            headingSerif: 'IT Solutions',
            description:
              'We work with reliable IT management tools, backup systems, security practices, and support workflows tailored to your business environment.',
            cards: [
              {
                icon: 'shield-lock',
                title: 'Security & Backup',
                point1: 'Cloud backup solutions',
                point2: 'Firewall & network security',
                point3: 'Endpoint protection & access control',
              },
              {
                icon: 'monitor-settings',
                title: 'IT Management & Support',
                point1: 'Server & system administration',
                point2: 'Operating system updates & patching',
                point3: 'Remote support & ticket resolution',
              },
            ],
          }}
        />
      );
    case 'sections.svc-cta':
      return (
        <LetsTalkSection
          key={`cybersecurity-cta-${idx}`}
          section={section}
        />
      );
    case 'sections.faq-section':
      return (
        <FaqSection key={`cybersecurity-faq-${idx}`} section={section} />
      );
    default:
      return null;
  }
}

export function CybersecurityScreen({
  data,
  source,
  currentPath = '/services/cybersecurity-managed-it',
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
        renderCybersecuritySection(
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

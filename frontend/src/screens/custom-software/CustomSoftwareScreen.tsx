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

function renderCustomSoftwareSection(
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
          key={`custom-software-intro-${idx}`}
          section={section}
          defaults={{
            pill: 'Designed to Scale',
            headingPrefix: 'Build ',
            headingSerif: 'Custom Software',
            headingSuffix: ' That\nWorks the Way Your Business\nWorks',
            image: '/images/services/custom-software.png',
            alt: 'Custom Software Development',
          }}
        />
      );
    case 'sections.svc-challenges':
      return (
        <ServiceChallengesSection
          key={`custom-software-challenges-${idx}`}
          section={section}
          defaults={{
            pill: 'Custom Software Development',
            headingPrefix: 'Solve Operational Challenges with',
            headingSerif: 'Tailored Software',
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
                  item.title?.toLowerCase().includes('ready to build software');
                if (!isCtaCard) return item;
                return {
                  ...item,
                  ctaStyle: item.ctaStyle ?? ('button' as const),
                  description:
                    item.description?.trim() ||
                    "Let's design and build custom software tailored to your workflows, systems, and long-term business goals.",
                  ctaLabel: item.ctaLabel?.trim() || 'Discuss Your Project ↗',
                  ctaHref: item.ctaHref?.trim() || '#footer-consultation',
                };
              }),
            }
          : { ...section, showCardCta: section.showCardCta ?? true };
      return (
        <CapabilitiesBlock
          key={`custom-software-capabilities-${idx}`}
          section={normalizedSection}
          fallbackServices={data.services}
          forceSection80Width
        />
      );
    }
    case 'sections.svc-benefits':
      return (
        <BenefitGridSection
          key={`custom-software-benefits-${idx}`}
          section={section}
        />
      );
    case 'sections.svc-process':
      return (
        <ProcessGridSection
          key={`custom-software-process-${idx}`}
          section={section}
          defaults={{
            pill: 'Process',
            headingPrefix: 'Our Custom Software\n',
            headingSerif: 'Development Process',
          }}
        />
      );
    case 'sections.svc-approach-grid':
    case 'sections.svc-approach':
      return (
        <ApproachGridSection
          key={`custom-software-approach-${idx}`}
          section={section}
          defaults={{
            pill: 'Our Approach',
            headingPrefix: 'Software Designed Around\n',
            headingSerif: 'Your Business Requirements',
            description:
              'We believe business software should solve real operational challenges rather\nthan force your team to change the way everything works.\nOur approach focuses on understanding your requirements and building\nsolutions that are practical, reliable, and adaptable.',
            cards: [
              { icon: 'target', title: 'Customized features and business workflows' },
              { icon: 'monitor', title: 'User-friendly interfaces and application experiences' },
              { icon: 'net', title: 'Scalable application architecture' },
              { icon: 'plug', title: 'Integration with existing business systems' },
              { icon: 'shield', title: 'Role-based access and permission management' },
              { icon: 'bars', title: 'Data management and reporting capabilities' },
              { icon: 'head', title: 'Ongoing maintenance and technical support' },
            ],
          }}
        />
      );
    case 'sections.svc-cta':
      return (
        <LetsTalkSection
          key={`custom-software-cta-${idx}`}
          section={section}
        />
      );
    case 'sections.faq-section':
      return <FaqSection key={`custom-software-faq-${idx}`} section={section} />;
    default:
      return null;
  }
}

export function CustomSoftwareScreen({
  data,
  source,
  currentPath = '/services/custom-software-development',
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
        renderCustomSoftwareSection(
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

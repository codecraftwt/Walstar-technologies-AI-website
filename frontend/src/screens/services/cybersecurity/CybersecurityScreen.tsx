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
            pill: 'Cybersecurity & Managed IT Services',
            headingPrefix: 'Keep Your Business Technology\nSecure, ',
            headingSerif: 'Supported & Running',
            description:
              'Maintain your business systems, protect important data, and get reliable technical assistance to keep your daily operations running smoothly.',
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
          defaults={{
            pill: 'Benefits',
            headingPrefix: 'Cybersecurity & IT\nSolutions We Help\n',
            headingSerif: 'Businesses Implement',
            items: [
              {
                icon: 'shield',
                title: 'Data Protection',
                description:
                  'Backup configuration, important file and database backups, and recovery planning to help protect business information.',
                contentAlignment: 'left',
                isDark: false,
              },
              {
                icon: 'wrench',
                title: 'IT Maintenance',
                description:
                  'Routine system updates, configuration checks, troubleshooting, and maintenance of supported IT environments.',
                contentAlignment: 'left',
                isDark: false,
              },
              {
                icon: 'head',
                title: 'Technical Support',
                description:
                  'Assistance with everyday IT issues involving computers, software, email, connectivity, and business applications.',
                contentAlignment: 'left',
                isDark: false,
              },
              {
                icon: 'users',
                title: 'IT Consulting',
                description:
                  'Practical technology recommendations to help businesses improve their existing IT setup and plan future requirements.',
                contentAlignment: 'left',
                isDark: false,
              },
            ],
          }}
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
            steps: [
              {
                number: '01',
                title: 'IT Assessment & Requirement Understanding',
                description:
                  'We understand your existing IT environment, business systems, devices, infrastructure, and technical support requirements.',
                contentAlignment: 'left',
              },
              {
                number: '02',
                title: 'Review & Recommendations',
                description:
                  'We review your setup, identify technical challenges, and highlight areas for improvement.',
                contentAlignment: 'left',
              },
              {
                number: '03',
                title: 'Solution Planning & Setup',
                description:
                  'Based on the agreed requirements, we plan and configure suitable IT support, maintenance, and backup solutions.',
                contentAlignment: 'left',
              },
              {
                number: '04',
                title: 'Maintenance & Technical Support',
                description:
                  'We assist with routine system maintenance, software updates, configuration issues, and everyday technical troubleshooting.',
                contentAlignment: 'left',
              },
              {
                number: '05',
                title: 'Backup Checks & System Reviews',
                description:
                  'We perform agreed checks on backup configurations and supported systems to help identify issues that may require attention.',
                contentAlignment: 'left',
              },
              {
                number: '06',
                title: 'Ongoing Support & Improvement',
                description:
                  'We provide continued technical assistance, maintenance, and recommendations based on your business requirements.',
                contentAlignment: 'left',
              },
            ],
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
          inlinePoints
          defaults={{
            pill: 'Our Approach',
            headingPrefix: 'Technologies &\n',
            headingSerif: 'IT Solutions',
            description:
              'We select appropriate tools and solutions according to your existing IT infrastructure, business requirements, and budget. The specific tools and solutions used will depend on your business environment and the scope of the engagement.',
            cards: [
              {
                icon: 'db',
                title: 'Data Backup & Protection :',
                point1: 'Cloud backup solutions',
                point2: 'File and database backups',
                point3: 'Backup verification and recovery planning',
              },
              {
                icon: 'monitor-settings',
                title: 'IT Management & Support :',
                point1: 'Remote troubleshooting tools',
                point2: 'Operating system updates',
                point3: 'System maintenance utilities',
                point4: 'Technical support tools',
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
          defaults={{
            pill: "Let's Talk",
            headingPrefix: 'Give Your Business a More\n',
            headingSerif: 'Secure IT Foundation',
            description1:
              "Let's Make Your Technology Easier to Manage and Better Protected.\nWhether you need assistance with everyday IT issues, regular system maintenance, data backups, or technology planning, Walstar Technologies can help you identify practical solutions for your business.",
            btn1Label: 'Contact Us Today',
            btn1Href: '#footer-consultation',
            btn2Label: 'Get a Free Consultation',
            btn2Href: '/contact',
          }}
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

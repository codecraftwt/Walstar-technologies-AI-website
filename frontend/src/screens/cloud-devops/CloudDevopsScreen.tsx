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

function renderCloudDevopsSection(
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
          key={`cloud-devops-intro-${idx}`}
          section={section}
          defaults={{
            pill: 'Cloud, DevOps & Platform Engineering',
            headingPrefix: 'Powering Your Applications with\nReliable ',
            headingSerif: 'Cloud Infrastructure',
            description:
              'Simplify application deployment, improve infrastructure reliability, and prepare your business for growth with practical cloud and DevOps solutions.',
            image: '/images/contact-keyboard.jpg',
            alt: 'Cloud infrastructure and DevOps engineering',
          }}
        />
      );
    case 'sections.svc-challenges':
      return (
        <ServiceChallengesSection
          key={`cloud-devops-challenges-${idx}`}
          section={section}
          defaults={{
            pill: 'Cloud, DevOps & Platform Engineering',
            headingPrefix: 'Scale With Confidence Through',
            headingSerif: 'Automated Infrastructure',
          }}
        />
      );
    case 'sections.svc-capabilities':
    case 'sections.capabilities':
      return (
        <CapabilitiesBlock
          key={`cloud-devops-capabilities-${idx}`}
          section={section}
          fallbackServices={data.services}
          forceSection80Width
        />
      );
    case 'sections.svc-benefits':
      return (
        <BenefitGridSection
          key={`cloud-devops-benefits-${idx}`}
          section={section}
          defaults={{
            pill: 'Benefits',
            headingPrefix: 'Cloud & DevOps\nSolutions We Help\n',
            headingSerif: 'Businesses Implement',
            items: [
              {
                icon: 'cloud-upload',
                title: 'Cloud Hosting Environments',
                description:
                  'Infrastructure for hosting websites, web applications, APIs, and business platforms.',
                contentAlignment: 'left',
                isDark: false,
              },
              {
                icon: 'rocket',
                title: 'Application Deployment Workflows',
                description:
                  'Repeatable processes for releasing application updates and new versions.',
                contentAlignment: 'left',
                isDark: false,
              },
              {
                icon: 'monitor-settings',
                title: 'Development & Testing Environments',
                description:
                  'Separate environments for application development and testing before production.',
                contentAlignment: 'left',
                isDark: false,
              },
              {
                icon: 'flow',
                title: 'Automated Build & Deployment Pipelines',
                description:
                  'Workflows that reduce manual steps in software delivery.',
                contentAlignment: 'left',
                isDark: false,
              },
              {
                icon: 'gauge',
                title: 'Application Monitoring Setups',
                description:
                  'Basic visibility into application availability, system health, and resource usage.',
                contentAlignment: 'left',
                isDark: false,
              },
              {
                icon: 'shield-lock',
                title: 'Backup & Recovery Solutions',
                description:
                  'Processes for protecting important data and supporting recovery when required.',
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
          key={`cloud-devops-process-${idx}`}
          section={section}
          columns={3}
          defaults={{
            pill: 'Process',
            headingPrefix: 'Our Cloud & DevOps\n',
            headingSerif: 'Implementation Process',
            steps: [
              {
                number: '01',
                title: 'Requirement Analysis & Assessment',
                description:
                  'We understand your existing applications, infrastructure, technology stack, deployment process, and business requirements.',
                contentAlignment: 'left',
              },
              {
                number: '02',
                title: 'Infrastructure Planning',
                description:
                  'We identify a suitable cloud platform and plan the required infrastructure, environments, configurations, and implementation approach.',
                contentAlignment: 'left',
              },
              {
                number: '03',
                title: 'Cloud Setup & Configuration',
                description:
                  'We configure the required cloud resources, servers, application environments, networking, and access permissions.',
                contentAlignment: 'left',
              },
              {
                number: '04',
                title: 'Automation & Deployment Setup',
                description:
                  'We implement CI/CD automation for consistent builds, testing, and deployments.',
                contentAlignment: 'left',
              },
              {
                number: '05',
                title: 'Testing & Monitoring Configuration',
                description:
                  'We verify deployments and configure essential monitoring and backup processes.',
                contentAlignment: 'left',
              },
              {
                number: '06',
                title: 'Ongoing Maintenance & Improvements',
                description:
                  'We provide ongoing support, maintenance, and troubleshooting.',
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
          key={`cloud-devops-approach-${idx}`}
          section={section}
          columns={3}
          defaults={{
            pill: 'Our Approach',
            headingPrefix: 'Technologies & Platforms\n',
            headingSerif: 'We Work With',
            description:
              'Cloud and DevOps technologies are selected based on the application, infrastructure requirements, and project scope.',
            cards: [
              {
                icon: 'cloud-gear',
                title: 'Cloud Platforms',
                point1: 'Amazon Web Services (AWS)',
                point2: 'Microsoft Azure',
                point3: 'Google Cloud Platform (GCP)',
              },
              {
                icon: 'flow',
                title: 'DevOps & Automation Tools',
                point1: 'Git and GitHub',
                point2: 'GitHub Actions',
                point3: 'Docker',
                point4: 'Jenkins',
              },
              {
                icon: 'layers',
                title: 'Infrastructure & Server Technologies',
                point1: 'Linux Server Administration',
                point2: 'Nginx',
                point3: 'Apache',
                point4: 'Cloud-based Virtual Machines',
              },
            ],
          }}
        />
      );
    case 'sections.svc-cta':
      return (
        <LetsTalkSection
          key={`cloud-devops-cta-${idx}`}
          section={section}
          defaults={{
            pill: "Let's Talk",
            headingPrefix: 'Ready to Improve Your\n',
            headingSerif: 'Cloud Infrastructure?',
            description1:
              "Let's Build a More Reliable Foundation for Your Applications.\nWhether you're planning your first cloud deployment, improving an existing infrastructure, or looking to simplify software releases, Walstar Technologies can help you take the next step with practical cloud and DevOps solutions.",
            btn1Label: 'Contact Us Today',
            btn1Href: '#footer-consultation',
            btn2Label: 'Get a Free Consultation',
            btn2Href: '/contact',
          }}
        />
      );
    case 'sections.faq-section':
      return <FaqSection key={`cloud-devops-faq-${idx}`} section={section} />;
    default:
      return null;
  }
}

export function CloudDevopsScreen({
  data,
  source,
  currentPath = '/services/cloud-devops-platform-engineering',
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
        renderCloudDevopsSection(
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

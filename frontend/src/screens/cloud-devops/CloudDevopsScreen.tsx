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
            pill: 'Cloud & DevOps Engineering',
            headingPrefix: 'Powering Your Applications with\nReliable ',
            headingSerif: 'Cloud Infrastructure',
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
            pill: 'Technologies',
            headingPrefix: 'Technologies & Platforms\n',
            headingSerif: 'We Work With',
            description:
              'We support modern cloud platforms, automation tools, and deployment stacks tailored to your infrastructure needs.',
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
                title: 'DevOps & Automation',
                point1: 'GitHub Actions',
                point2: 'GitLab CI/CD',
                point3: 'Jenkins',
              },
              {
                icon: 'layers',
                title: 'Containerization & Monitoring',
                point1: 'Docker',
                point2: 'Kubernetes',
                point3: 'Prometheus & Grafana',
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

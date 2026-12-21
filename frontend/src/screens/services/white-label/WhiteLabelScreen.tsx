import {
  BenefitGridSection,
  FlexibilitySection,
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

function renderWhiteLabelSection(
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
          key={`white-label-intro-${idx}`}
          section={section}
          defaults={{
            pill: 'White-Label Development & Dedicated Teams',
            headingPrefix: 'Your Technology Partner Behind\nEvery ',
            headingSerif: 'Successful Project.',
            description:
              'Expand your development capabilities, deliver more client projects, and grow your business with reliable white-label development services and dedicated technology teams.',
            image: '/images/about/who-we-are.jpg',
            alt: 'Dedicated development team collaborating',
          }}
        />
      );
    case 'sections.svc-challenges':
      return (
        <ServiceChallengesSection
          key={`white-label-challenges-${idx}`}
          section={section}
          defaults={{
            pill: 'White-Label & Dedicated Teams',
            headingPrefix: 'Scale Engineering Capacity Without',
            headingSerif: 'Hiring Overhead',
          }}
        />
      );
    case 'sections.svc-capabilities':
    case 'sections.capabilities':
      return (
        <CapabilitiesBlock
          key={`white-label-capabilities-${idx}`}
          section={section}
          fallbackServices={data.services}
          forceSection80Width
        />
      );
    case 'sections.svc-flexibility':
      return (
        <FlexibilitySection
          key={`white-label-flexibility-${idx}`}
          section={section}
          defaults={{
            pill: 'Flexibility',
            headingPrefix: 'Flexible Engagement\nModels for ',
            headingSerif: 'Your Business',
            cards: [
              {
                icon: 'handshake',
                title: 'White-Label Development Partnership',
                description:
                  'Ideal for digital agencies, software companies, and IT service providers that want to expand their offerings without managing every development task internally.',
                point1: 'Deliver projects under your own brand',
                point2: 'Keep client relationships under your control',
                point3: 'Access development support based on project requirements',
                point4: 'Expand your service portfolio',
                point5: 'Manage multiple client projects with additional development capacity',
              },
              {
                icon: 'user',
                title: 'Dedicated Developer Model',
                description:
                  'Ideal for businesses that need additional technical resources to support their internal development teams.',
                point1: 'Add developers to your existing team',
                point2: 'Work with resources aligned to your technology requirements',
                point3: 'Maintain direct project coordination',
                point4: 'Scale development capacity based on workload',
                point5: 'Support ongoing product development',
              },
              {
                icon: 'users-group',
                title: 'Dedicated Team Model',
                description:
                  'Ideal for startups and businesses that need a development team to build or improve digital products.',
                point1: 'Build a team around your project requirements',
                point2: 'Coordinate development activities through agreed workflows',
                point3: 'Support continuous product development',
                point4: 'Add or adjust resources as project needs evolve',
                point5: 'Maintain consistent development collaboration',
              },
              {
                icon: 'clipboard-check',
                title: 'Project-Based Engagement',
                description:
                  'Ideal for businesses that need development assistance for a defined project or specific technical requirement.',
                point1: 'Define the project scope and deliverables',
                point2: 'Agree on milestones and timelines',
                point3: 'Get development support for specific requirements',
                point4: 'Review progress against agreed project goals',
              },
            ],
          }}
        />
      );
    case 'sections.svc-benefits':
      return (
        <BenefitGridSection
          key={`white-label-benefits-${idx}`}
          section={section}
          defaults={{
            pill: 'Benefits',
            headingPrefix: 'Who Can Benefit from\nOur ',
            headingSerif: 'Development Partnerships?',
            items: [
              {
                icon: 'sparkles',
                title: 'Marketing & Creative Agencies:',
                description:
                  'Expand your service offerings with website, application, and software development capabilities.',
                contentAlignment: 'left',
                isDark: false,
              },
              {
                icon: 'layers',
                title: 'Software Development Companies:',
                description:
                  'Increase project delivery capacity and get additional development support when workloads grow.',
                contentAlignment: 'left',
                isDark: false,
              },
              {
                icon: 'building',
                title: 'IT Consulting Companies:',
                description:
                  'Partner with a development team to execute technical projects for your clients.',
                contentAlignment: 'left',
                isDark: false,
              },
              {
                icon: 'rocket',
                title: 'Startups & Entrepreneurs:',
                description:
                  'Access development resources to build, launch, and improve digital products.',
                contentAlignment: 'left',
                isDark: false,
              },
              {
                icon: 'users-group',
                title: 'Growing Businesses:',
                description:
                  'Strengthen your internal technology capabilities without immediately expanding your permanent workforce.',
                contentAlignment: 'left',
                isDark: false,
              },
              {
                icon: 'analytics-bars',
                title: 'SaaS & Product Companies:',
                description:
                  'Get additional development capacity for product features, enhancements, integrations, and ongoing improvements.',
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
          key={`white-label-process-${idx}`}
          section={section}
          columns={3}
          defaults={{
            pill: 'Process',
            headingPrefix: 'Our Partnership &\n',
            headingSerif: 'Development Process',
            steps: [
              {
                number: '01',
                title: 'Understand Your Business & Requirements',
                description:
                  'We learn about your business model, service offerings, project requirements, technology preferences, and expected development support.',
                contentAlignment: 'left',
              },
              {
                number: '02',
                title: 'Define the Engagement Model',
                description:
                  'We identify whether white-label development, dedicated developers, a dedicated team, or project-based support is the right approach.',
                contentAlignment: 'left',
              },
              {
                number: '03',
                title: 'Finalize Scope & Team Requirements',
                description:
                  'We agree on the required skills, responsibilities, project scope, communication approach, timelines, and engagement terms.',
                contentAlignment: 'left',
              },
              {
                number: '04',
                title: 'Onboarding & Project Alignment',
                description:
                  'We establish project access, documentation, development workflows, communication channels, and collaboration practices.',
                contentAlignment: 'left',
              },
              {
                number: '05',
                title: 'Development & Progress Updates',
                description:
                  'Our team works on the agreed requirements and shares progress through the defined communication and review process.',
                contentAlignment: 'left',
              },
              {
                number: '06',
                title: 'Delivery & Ongoing Collaboration',
                description:
                  'We deliver agreed work for review and continue with further development, enhancements, or support based on the engagement.',
                contentAlignment: 'left',
              },
            ],
          }}
        />
      );
    case 'sections.svc-cta':
      return (
        <LetsTalkSection
          key={`white-label-cta-${idx}`}
          section={section}
          defaults={{
            pill: "Let's Talk",
            headingPrefix: 'Looking for a Reliable\n',
            headingSerif: 'Development Partner?',
            description1:
              "Let's Build More Opportunities Together.\nWhether you want to expand your agency's services, increase your project delivery capacity, or strengthen your internal development team, Walstar Technologies can help you find the right development partnership.",
            btn1Label: 'Discuss Your Partnership',
            btn1Href: '#footer-consultation',
            btn2Label: 'Contact Our Team',
            btn2Href: '/contact',
          }}
        />
      );
    case 'sections.faq-section':
      return (
        <FaqSection key={`white-label-faq-${idx}`} section={section} />
      );
    default:
      return null;
  }
}

export function WhiteLabelScreen({
  data,
  source,
  currentPath = '/services/white-label-development-dedicated-teams',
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
        renderWhiteLabelSection(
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

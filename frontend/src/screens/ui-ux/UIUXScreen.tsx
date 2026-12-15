import {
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

function renderUiUxSection(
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
          key={`uiux-intro-${idx}`}
          section={section}
          defaults={{
            pill: 'UI/UX & Product Design',
            headingPrefix: 'Great Products Begin\nwith ',
            headingSerif: 'Great Experiences.',
            description:
              'Turn ideas into intuitive digital experiences through thoughtful UI/UX design, user-focused interfaces, and purposeful product design.',
            image: '/images/case-studies/patient-financing.jpg',
            alt: 'UI/UX and digital product design',
          }}
        />
      );
    case 'sections.svc-challenges':
      return (
        <ServiceChallengesSection
          key={`uiux-challenges-${idx}`}
          section={section}
          defaults={{
            pill: 'UI/UX & Product Design',
            headingPrefix: 'Design Interfaces That',
            headingSerif: 'Drive Engagement',
          }}
        />
      );
    case 'sections.svc-capabilities':
    case 'sections.capabilities':
      return (
        <CapabilitiesBlock
          key={`uiux-capabilities-${idx}`}
          section={section}
          fallbackServices={data.services}
          forceSection80Width
        />
      );
    case 'sections.svc-benefits':
      return (
        <BenefitGridSection
          key={`uiux-benefits-${idx}`}
          section={section}
          lastCardFullWidth
          defaults={{
            pill: 'Benefits',
            headingPrefix: 'Digital Experiences\n',
            headingSerif: 'We Design',
            items: [
              {
                icon: 'building',
                title: 'Business & Corporate Websites:',
                description:
                  'Professional website experiences that communicate brand identity, services, and business value.',
                contentAlignment: 'left',
                isDark: false,
              },
              {
                icon: 'smartphone-tablet',
                title: 'Mobile Applications:',
                description:
                  'Intuitive interfaces for Android and iOS applications.',
                contentAlignment: 'left',
                isDark: false,
              },
              {
                icon: 'cloud-gear',
                title: 'SaaS Products:',
                description:
                  'User-friendly interfaces for subscription-based software and digital platforms.',
                contentAlignment: 'left',
                isDark: false,
              },
              {
                icon: 'layout-grid',
                title: 'Business Dashboards:',
                description:
                  'Structured interfaces for analytics, reporting, and business management.',
                contentAlignment: 'left',
                isDark: false,
              },
              {
                icon: 'users-group',
                title: 'Customer Portals:',
                description:
                  'Easy-to-use platforms for customers to access services, manage accounts, and interact with businesses.',
                contentAlignment: 'left',
                isDark: false,
              },
              {
                icon: 'shopping-cart',
                title: 'eCommerce Experiences:',
                description:
                  'Shopping interfaces designed to simplify product discovery, navigation, and checkout.',
                contentAlignment: 'left',
                isDark: false,
              },
              {
                icon: 'layers',
                title: 'Enterprise Applications:',
                description:
                  'Functional interfaces for internal business tools and operational systems.',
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
          key={`uiux-process-${idx}`}
          section={section}
          columns={3}
          defaults={{
            pill: 'Process',
            headingPrefix: 'Our UI/UX &\n',
            headingSerif: 'Product Design Process',
            steps: [
              {
                number: '01',
                title: 'Discovery & Requirement Understanding',
                description:
                  'We understand your business objectives, target audience, product requirements, and the challenges your users may face.',
                contentAlignment: 'left',
              },
              {
                number: '02',
                title: 'Research & Experience Planning',
                description:
                  'We study the expected user journeys, organize information, and plan how users will navigate and interact with the product.',
                contentAlignment: 'left',
              },
              {
                number: '03',
                title: 'Wireframing & Structure',
                description:
                  'We create wireframes to define page layouts, content hierarchy, navigation, and essential functionality before visual design begins.',
                contentAlignment: 'left',
              },
              {
                number: '04',
                title: 'UI Design & Prototyping',
                description:
                  'We develop the visual interface, including colors, typography, components, and interactive prototypes to demonstrate the intended experience.',
                contentAlignment: 'left',
              },
              {
                number: '05',
                title: 'Review & Design Refinement',
                description:
                  'We review the designs with stakeholders, gather feedback, and make improvements to usability, consistency, and visual presentation.',
                contentAlignment: 'left',
              },
              {
                number: '06',
                title: 'Developer Handoff',
                description:
                  'We prepare the approved designs, reusable components, and design specifications to help developers implement the product accurately.',
                contentAlignment: 'left',
              },
            ],
          }}
        />
      );
    case 'sections.svc-cta':
      return (
        <LetsTalkSection
          key={`uiux-cta-${idx}`}
          section={section}
          className="pt-10"
          defaults={{
            pill: "Let's Talk",
            headingPrefix: 'Have an Idea for a\n',
            headingSerif: 'Digital Product?',
            description1:
              "Let's Create an Experience Your Users Will Love.\nWhether you're planning a new website, mobile application, SaaS platform, or redesigning an existing product, Walstar Technologies can help turn your ideas into meaningful digital experiences.",
            btn1Label: 'Contact Us Today',
            btn1Href: '#footer-consultation',
            btn2Label: 'Get a Free Consultation',
            btn2Href: '/contact',
          }}
        />
      );
    case 'sections.faq-section':
      return <FaqSection key={`uiux-faq-${idx}`} section={section} />;
    default:
      return null;
  }
}

export function UIUXScreen({
  data,
  source,
  currentPath = '/services/ui-ux-product-design',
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
        renderUiUxSection(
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

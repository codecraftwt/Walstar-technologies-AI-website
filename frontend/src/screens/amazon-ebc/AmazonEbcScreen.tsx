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

function renderAmazonEbcSection(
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
          key={`amazon-ebc-intro-${idx}`}
          section={section}
          defaults={{
            pill: 'Amazon EBC & Brand Content',
            headingPrefix: 'Helping Brands Build a\n',
            headingSerif: 'Stronger Presence',
            headingSuffix: ' on Amazon',
            description:
              'At Walstar Technologies, we help brands enhance their Amazon storefront presence through professionally managed catalog creation, A+ Content (Enhanced Brand Content), Brand Story development, and Amazon Brand Store design.\n\nOur focus is to help businesses present their products effectively, maintain accurate catalog information, and create engaging brand experiences that improve customer trust and product discoverability.',
            image: '/images/case-studies/jockey-australia.jpg',
            alt: 'Amazon EBC and Brand Store creative design',
          }}
        />
      );
    case 'sections.svc-challenges':
      return (
        <ServiceChallengesSection
          key={`amazon-ebc-challenges-${idx}`}
          section={section}
          defaults={{
            pill: 'Amazon EBC & Brand Content',
            headingPrefix: 'Stand Out on Amazon With',
            headingSerif: 'High-Converting Content',
          }}
        />
      );
    case 'sections.svc-capabilities':
    case 'sections.capabilities':
      return (
        <CapabilitiesBlock
          key={`amazon-ebc-capabilities-${idx}`}
          section={section}
          fallbackServices={data.services}
          forceSection80Width
        />
      );
    case 'sections.svc-benefits':
      return (
        <BenefitGridSection
          key={`amazon-ebc-benefits-${idx}`}
          section={section}
          defaults={{
            pill: 'Benefits',
            headingPrefix: 'Amazon Brand Store\nSolutions ',
            headingSerif: 'We Build',
            items: [
              {
                icon: 'layout-grid',
                title: 'Store Structure Planning',
                description:
                  'Organize your Brand Store hierarchy and page flow for effortless browsing.',
                contentAlignment: 'left',
                isDark: false,
              },
              {
                icon: 'palette',
                title: 'Homepage Design',
                description:
                  'Create a welcoming storefront landing page that highlights flagship products.',
                contentAlignment: 'left',
                isDark: false,
              },
              {
                icon: 'layout-grid',
                title: 'Category & Collection Pages',
                description:
                  'Structured product categories for easy browsing and shopping.',
                contentAlignment: 'left',
                isDark: false,
              },
              {
                icon: 'map-pin',
                title: 'Product Navigation Setup',
                description:
                  'User-friendly navigation to help customers explore your product range.',
                contentAlignment: 'left',
                isDark: false,
              },
              {
                icon: 'palette',
                title: 'Brand-Focused Content Layouts',
                description:
                  'Branded online shopping platforms designed to showcase products and strengthen customer relationships.',
                contentAlignment: 'left',
                isDark: false,
              },
              {
                icon: 'refresh-cw',
                title: 'Store Updates & Enhancements',
                description:
                  'Ongoing improvements to maintain an organized and updated storefront.',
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
          key={`amazon-ebc-process-${idx}`}
          section={section}
          columns={3}
          defaults={{
            pill: 'Process',
            headingPrefix: 'Our Amazon Marketplace\n',
            headingSerif: 'Development Process',
            steps: [
              {
                number: '01',
                title: 'Discovery & Consultation',
                description:
                  'Understanding your products, brand, and business goals to define the right Amazon strategy.',
                contentAlignment: 'left',
              },
              {
                number: '02',
                title: 'Content Planning',
                description:
                  'Defining catalog structure, A+ Content strategy, and Brand Store requirements.',
                contentAlignment: 'left',
              },
              {
                number: '03',
                title: 'Design & Development',
                description:
                  'Creating engaging product content, storefront layouts, and visual designs according to Amazon marketplace standards.',
                contentAlignment: 'left',
              },
              {
                number: '04',
                title: 'Development & Setup',
                description:
                  'Implementing and organizing product listings, catalog information, and Brand Store content.',
                contentAlignment: 'left',
              },
              {
                number: '05',
                title: 'Review & Optimization',
                description:
                  'Reviewing content and ensuring consistency across brand assets and listings.',
                contentAlignment: 'left',
              },
              {
                number: '06',
                title: 'Ongoing Support',
                description:
                  'Assisting with future updates, catalog maintenance, and content enhancements.',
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
          key={`amazon-ebc-approach-${idx}`}
          section={section}
          defaults={{
            pill: 'Our Approach',
            headingPrefix: 'Built for Seamless Shopping &\nReliable ',
            headingSerif: 'Store Management',
            description:
              'Our Amazon solutions focus on the essential elements of professional marketplace content and brand presentation.',
            cards: [
              { icon: 'smartphone-tablet', title: 'Accurate product listing creation' },
              { icon: 'layout-grid', title: 'Professional Amazon Brand Store design' },
              { icon: 'package', title: 'Well-structured product categories and variations' },
              { icon: 'shield-lock', title: 'Consistent brand messaging and visual identity' },
              { icon: 'shopping-bag', title: 'Product inventory and catalog management' },
              { icon: 'shopping-cart', title: 'Product image and content optimization' },
              { icon: 'users-group', title: 'Engaging A+ Content and brand storytelling' },
              { icon: 'search', title: 'Listing updates and catalog corrections' },
              { icon: 'analytics-bars', title: 'Product feature highlights and comparison charts' },
              { icon: 'settings', title: 'Scalable content management and ongoing support' },
            ],
          }}
        />
      );
    case 'sections.svc-cta':
      return (
        <LetsTalkSection
          key={`amazon-ebc-cta-${idx}`}
          section={section}
          defaults={{
            pill: "Let's Talk",
            headingPrefix: 'Ready to Strengthen Your\n',
            headingSerif: 'Amazon Brand Presence?',
            description1:
              "Whether you're launching a new product line or enhancing an existing Amazon presence, Walstar Technologies can help you create professional listings, compelling A+ Content, engaging Brand Stores, and structured brand experiences.",
            btn1Label: 'Contact Us Today',
            btn1Href: '#footer-consultation',
            btn2Label: 'Get a Free Consultation',
            btn2Href: '/contact',
          }}
        />
      );
    case 'sections.faq-section':
      return <FaqSection key={`amazon-ebc-faq-${idx}`} section={section} />;
    default:
      return null;
  }
}

export function AmazonEbcScreen({
  data,
  source,
  currentPath = '/services/amazon-ebc-brand-content',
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
        renderAmazonEbcSection(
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

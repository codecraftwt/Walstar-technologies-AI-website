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

function renderEcommerceSection(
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
          key={`ecommerce-intro-${idx}`}
          section={section}
          defaults={{
            pill: 'ECommerce Solutions',
            headingPrefix: 'Build an Online Store\nReady for ',
            headingSerif: "What's Next",
            image: '/images/case-studies/jockey-australia.jpg',
            alt: 'Online store and eCommerce shopping experience',
          }}
        />
      );
    case 'sections.svc-challenges':
      return (
        <ServiceChallengesSection
          key={`ecommerce-challenges-${idx}`}
          section={section}
          defaults={{
            pill: 'ECommerce & Shopify Solutions',
            headingPrefix: 'Build Online Stores That',
            headingSerif: 'Convert Visitors',
          }}
        />
      );
    case 'sections.svc-capabilities':
    case 'sections.capabilities':
      return (
        <CapabilitiesBlock
          key={`ecommerce-capabilities-${idx}`}
          section={section}
          fallbackServices={data.services}
          forceSection80Width
        />
      );
    case 'sections.svc-benefits':
      return (
        <BenefitGridSection
          key={`ecommerce-benefits-${idx}`}
          section={section}
          defaults={{
            pill: 'Benefits',
            headingPrefix: 'eCommerce Solutions\n',
            headingSerif: 'We Build',
            items: [
              {
                icon: 'shopping-bag',
                title: 'B2C Online Stores:',
                description:
                  'Direct-to-consumer shopping platforms for selling products online.',
                contentAlignment: 'left',
                isDark: false,
              },
              {
                icon: 'building',
                title: 'B2B eCommerce Platforms:',
                description:
                  'Online ordering solutions with business-specific pricing, account access, and purchasing workflows.',
                contentAlignment: 'left',
                isDark: false,
              },
              {
                icon: 'layout-grid',
                title: 'Multi-Category Online Stores:',
                description:
                  'Product catalogs with organized categories, filters, search, and product management.',
                contentAlignment: 'left',
                isDark: false,
              },
              {
                icon: 'refresh-cw',
                title: 'Subscription-Based Stores',
                description:
                  'Shopping experiences that support recurring orders and subscription-based business models.',
                contentAlignment: 'left',
                isDark: false,
              },
              {
                icon: 'store',
                title: 'Brand & Retail Stores:',
                description:
                  'Branded online shopping platforms designed to showcase products and strengthen customer relationships.',
                contentAlignment: 'left',
                isDark: false,
              },
              {
                icon: 'settings',
                title: 'Custom eCommerce Platforms:',
                description:
                  'Tailored solutions for unique product, order, and business management requirements.',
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
          key={`ecommerce-process-${idx}`}
          section={section}
          columns={3}
          defaults={{
            pill: 'Process',
            headingPrefix: 'Our eCommerce\n',
            headingSerif: 'Development Process',
            steps: [
              {
                number: '01',
                title: 'Business Understanding & Requirement Analysis',
                description:
                  'We understand your products, target audience, business model, and store requirements to define the right eCommerce approach.',
                contentAlignment: 'left',
              },
              {
                number: '02',
                title: 'Platform Selection & Planning',
                description:
                  'We recommend a suitable platform, such as Shopify, WooCommerce, or custom development, based on your business needs and future plans.',
                contentAlignment: 'left',
              },
              {
                number: '03',
                title: 'UI/UX Design & Store Planning',
                description:
                  'We plan and design the store experience, including homepage layouts, product pages, navigation, and checkout flow.',
                contentAlignment: 'left',
              },
              {
                number: '04',
                title: 'Development & Integration',
                description:
                  'We develop your online store, configure essential features, and integrate payment gateways, shipping services, and required third-party tools.',
                contentAlignment: 'left',
              },
              {
                number: '05',
                title: 'Testing & Quality Assurance',
                description:
                  'We test store functionality, responsiveness, checkout processes, integrations, and overall performance before launch.',
                contentAlignment: 'left',
              },
              {
                number: '06',
                title: 'Launch & Ongoing Support',
                description:
                  'We help deploy your store and provide ongoing technical support, maintenance, and improvements as your business evolves.',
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
          key={`ecommerce-approach-${idx}`}
          section={section}
          defaults={{
            pill: 'Our Approach',
            headingPrefix: 'Built for Seamless Shopping &\nReliable ',
            headingSerif: 'Store Management',
            description:
              'Our eCommerce solutions focus on the essential capabilities of a modern online store:',
            cards: [
              { icon: 'smartphone-tablet', title: 'Mobile-responsive storefront design' },
              { icon: 'package', title: 'Product, inventory, and order management' },
              { icon: 'shopping-bag', title: 'Shopping cart and streamlined checkout' },
              { icon: 'users-group', title: 'Customer accounts and order tracking' },
              { icon: 'analytics-bars', title: 'Analytics and performance tracking' },
              { icon: 'layout-grid', title: 'User-friendly product catalogs and navigation' },
              { icon: 'shield-lock', title: 'Secure payment gateway integration' },
              { icon: 'shopping-cart', title: 'Shipping and delivery integrations' },
              { icon: 'search', title: 'Search engine-friendly store structure' },
              { icon: 'settings', title: 'Scalable architecture and ongoing support' },
            ],
          }}
        />
      );
    case 'sections.svc-cta':
      return (
        <LetsTalkSection
          key={`ecommerce-cta-${idx}`}
          section={section}
          defaults={{
            pill: "Let's Talk",
            headingPrefix: 'Ready to Take Your\n',
            headingSerif: 'Business Online?',
            description1:
              "Let's Build an eCommerce Experience That Moves Your Business Forward. Whether you're starting a new online store, expanding your digital sales, or upgrading an existing eCommerce platform, Walstar Technologies can help you build a solution designed for your business growth.",
            btn1Label: 'Discuss Your Project',
            btn1Href: '#footer-consultation',
            btn2Label: 'Contact Our Team',
            btn2Href: '/contact',
          }}
        />
      );
    case 'sections.faq-section':
      return <FaqSection key={`ecommerce-faq-${idx}`} section={section} />;
    default:
      return null;
  }
}

export function EcommerceScreen({
  data,
  source,
  currentPath = '/services/ecommerce-shopify-solutions',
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
        renderEcommerceSection(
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

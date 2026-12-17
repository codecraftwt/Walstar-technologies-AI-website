import type { Metadata } from 'next';
import { Suspense } from 'react';
import { ApproachGridSection } from '@/components/common/ApproachGridSection';
import { BenefitsSection } from '@/components/common/BenefitsSection';
import { HeroBlock } from '@/components/common/HeroBlock';
import { PageLoadingSkeleton } from '@/components/common/PageLoadingSkeleton';
import { WalstarTopbar } from '@/components/common/WalstarBranding';
import { CapabilitiesBlock } from '@/components/home/CapabilitiesSection';
import { FaqSection } from '@/components/home/FaqSection';
import { PartnerStripBlock } from '@/components/home/PartnerStripBlock';
import { WalstarFooter } from '@/components/layout';
import { ComparisonTableblock, type ComparisonTableRow } from '@/components/migration/ComparisonTableblock';
import { MigrationAudit } from '@/components/migration/MigrationAudit';
import {
  MigrationComparison,
  type MigrationComparisonCard,
} from '@/components/migration/MigrationComparison';
import { MigrationEnquiryForm } from '@/components/migration/MigrationEnquiryForm';
import { MigrationIntro, type MigrationFeatureItem } from '@/components/migration/MigrationIntro';
import { MigrationPartnerStrip } from '@/components/migration/MigrationPartnerStrip';
import { MigrationResults } from '@/components/migration/MigrationResults';
import { MigrationStats } from '@/components/migration/MigrationStats';
import { WhatWeMigrate } from '@/components/migration/WhatWeMigrate';
import { getLandingData, getResolvedPageBySlug } from '@/lib/strapi';
import type {
  HeroSection,
  PartnerStripSection,
  SvcApproachGridSection,
  SvcBenefitsSection,
  SvcCapabilitiesSection,
} from '@/types/strapi';

export const metadata: Metadata = {
  title: 'Magento to Shopify Migration | Walstar Technologies',
  description:
    'Get a Secure, SEO-Safe, and Zero-Downtime Magento to Shopify Migration Handled by Experienced eCommerce Experts.',
};

const MIGRATION_FEATURES: MigrationFeatureItem[] = [
  {
    label: 'Zero Downtime',
    icon: (
      <svg viewBox="0 0 32 32" aria-hidden="true">
        <circle cx="16" cy="16" r="13" />
        <path d="M16 8v8l5 5" />
      </svg>
    ),
  },
  {
    label: 'SEO-Safe Migration',
    icon: (
      <svg viewBox="0 0 32 32" aria-hidden="true">
        <circle cx="13" cy="13" r="10" />
        <circle cx="13" cy="13" r="6.5" />
        <path d="M10 13l2 2 4-4M20 21l2-2 7 7-2 3z" />
      </svg>
    ),
  },
  {
    label: '100% Data Security',
    icon: (
      <svg viewBox="0 0 32 32" aria-hidden="true">
        <path d="M16 3L4 7v9c0 7 5 11 12 14 7-3 12-7 12-14V7z" />
        <path d="M10 16l4 4 8-8" />
      </svg>
    ),
  },
  {
    label: 'Faster Storefront Checkout',
    icon: (
      <svg viewBox="0 0 32 32" aria-hidden="true">
        <path d="M3 24a13 13 0 0 1 19-12M26 16c2 2 3 5 3 8" />
        <path d="M15 23l11-13-7 15c-2 3-6 1-4-2z" fill="#000" />
      </svg>
    ),
  },
];

const PARTNER_STRIP_SECTION: PartnerStripSection = {
  id: 1,
  __component: 'sections.partner-strip',
  logos: [
    { id: 1, name: 'BigCommerce' },
    { id: 2, name: 'Shopify' },
    { id: 3, name: 'Blacksmith' },
    { id: 4, name: 'Razorpay' },
    { id: 5, name: 'Certified' },
    { id: 6, name: 'Clutch' },
  ],
};

const HERO_SECTION: HeroSection = {
  id: 1,
  __component: 'sections.hero',
  variant: 'compact',
  chip: 'Migration Services',
  headlinePrefix: 'Magento to Shopify Migration',
  description:
    'Seamless, SEO-safe, and zero-downtime migration from Magento to Shopify handled by experienced eCommerce engineers.',
};

const CAPABILITIES_SECTION: SvcCapabilitiesSection = {
  id: 1,
  __component: 'sections.svc-capabilities',
  pill: 'CHALLENGES',
  headingPrefix: 'Why Brands',
  headingSerif: 'Leave Magento',
  description:
    'Helping eCommerce brands migrate from Magento to Shopify with minimal downtime and complete Data Security.',
  gridColumns: 'cols_3',
  showCardCta: false,
  capabilityItems: [
    {
      id: 1,
      title: 'High Maintenance & Server Costs',
      description:
        'Magento requires dedicated server infrastructure, security patches, and specialized developers, driving up total cost of ownership.',
      icon: 'wallet',
    },
    {
      id: 2,
      title: 'Complex Upgrades & Patching',
      description:
        'Major Magento version upgrades and extension conflicts often cause downtime and require costly re-engineering.',
      icon: 'settings',
    },
    {
      id: 3,
      title: 'Slow Checkout & Performance',
      description:
        'Heavy Magento storefronts can struggle with Core Web Vitals and mobile checkout conversion compared to Shopify’s optimized checkout.',
      icon: 'search',
    },
    {
      id: 4,
      title: 'Developer Dependency for Merchandising',
      description:
        'Marketing and merchandising teams often rely on developers for landing pages, promotions, and catalog updates.',
      icon: 'megaphone',
    },
    {
      id: 5,
      title: 'Security & PCI Compliance Overhead',
      description:
        'Self-hosted Magento stores carry ongoing PCI compliance, security patching, and server monitoring responsibilities.',
      icon: 'layers',
    },
    {
      id: 6,
      title: 'Scaling During Peak Traffic',
      description:
        'Flash sales and seasonal spikes require manual server scaling on Magento, whereas Shopify scales automatically.',
      icon: 'headphones',
    },
  ],
};

const PROCESS_BENEFITS_SECTION: SvcBenefitsSection = {
  id: 1,
  __component: 'sections.svc-benefits',
  pill: 'OUR PROCESS',
  headingPrefix: 'Migrate from',
  headingSerif: 'Magento to Shopify',
  benefitItems: [
    {
      id: 1,
      title: 'Discovery & store audit',
      description:
        'We audit your Magento catalog, SKUs, customer accounts, order history, custom extensions, and SEO URLs to build a zero-risk migration plan.',
      icon: 'search',
    },
    {
      id: 2,
      title: 'Shopify architecture & theme setup',
      description:
        'We design your Shopify storefront, configure collections, metafields, and payment gateways, and map Magento extensions to Shopify apps.',
      icon: 'layers',
    },
    {
      id: 3,
      title: 'Catalog, customer & order migration',
      description:
        'We securely migrate products, variants, images, customer records, and historical orders with automated validation and 301 redirects.',
      icon: 'database',
    },
    {
      id: 4,
      title: 'Checkout, ERP & QA testing',
      description:
        'We test checkout flows, tax/shipping rules, ERP/CRM integrations, and mobile performance before switching DNS.',
      icon: 'shield',
    },
    {
      id: 5,
      title: 'Launch & post-migration support',
      description:
        'We execute a zero-downtime launch with delta data sync, live monitoring, 30 days of dedicated support, and team onboarding.',
      icon: 'rocket',
    },
  ],
};

const COMPARISON_CARDS: MigrationComparisonCard[] = [
  {
    id: 'seo-redirects',
    problemIcon: 'database',
    problemTitle: 'URL & SEO Equity Loss',
    problemDescription:
      'Magento and Shopify use different URL structures for products and collections. Without proper redirects, organic traffic drops.',
    solutionIcon: 'shield',
    solutionTitle: 'How We Protect SEO Performance',
    solutionDescription:
      'We map every Magento product, category, and CMS URL to Shopify with automated 301 redirects and pre-launch crawl verification.',
  },
  {
    id: 'data-accuracy',
    problemIcon: 'content',
    problemTitle: 'Complex Catalog & Order Data',
    problemDescription:
      'Configurable products, custom attributes, and years of order history can break if migrated with generic scripts.',
    solutionIcon: 'shield',
    solutionTitle: 'How We Protect Data Accuracy',
    solutionDescription:
      'We map every SKU, variant, metafield, and customer record cleanly and run delta syncs right before cutover.',
  },
  {
    id: 'team-efficiency',
    problemIcon: 'team',
    problemTitle: 'Merchandising Speed',
    problemDescription:
      'Your team shouldn’t need a developer just to launch a seasonal campaign or update product collections.',
    solutionIcon: 'shield',
    solutionTitle: 'How We Empower Your Team',
    solutionDescription:
      'We configure Shopify Online Store 2.0 sections and provide live team training plus 30 days of Hypercare support.',
  },
];

const COMPARISON_TABLE_ROWS: ComparisonTableRow[] = [
  {
    feature: 'Infrastructure & Hosting',
    leftValue:
      'Requires managing servers, CDNs, security patches, and scaling for traffic spikes.',
    rightValue:
      'Fully hosted, globally distributed Shopify infrastructure with 99.99% uptime.',
  },
  {
    feature: 'Maintenance Cost',
    leftValue:
      'High ongoing developer costs for patches, extension conflicts, and upgrades.',
    rightValue:
      'Predictable monthly pricing with zero server maintenance overhead.',
  },
  {
    feature: 'Checkout & Conversion',
    leftValue:
      'Custom checkout requires heavy development and ongoing PCI compliance.',
    rightValue:
      'World’s highest-converting one-page checkout with Shop Pay built in.',
  },
  {
    feature: 'App & Integration Ecosystem',
    leftValue:
      'Complex extension installations that often conflict during updates.',
    rightValue:
      '8,000+ vetted Shopify apps with plug-and-play ERP, CRM, and marketing integrations.',
  },
  {
    feature: 'Storefront Management',
    leftValue:
      'Layout changes and campaign pages often require frontend developer support.',
    rightValue:
      'Drag-and-drop Online Store 2.0 sections empower your marketing team.',
  },
  {
    feature: 'Security & Compliance',
    leftValue:
      'Merchant is responsible for PCI compliance and timely security patching.',
    rightValue:
      'Level 1 PCI DSS compliant out of the box with automatic security updates.',
  },
];

const APPROACH_GRID_SECTION: SvcApproachGridSection = {
  id: 1,
  __component: 'sections.svc-approach-grid',
  pill: 'BENEFITS',
  headingPrefix: 'The Enterprise',
  headingSerif: 'Benefits of Shopify',
  description:
    'Lower your total cost of ownership, boost checkout conversion, and scale effortlessly.',
  cards: [
    {
      id: 1,
      title: 'Zero Server Maintenance',
      description:
        'Eliminate hosting headaches, security patches, and infrastructure scaling—Shopify handles it all automatically.',
      icon: 'key',
    },
    {
      id: 2,
      title: 'Faster Merchandising',
      description:
        'Launch campaigns, landing pages, and promotions in minutes using Shopify Online Store 2.0.',
      icon: 'edit',
    },
    {
      id: 3,
      title: '8,000+ App Ecosystem',
      description:
        'Connect ERPs, 3PLs, subscriptions, loyalty programs, and marketing automation without custom extension conflicts.',
      icon: 'plug',
    },
    {
      id: 4,
      title: 'Higher Checkout Conversion',
      description:
        'Leverage Shopify’s fast global CDN and Shop Pay to maximize mobile and desktop conversion rates.',
      icon: 'gauge',
    },
  ],
};

const FAQ_SECTION: Parameters<typeof FaqSection>[0]['section'] = {
  id: 1,
  __component: 'sections.faq-section',
  items: [
    {
      id: 1,
      question: 'How long does Magento to Shopify migration take?',
      answer:
        'Most Magento to Shopify migrations take 3–6 weeks depending on catalog size, custom integrations, and storefront design requirements.',
    },
    {
      id: 2,
      question: 'Will we lose our products, customers, or order history?',
      answer:
        'No. We migrate all products, variants, categories/collections, customer accounts, and historical orders with full validation.',
    },
    {
      id: 3,
      question: 'Will there be any downtime during migration?',
      answer:
        'No. We build and test your Shopify store in parallel and perform a final delta sync before switching DNS so your store stays live.',
    },
    {
      id: 4,
      question: 'Will my SEO rankings be affected after migration?',
      answer:
        'We preserve your metadata and implement comprehensive 301 redirects from Magento URLs to Shopify URLs to protect your search rankings.',
    },
    {
      id: 5,
      question: 'Can you migrate custom Magento extensions and ERP integrations?',
      answer:
        'Yes. We replace custom Magento modules with reliable Shopify apps or custom Shopify Functions/APIs and reconnect your ERP/CRM.',
    },
  ],
};

async function MagentoToShopifyContent() {
  const [{ data }, pageRes] = await Promise.all([
    getLandingData(),
    getResolvedPageBySlug('magento-to-shopify'),
  ]);
  const sections = pageRes.data?.page?.sections ?? [];
  const heroFromStrapi = sections.find((s): s is HeroSection => s.__component === 'sections.hero');
  const capabilitiesFromStrapi = sections.find(
    (s): s is SvcCapabilitiesSection => s.__component === 'sections.svc-capabilities'
  );
  const benefitsFromStrapi = sections.find(
    (s): s is SvcBenefitsSection => s.__component === 'sections.svc-benefits'
  );
  const approachFromStrapi = sections.find(
    (s): s is SvcApproachGridSection => s.__component === 'sections.svc-approach-grid'
  );

  return (
    <>
      <WalstarTopbar siteSetting={data.siteSetting} />
      <HeroBlock
        section={heroFromStrapi ?? HERO_SECTION}
        navbar={data.navbar ?? data.page?.navbar}
        siteSetting={data.siteSetting}
        includeNavbar={true}
        currentPath="/magento-to-shopify"
        pageType="product"
        services={data?.services}
        products={data?.products}
      />
      <main>
        <MigrationIntro
          badgeText="Magento to Shopify Migration Service"
          title={
            <>
              Migrate from Magento Store to
              <br />
              Shopify <em>without Losing SEO,
              <br />
              Data, or Rankings</em>
            </>
          }
          description={
            <>
              Get a Secure, SEO-Safe, and Zero-Downtime Magento to Shopify
              <br />
              Migration Handled by Experienced eCommerce Experts.
            </>
          }
          features={MIGRATION_FEATURES}
          rightSlot={
            <MigrationEnquiryForm
              title="Magento To Shopify Migration"
              submitLabel="Get free migration estimate"
            />
          }
        />

        <MigrationPartnerStrip section={PARTNER_STRIP_SECTION} />

        <MigrationAudit
          badgeText="Free Magento Migration Audit"
          title={
            <>
              Let’s Get Started With a <em>Free Consultation</em>
            </>
          }
          description="Share your store details with us, and our experts will contact you to discuss the best Magento to Shopify migration strategy."
          subtitle="Why Brands Trust Walstar for eCommerce Migration :"
          items={[
            '500+ Projects Delivered',
            '8+ Years eCommerce Development Experience',
            'SEO-Safe Migration Process',
            'Dedicated Migration Expert',
            'Post-Migration Support Included',
          ]}
          ctaLabel="Request Free Magento Migration Audit"
          ctaHref="#migration-enquiry"
        />

        <CapabilitiesBlock
          section={
            capabilitiesFromStrapi?.capabilityItems?.length ? capabilitiesFromStrapi : CAPABILITIES_SECTION
          }
          forceSection80Width={true}
        />

        <BenefitsSection section={benefitsFromStrapi ?? PROCESS_BENEFITS_SECTION} />

        <MigrationComparison
          badgeText="Don’t let a failed migration undermine it."
          title={
            <>
              Moving away from Magento is <em>the smart move.</em>
            </>
          }
          intro="In nearly every Magento migration, the same three problems surface repeatedly. Here’s how we solve each one."
          cards={COMPARISON_CARDS}
        />

        <MigrationResults
          badgeText="Enterprise eCommerce brand migrates from"
          title={
            <>
              Magento to Shopify with <em>major performance improvements</em>
            </>
          }
          quote="“We design the storefront around your merchandising workflows. Live onboarding sessions and 30 days of Hypercare support are included by default.”"
          authorName="Brian Stark"
          authorRole="Client"
          highlights={[
            '500+ Projects Delivered',
            '8+ Years eCommerce Development Experience',
            'SEO-Safe Migration Process',
            'Dedicated Migration Expert',
            'Post-Migration Support Included',
          ]}
          metrics={[
            { label: 'Performance Score', source: 'PageSpeed Insights' },
            { label: 'Core Web Vitals', source: 'PageSpeed Insights' },
          ]}
          beforeLabel="Before"
          beforePlatform="Magento"
          beforeScore={48}
          beforeStatus="✕ Failed"
          afterLabel="After"
          afterPlatform="Shopify"
          afterScore={93}
          afterStatus="✓ Passed"
        />

        <ComparisonTableblock
          badgeText="Comparison"
          title={
            <>
              Staying on Magento? <em>There’s a Better Alternative.</em>
            </>
          }
          intro="Compare the long-term value of staying on Magento vs moving to Shopify."
          leftColumnLabel="Continue with Magento"
          rightColumnLabel="Migrate to Shopify"
          rows={COMPARISON_TABLE_ROWS}
        />

        <MigrationStats
          title={
            <>
              Why Brands Trust us for <em>Store Migration</em>
            </>
          }
          stats={[
            { value: '500+', label: 'Projects Delivered' },
            { value: '8+', label: 'Years Of eCommerce Experience' },
            { value: '460+', label: 'Happy Clients Worldwide' },
            { value: '140+', label: 'IT Network' },
          ]}
        />

        <ApproachGridSection section={approachFromStrapi ?? APPROACH_GRID_SECTION} />

        <WhatWeMigrate
          badgeText="What we migrate"
          title={
            <>
              What We Safely Migrate From <em>Magento to Shopify</em>
            </>
          }
          intro="Lower your maintenance costs and empower your team to scale faster on Shopify."
          items={[
            {
              label: 'Products & Variants',
              background: '#f6f7fd',
              icon: (
                <svg viewBox="0 0 52 52" aria-hidden="true">
                  <path d="M10 4h23l9 9v35H10zM33 4v9h9M16 12h11M16 19h20M16 25h20M16 31h20M16 37h20M16 42h13" />
                </svg>
              ),
            },
            {
              label: 'Images & Media Files',
              background: '#fdfeff',
              icon: (
                <svg viewBox="0 0 52 52" aria-hidden="true">
                  <rect x="11" y="6" width="37" height="31" rx="4" />
                  <circle cx="21" cy="16" r="3" />
                  <path d="M11 33l12-10 8 8 8-10 9 10M7 14l-3 1 6 28c1 3 2 4 5 3l28-6" />
                </svg>
              ),
            },
            {
              label: 'Collections & Menus',
              background: '#ffefec',
              icon: (
                <svg viewBox="0 0 52 52" aria-hidden="true">
                  <circle cx="26" cy="26" r="9" />
                  <circle cx="7" cy="7" r="4" />
                  <circle cx="43" cy="9" r="6" />
                  <circle cx="9" cy="43" r="6" />
                  <circle cx="45" cy="42" r="4" />
                  <circle cx="26" cy="23" r="3" />
                  <path d="M21 33c1-7 9-7 10 0M10 10l10 10M38 13l-6 7M20 33l-7 6M33 32l9 8M11 7h26M7 11l1 26M43 15l2 23M15 43l26-1" />
                </svg>
              ),
            },
            {
              label: 'SEO Titles & Meta',
              background: '#eef7f3',
              icon: (
                <svg viewBox="0 0 52 52" aria-hidden="true">
                  <circle cx="21" cy="21" r="17" />
                  <circle cx="21" cy="21" r="11" />
                  <path d="M15 21l4 4 8-9M33 34l3-3 13 13-4 5z" />
                </svg>
              ),
            },
            {
              label: 'URLs & Redirects',
              background: '#f9f6ef',
              icon: (
                <svg viewBox="0 0 52 52" aria-hidden="true">
                  <path d="M22 30l10-10M23 14l6-6c9-8 23 6 15 15l-8 8c-4 4-10 4-14 0M29 38l-6 6C14 52 0 38 8 29l8-8c4-4 10-4 14 0" />
                </svg>
              ),
            },
            {
              label: 'Orders & Invoices',
              background: '#f9f6ef',
              icon: (
                <svg viewBox="0 0 52 52" aria-hidden="true">
                  <path d="M26 12C19 6 10 6 3 9v33c7-3 16-3 23 3 7-6 16-6 23-3V9c-7-3-16-3-23 3zv33" />
                </svg>
              ),
            },
            {
              label: 'CMS Pages & Blogs',
              background: '#eef7f3',
              icon: (
                <svg viewBox="0 0 52 52" aria-hidden="true">
                  <path d="M17 7H9v42h34V7h-8M18 4h16v8H18zM15 20l2 2 4-4M26 21h11M15 29l2 2 4-4M26 30h11M15 38l2 2 4-4M26 39h11" />
                </svg>
              ),
            },
            {
              label: 'Customer Data',
              background: '#ffefec',
              icon: (
                <svg viewBox="0 0 52 52" aria-hidden="true">
                  <circle cx="26" cy="16" r="9" />
                  <circle cx="10" cy="22" r="6" />
                  <circle cx="42" cy="22" r="6" />
                  <path d="M13 44v-5c0-15 26-15 26 0v5zM13 33C7 30 2 34 2 41h11M39 33c6-3 11 1 11 8H39" />
                </svg>
              ),
            },
            {
              label: 'Storefront Design',
              background: '#f6f7fd',
              icon: (
                <svg viewBox="0 0 52 52" aria-hidden="true">
                  <rect x="6" y="6" width="16" height="23" rx="3" />
                  <rect x="30" y="6" width="16" height="13" rx="3" />
                  <rect x="6" y="36" width="16" height="11" rx="3" />
                  <rect x="30" y="26" width="16" height="21" rx="3" />
                </svg>
              ),
            },
            {
              label: 'Custom Integrations',
              background: '#fdfeff',
              icon: (
                <svg viewBox="0 0 52 52" aria-hidden="true">
                  <circle cx="26" cy="26" r="8" />
                  <path d="M22 4h8l1 6 5 2 5-3 6 6-3 5 2 5 6 1v8l-6 1-2 5 3 5-6 6-5-3-5 2-1 6h-8l-1-6-5-2-5 3-6-6 3-5-2-5-6-1v-8l6-1 2-5-3-5 6-6 5 3 5-2z" />
                </svg>
              ),
            },
          ]}
        />

        <div className="bg-[#f3f4f6] [&>section]:!bg-[#f3f4f6]">
          <FaqSection section={FAQ_SECTION} />
        </div>
      </main>
      <WalstarFooter footer={data?.footer} siteSetting={data?.siteSetting} />
    </>
  );
}

export default function MagentoToShopifyMigrationPage() {
  return (
    <Suspense fallback={<PageLoadingSkeleton />}>
      <MagentoToShopifyContent />
    </Suspense>
  );
}

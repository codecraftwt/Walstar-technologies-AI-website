import { buildStrapiMetadata } from '@/lib/seo';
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
import { getLandingData, getResolvedPageBySlug, getStrapiMediaUrl } from '@/lib/strapi';
import type {
  FaqSectionData,
  HeroSection,
  PartnerStripSection,
  SvcApproachGridSection,
  SvcBenefitsSection,
  SvcCapabilitiesSection,
  WhatWeMigrateSection,
} from '@/types/strapi';

export async function generateMetadata(): Promise<Metadata> {
  const pageRes = await getResolvedPageBySlug('bigcommerce-to-shopify');
  return buildStrapiMetadata(pageRes.data?.page?.seo, {
  title: 'BigCommerce to Shopify Migration | Walstar Technologies',
  description:
    'Get a Secure, SEO-Safe, and Zero-Downtime BigCommerce to Shopify Migration Handled by Experienced eCommerce Experts.',
});
}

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
    label: 'Faster Website Performance',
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
  headlinePrefix: 'BigCommerce to Shopify Migration',
  description:
    'Get a Secure, SEO-Safe, and Zero-Downtime BigCommerce to Shopify Migration Handled by Experienced Shopify Migration Experts.',
};

const CAPABILITIES_SECTION: SvcCapabilitiesSection = {
  id: 1,
  __component: 'sections.svc-capabilities',
  pill: 'CHALLENGES',
  headingPrefix: 'Why Businesses',
  headingSerif: 'Leave BigCommerce',
  description:
    'Helping businesses migrate from BigCommerce to Shopify with minimal downtime and complete Data Security.',
  gridColumns: 'cols_3',
  showCardCta: false,
  capabilityItems: [
    {
      id: 1,
      title: 'Complex Store Management',
      description:
        'BigCommerce offers strong built-in functionality, but managing advanced customizations and configurations can become complex as stores grow.',
      icon: 'settings',
    },
    {
      id: 2,
      title: 'Scalability Challenges',
      description:
        'Growing ecommerce brands often need a platform that can scale more efficiently with expanding product catalogs, traffic, and operational workflows.',
      icon: 'wallet',
    },
    {
      id: 3,
      title: 'SEO & Performance Optimization Needs',
      description:
        'Businesses often move to Shopify for faster storefront performance, streamlined checkout experiences, and easier optimization for conversions and SEO.',
      icon: 'search',
    },
    {
      id: 4,
      title: 'Limited App Ecosystem',
      description:
        'Compared to Shopify, BigCommerce offers a smaller app marketplace and fewer plug-and-play integrations for marketing, automation, and growth.',
      icon: 'megaphone',
    },
    {
      id: 5,
      title: 'Customization Limitations',
      description:
        'Advanced design changes and custom ecommerce experiences may require additional development effort and technical maintenance.',
      icon: 'layers',
    },
    {
      id: 6,
      title: 'Ongoing Maintenance & Operational Complexity',
      description:
        'Managing integrations, custom features, and long-term maintenance often becomes resource-intensive without a streamlined commerce ecosystem.',
      icon: 'headphones',
    },
  ],
};

const PROCESS_BENEFITS_SECTION: SvcBenefitsSection = {
  id: 1,
  __component: 'sections.svc-benefits',
  pill: 'Our Process',
  headingPrefix: 'Migrate from',
  headingSerif: 'BigCommerce to Shopify',
  benefitItems: [
    {
      id: 1,
      title: '1. Discovery & Migration Assessment',
      description:
        'We analyze your existing BigCommerce store structure including products, catalogs, customer data, integrations, SEO setup, and business workflows.\n• Full BigCommerce store architecture audit\n• Product catalog, variants & category analysis\n• Customer database and order history review\n• Theme, customization & storefront assessment\n• App ecosystem and integration mapping\n• SEO structure, URLs & ranking analysis',
      icon: 'search',
    },
    {
      id: 2,
      title: '2. Shopify Store Architecture Planning',
      description:
        'We design your Shopify store structure based on your BigCommerce workflows, customer journey, and scalable ecommerce operations.\n• Product catalog and collection architecture planning\n• Product options, variants & attribute mapping\n• Store navigation and customer journey optimization\n• Shopify theme structure and storefront planning\n• Hosting, scalability & performance recommendations',
      icon: 'layers',
    },
    {
      id: 3,
      title: '3. Structured Ecommerce Data Migration',
      description:
        'We securely transfer your BigCommerce store data to Shopify with precision, ensuring accuracy, consistency, and zero data loss.\n• Product data audit and validation checks\n• Catalog and media (images) migration with optimization\n• Customer profiles and order history transfer\n• URL redirection setup for all key pages\n• SEO metadata and structured data preservation',
      icon: 'database',
    },
    {
      id: 4,
      title: '4. Shopify Integration Setup & Quality Assurance',
      description:
        'We configure and validate all Shopify integrations while ensuring smooth performance, secure operations, and flawless user experience before launch.\n• End-to-end Shopify integration testing\n• Performance benchmarking and optimization checks\n• Checkout flow and customer journey validation\n• App and third-party tool compatibility testing\n• Security checks and mobile responsiveness review',
      icon: 'shield',
    },
    {
      id: 5,
      title: '5. Shopify Store Launch & Post-Migration Support',
      description:
        'We ensure a smooth Shopify launch with careful monitoring, validation, and ongoing support to maintain uninterrupted business operations.\n• Seamless zero-downtime store deployment\n• Post-launch performance monitoring and fixes\n• Checkout, payment & order flow validation\n• Complete Shopify documentation handover\n• Dedicated post-migration support and assistance',
      icon: 'rocket',
    },
  ],
};

const COMPARISON_CARDS: MigrationComparisonCard[] = [
  {
    id: 'seo-stability',
    problemIcon: 'database',
    problemTitle: 'SEO Stability',
    problemDescription:
      'Years of organic rankings can be impacted if redirects and SEO elements are not properly handled during migration.',
    solutionIcon: 'shield',
    solutionTitle: 'How We Protect SEO Performance',
    solutionDescription:
      'We carefully preserve URLs, implement 301 redirects, migrate metadata, and validate search visibility to ensure strong SEO continuity after moving to Shopify.',
  },
  {
    id: 'data-accuracy',
    problemIcon: 'content',
    problemTitle: 'Product & Data Accuracy',
    problemDescription:
      'BigCommerce stores often include complex catalogs, customer records, integrations, and order histories that require precise handling during migration.',
    solutionIcon: 'shield',
    solutionTitle: 'How We Protect Data Integrity',
    solutionDescription:
      'We accurately transfer products, variants, customers, orders, and store data while validating everything against the original BigCommerce setup before launch.',
  },
  {
    id: 'operational-simplicity',
    problemIcon: 'team',
    problemTitle: 'Operational Simplicity',
    problemDescription:
      'BigCommerce can involve layered configurations, app dependencies, and technical maintenance for ongoing store operations.',
    solutionIcon: 'shield',
    solutionTitle: 'How We Simplify Store Management',
    solutionDescription:
      'Shopify provides a clean, intuitive dashboard that simplifies product management, order handling, and store operations without technical complexity.',
  },
];

const COMPARISON_TABLE_ROWS: ComparisonTableRow[] = [
  {
    feature: 'Store Management',
    leftValue:
      'BigCommerce offers strong built-in tools, but advanced customization often requires technical configuration.',
    rightValue:
      'Shopify provides an intuitive interface that simplifies product, order, and content management for all users.',
  },
  {
    feature: 'Maintenance & Hosting',
    leftValue:
      'BigCommerce includes managed hosting, but updates and configurations may still require platform-level adjustments.',
    rightValue:
      'It delivers fully managed hosting with automatic updates, security patches, and zero server maintenance.',
  },
  {
    feature: 'Performance & Speed',
    leftValue: 'Performance depends on theme optimization and app usage.',
    rightValue:
      'Shopify ensures consistently fast performance with globally optimized infrastructure.',
  },
  {
    feature: 'Design & Customization',
    leftValue:
      'BigCommerce offers flexible themes but deeper customization can require developer involvement.',
    rightValue:
      'Shopify provides highly customizable themes with easy drag-and-drop editing options.',
  },
  {
    feature: 'App & Integration Ecosystem',
    leftValue:
      'BigCommerce has a smaller app ecosystem with some integrations requiring custom setup.',
    rightValue:
      'Shopify offers a vast app marketplace with easy plug-and-play integrations.',
  },
  {
    feature: 'Scalability & Growth',
    leftValue:
      'BigCommerce scales well but may require technical tuning for high-growth stores.',
    rightValue:
      'Shopify scales effortlessly with traffic growth and expanding product catalogs.',
  },
  {
    feature: 'Security & Compliance',
    leftValue:
      'BigCommerce provides built-in security and PCI compliance with platform controls.',
    rightValue:
      'Shopify includes enterprise-grade security, SSL, and PCI-compliant infrastructure by default.',
  },
  {
    feature: 'Cost Efficiency',
    leftValue:
      'BigCommerce may involve additional costs for apps, custom development, and scaling needs.',
    rightValue:
      'Shopify reduces overall operational costs with an all-in-one managed solution.',
  },
];

const APPROACH_GRID_SECTION: SvcApproachGridSection = {
  id: 1,
  __component: 'sections.svc-approach-grid',
  pill: 'BENEFITS',
  headingPrefix: 'The Business Benefits of Moving from',
  headingSerif: 'BigCommerce to Shopify',
  description:
    'Own the Platform, Shape the Roadmap, and Publish Content Without Relying on Developers.',
  cards: [
    {
      id: 1,
      title: 'Fully Managed Ecommerce Platform',
      description:
        'Shopify takes care of hosting, security and uptime so you can focus entirely on growing your business.',
      icon: 'gauge',
    },
    {
      id: 2,
      title: 'Easier Store Management',
      description:
        'Easily manage products, orders, pricing, content & inventory from a clean & intuitive admin panel.',
      icon: 'edit',
    },
    {
      id: 3,
      title: 'Flexible App Ecosystem',
      description:
        'Extend your store functionality with thousands of apps for marketing, shipping, analytics, CRM, and automation.',
      icon: 'plug',
    },
    {
      id: 4,
      title: 'Better Conversion Experience',
      description:
        'Fast-loading pages, mobile-first design & streamlined checkout experience help improve conversions & boost sales.',
      icon: 'key',
    },
  ],
};

const FAQ_SECTION: Parameters<typeof FaqSection>[0]['section'] = {
  id: 1,
  __component: 'sections.faq-section',
  items: [
    {
      id: 1,
      question: '1. Do you provide custom Shopify development?',
      answer:
        'Yes, we develop fully customized Shopify stores based on your business requirements.',
    },
    {
      id: 2,
      question: '2. Can you redesign my existing Shopify store?',
      answer:
        'Yes, we can redesign and modernize your existing Shopify storefront to improve UX, mobile responsiveness, speed, and conversion rates.',
    },
    {
      id: 3,
      question: '3. Do you support Shopify app integrations?',
      answer:
        'Yes, we integrate and configure Shopify apps for marketing, shipping, ERP, CRM, payments, subscriptions, and analytics.',
    },
    {
      id: 4,
      question: '4. Is Shopify good for SEO?',
      answer:
        'Yes, Shopify includes strong SEO fundamentals, fast global hosting, clean site structure, and full support for metadata and 301 redirects.',
    },
    {
      id: 5,
      question: '5. Do you provide ongoing Shopify support?',
      answer:
        'Yes, we offer dedicated post-migration support, performance monitoring, maintenance, and continuous store enhancements.',
    },
  ],
};

async function BigcommerceToShopifyContent() {
  const [{ data }, pageRes] = await Promise.all([
    getLandingData(),
    getResolvedPageBySlug('bigcommerce-to-shopify'),
  ]);
  const sections = pageRes.data?.page?.sections ?? [];
  const whatWeMigrateFromStrapi = sections.find(
    (s): s is WhatWeMigrateSection => s.__component === 'sections.what-we-migrate'
  );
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
  const auditFromStrapi = (
    sections as Array<{
      __component?: string;
      image?: { url?: string | null; alternativeText?: string | null } | null;
    }>
  ).find((s) => s.__component === 'sections.migration-audit');
  const faqFromStrapi = sections.find(
    (s): s is FaqSectionData => s.__component === 'sections.faq-section'
  );
  const partnerStripFromStrapi = sections.find(
    (s): s is PartnerStripSection => s.__component === 'sections.partner-strip'
  );
  const introFromStrapi = (sections as Array<Record<string, any>>).find(
    (s) => s.__component === 'sections.migration-intro'
  );
  const comparisonFromStrapi = (sections as Array<Record<string, any>>).find(
    (s) => s.__component === 'sections.migration-comparison'
  );
  const resultsFromStrapi = (sections as Array<Record<string, any>>).find(
    (s) => s.__component === 'sections.migration-results'
  );
  const comparisonTableFromStrapi = (sections as Array<Record<string, any>>).find(
    (s) => s.__component === 'sections.comparison-table'
  );
  const statsFromStrapi = (sections as Array<Record<string, any>>).find(
    (s) => s.__component === 'sections.migration-stats'
  );

  return (
    <>
      <WalstarTopbar siteSetting={data.siteSetting} />
      <HeroBlock
        section={heroFromStrapi ?? HERO_SECTION}
        navbar={data.navbar ?? data.page?.navbar}
        siteSetting={data.siteSetting}
        includeNavbar={true}
        currentPath="/bigcommerce-to-shopify"
        pageType="product"
        services={data?.services}
        products={data?.products}
      />
      <main>
        <MigrationIntro
          badgeText={introFromStrapi?.badgeText || "Migrate From BigCommerce to Shopify With Zero Downtime & SEO Protection"}
          title={
            <>
              Upgrade your
              <br />
              <em>BigCommerce Website to
              <br />
              Shopify</em> for Better
              <br />
              Performance and Security
            </>
          }
          description={
            <>
              Get a Secure, SEO-Safe, and Zero-Downtime BigCommerce to Shopify
              <br />
              Migration Handled by Experienced Shopify Migration Experts.
            </>
          }
          features={MIGRATION_FEATURES}
          rightSlot={
            <MigrationEnquiryForm
              title="BigCommerce To Shopify Migration"
              submitLabel="Get Free Migration Estimate"
            />
          }
        />

        <MigrationPartnerStrip section={partnerStripFromStrapi ?? PARTNER_STRIP_SECTION} />

        <MigrationAudit
          imageSrc={getStrapiMediaUrl(auditFromStrapi?.image?.url) ?? undefined}
          imageAlt={auditFromStrapi?.image?.alternativeText ?? undefined}
          badgeText="Free Shopify Migration Audit"
          title={
            <>
              Let’s Get Started with a <em>Free Consultation</em>
            </>
          }
          description="Share your project details with us, and our experts will contact you to discuss the best migration strategy for your business."
          subtitle="Why Businesses Trust Walstar for Website Migration"
          items={[
            '500+ Projects Delivered',
            '8+ Years Web Development Experience',
            'SEO-Safe Migration Process',
            'Dedicated Migration Expert',
            'Post-Migration Support Included',
          ]}
          ctaLabel="Request Free Shopify Migration Audit"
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
          sections={sections}
          badgeText="Don’t Let a Poor Migration Affect Your Business"
          title={
            <>
              Moving from BigCommerce to Shopify <em>is a Smarter Growth Decision.</em>
            </>
          }
          intro="We don’t just migrate BigCommerce websites we modernize them with AI-ready ecommerce architecture, faster performance, better SEO, and scalable Shopify systems."
          cards={COMPARISON_CARDS}
        />

        <MigrationResults
          badgeText="Growing Ecommerce Brand Migrates from"
          title={
            <>
              BigCommerce to Shopify with <em>Improved Store Performance</em>
            </>
          }
          quote="“Switching from BigCommerce to Shopify made our store easier to manage, improved overall performance, and gave us a more flexible platform to scale our online business.”"
          authorName="Michael R."
          authorRole="Client"
          highlights={[
            'Performance score improved from 51 to 96',
            'Noticeably faster mobile shopping experience',
            'Simplified store management and reduced complexity',
            'Higher checkout completion rate',
            'SEO rankings preserved after migration',
            'Smooth migration with zero order disruption',
          ]}
          metrics={[
            { label: 'Performance Score', source: 'PageSpeed Insights' },
            { label: 'Core Web Vitals', source: 'PageSpeed Insights' },
          ]}
          beforeLabel="Before"
          beforePlatform="BigCommerce"
          beforeScore={51}
          beforeStatus="✕ Failed"
          afterLabel="After"
          afterPlatform="Shopify"
          afterScore={96}
          afterStatus="✓ Passed"
        />

        <ComparisonTableblock
          badgeText="Comparison"
          title={
            <>
              Rebuilding your Website on BigCommerce again?
            </>
          }
          intro="Switch from BigCommerce to Shopify for Better Flexibility & Growth"
          leftColumnLabel="Continue with BigCommerce"
          rightColumnLabel="Migrate to Shopify"
          rows={COMPARISON_TABLE_ROWS}
        />

        <MigrationStats
          title={
            <>
              Why Businesses Trust Walstar Technologies for <em>Website Migration</em>
            </>
          }
          stats={[
            { value: '500+', label: 'Websites Delivered' },
            { value: '8+', label: 'Years Web Of Development Experience' },
            { value: '450+', label: 'Global Clients' },
            { value: '140+', label: 'IT Network' },
          ]}
        />

        <ApproachGridSection section={approachFromStrapi ?? APPROACH_GRID_SECTION} />

        <WhatWeMigrate
          section={whatWeMigrateFromStrapi}
          badgeText="What We Migrate"
          title={
            <>
              What We Safely Migrate from <em>BigCommerce to Shopify</em>
            </>
          }
          intro="We preserve your content, design structure, and SEO elements to make your migration stress-free and reliable."
          items={[
            {
              label: 'Products & Categories',
              background: '#f6f7fd',
              icon: (
                <svg viewBox="0 0 52 52" aria-hidden="true">
                  <path d="M10 4h23l9 9v35H10zM33 4v9h9M16 12h11M16 19h20M16 25h20M16 31h20M16 37h20M16 42h13" />
                </svg>
              ),
            },
            {
              label: 'Product Images & Media',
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
              label: 'Menus & Navigation',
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
              label: 'SEO Titles',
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
              label: 'Blog Content',
              background: '#f9f6ef',
              icon: (
                <svg viewBox="0 0 52 52" aria-hidden="true">
                  <path d="M26 12C19 6 10 6 3 9v33c7-3 16-3 23 3 7-6 16-6 23-3V9c-7-3-16-3-23 3zv33" />
                </svg>
              ),
            },
            {
              label: 'Contact Forms',
              background: '#eef7f3',
              icon: (
                <svg viewBox="0 0 52 52" aria-hidden="true">
                  <path d="M17 7H9v42h34V7h-8M18 4h16v8H18zM15 20l2 2 4-4M26 21h11M15 29l2 2 4-4M26 30h11M15 38l2 2 4-4M26 39h11" />
                </svg>
              ),
            },
            {
              label: 'Customer Accounts',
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
              label: 'Order History',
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
              label: 'Custom Store Features',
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
          <FaqSection section={faqFromStrapi ?? FAQ_SECTION} />
        </div>
      </main>
      <WalstarFooter footer={data?.footer} siteSetting={data?.siteSetting} />
    </>
  );
}

export default function BigcommerceToShopifyMigrationPage() {
  return (
    <Suspense fallback={<PageLoadingSkeleton />}>
      <BigcommerceToShopifyContent />
    </Suspense>
  );
}

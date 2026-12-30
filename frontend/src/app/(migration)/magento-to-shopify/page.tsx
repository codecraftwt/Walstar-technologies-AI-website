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
  const pageRes = await getResolvedPageBySlug('magento-to-shopify');
  return buildStrapiMetadata(pageRes.data?.page?.seo, {
  title: 'Magento to Shopify Migration | Walstar Technologies',
  description:
    'Get a Secure, SEO-Safe, and Zero-Downtime Magento-to-Shopify Migration Handled by Experienced Shopify Experts.',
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
    label: 'Faster Store Performance',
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
    { id: 1, name: 'Shopify' },
    { id: 2, name: 'BigCommerce' },
    { id: 3, name: 'Blacksmith' },
    { id: 4, name: 'Zoho Partners' },
    { id: 5, name: 'Certified' },
    { id: 6, name: 'Razorpay' },
  ],
};

const HERO_SECTION: HeroSection = {
  id: 1,
  __component: 'sections.hero',
  variant: 'compact',
  chip: 'Migration Services',
  headlinePrefix: 'Magento to Shopify Migration',
  description:
    'Get a Secure, SEO-Safe, and Zero-Downtime Magento-to-Shopify Migration Handled by Experienced Shopify Experts.',
};

const CAPABILITIES_SECTION: SvcCapabilitiesSection = {
  id: 1,
  __component: 'sections.svc-capabilities',
  pill: 'CHALLENGES',
  headingPrefix: 'Why Businesses',
  headingSerif: 'Leave Magento',
  description:
    'Helping businesses migrate from Magento to Shopify with minimal downtime and complete Data Security.',
  gridColumns: 'cols_3',
  showCardCta: false,
  capabilityItems: [
    {
      id: 1,
      title: 'Performance & Speed Challenges',
      description:
        'Large Magento stores may require extensive optimization and infrastructure management to maintain fast loading speeds and stable performance.',
      icon: 'search',
    },
    {
      id: 2,
      title: 'Expensive Maintenance Costs',
      description:
        'Magento development, hosting, security updates, and extension maintenance can significantly increase long-term ecommerce operational costs.',
      icon: 'wallet',
    },
    {
      id: 3,
      title: 'Complicated Upgrade Process',
      description:
        'Magento version upgrades and extension compatibility issues can create redevelopment challenges, downtime risks, and additional maintenance overhead.',
      icon: 'settings',
    },
    {
      id: 4,
      title: 'Complex Store Management',
      description:
        'Managing Magento stores often requires ongoing technical expertise, server management, and developer support, making daily operations more complex for growing businesses.',
      icon: 'megaphone',
    },
    {
      id: 5,
      title: 'Scalability & Operational Complexity',
      description:
        'As product catalogs, integrations, and traffic grow, Magento stores can become more resource-intensive to manage and scale efficiently.',
      icon: 'layers',
    },
    {
      id: 6,
      title: 'Limited Operational Simplicity',
      description:
        'Magento’s technical complexity can slow down everyday store management tasks for marketing, sales, and operations teams.',
      icon: 'headphones',
    },
  ],
};

const PROCESS_BENEFITS_SECTION: SvcBenefitsSection = {
  id: 1,
  __component: 'sections.svc-benefits',
  pill: 'Our Process',
  headingPrefix: 'Migrate from',
  headingSerif: 'Magento to Shopify',
  benefitItems: [
    {
      id: 1,
      title: '1. Discovery & Migration Assessment',
      description:
        'We analyze your existing Magento store architecture including products, customer data, integrations, custom features, SEO structure, and operational workflows.\n\n• Complete Magento store audit\n• Product catalog & category structure review\n• Customer and order database assessment\n• Third-party integrations evaluation\n• SEO & URL mapping audit\n• Migration risk assessment & planning\n• Delivery roadmap with timeline estimation',
      icon: 'search',
    },
    {
      id: 2,
      title: '2. Shopify Store Architecture Planning',
      description:
        'We structure your Shopify store around your ecommerce workflows, customer experience, and operational goals. Magento product structures, categories, attributes, and customer data are carefully rebuilt within Shopify’s ecosystem to create a scalable and easy-to-manage storefront.\n\n• Product catalog and collection architecture planning\n• Shopify product variants and attribute mapping\n• Navigation structure and customer journey optimization\n• Shopify theme architecture and storefront strategy\n• Shopify hosting, scalability, and performance recommendations',
      icon: 'layers',
    },
    {
      id: 3,
      title: '3. Structured Ecommerce Data Migration',
      description:
        'Every product, customer record, order, and media asset is migrated with precision — not through unreliable bulk imports. Automated migration scripts handle scale efficiently, while every product detail, image, customer account, and SEO element is validated against the original Magento store before launch.\n\n• Product-level data verification and validation reports\n• Product image migration with duplicate asset cleanup\n• Customer, order, and collection relationship mapping\n• Complete redirect mapping for existing Magento URLs\n• SEO metadata preservation and structured data migration',
      icon: 'database',
    },
    {
      id: 4,
      title: '4. Shopify Integration Setup & Quality Assurance',
      description:
        'Every ecommerce integration — payment gateways, shipping providers, CRM systems, analytics tools, marketing automation, and third-party apps — is carefully rebuilt and tested inside Shopify. Your internal team validates real operational workflows before the new store goes live.\n\n• End-to-end Shopify integration testing reports\n• Store performance benchmarking against your current Magento setup\n• Checkout, cart, and customer workflow validation\n• App compatibility and third-party service testing\n• Security, compliance, and mobile responsiveness review',
      icon: 'shield',
    },
    {
      id: 5,
      title: '5. Shopify Store Launch & Post-Migration Support',
      description:
        'Your new Shopify store is launched alongside your live Magento environment to minimize disruption and ensure a smooth transition. Launch includes rollback protection, active monitoring, and dedicated post-launch support to keep your ecommerce operations running without interruption.\n\n• Zero-downtime Shopify deployment with rollback readiness\n• Post-launch monitoring and store performance optimization\n• Checkout, payment, and order workflow validation\n• Complete Shopify store documentation handoff\n• Dedicated post-migration support',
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
      'Years of organic rankings can disappear without proper redirect planning and URL mapping.',
    solutionIcon: 'shield',
    solutionTitle: 'How We Protect SEO Performance',
    solutionDescription:
      'We map every important URL, preserve metadata, test redirects, and perform full SEO validation before the final launch.',
  },
  {
    id: 'product-data-accuracy',
    problemIcon: 'content',
    problemTitle: 'Product & Data Accuracy',
    problemDescription:
      'Magento stores often contain complex product structures, attributes, and customer records that can break during migration.',
    solutionIcon: 'shield',
    solutionTitle: 'How We Protect Data Integrity',
    solutionDescription:
      'We validate products, variants, collections, customer records, and order history against the original Magento source before launch.',
  },
  {
    id: 'operational-simplicity',
    problemIcon: 'team',
    problemTitle: 'Operational Simplicity',
    problemDescription:
      'Magento often requires ongoing developer support for updates and management.',
    solutionIcon: 'shield',
    solutionTitle: 'How We Simplify Store Management',
    solutionDescription:
      'Shopify provides an easy-to-manage admin interface that allows your team to manage products, orders, and content without technical dependency.',
  },
];

const COMPARISON_TABLE_ROWS: ComparisonTableRow[] = [
  {
    feature: 'Store Management',
    leftValue: 'Managing products, updates, and configurations often requires technical expertise.',
    rightValue: 'Shopify provides a simple and user-friendly dashboard for easy store management.',
  },
  {
    feature: 'Maintenance & Hosting',
    leftValue: 'Magento requires ongoing server management, maintenance, and security monitoring.',
    rightValue: 'Shopify offers fully managed hosting, security, and automatic updates.',
  },
  {
    feature: 'Performance & Speed',
    leftValue: 'Website speed optimization can require additional development and server resources.',
    rightValue: 'Shopify delivers fast-loading storefronts with optimized cloud infrastructure.',
  },
  {
    feature: 'Design & Customization',
    leftValue: 'Theme customization may involve complex coding and higher development costs.',
    rightValue: 'Shopify offers flexible themes and drag-and-drop customization options.',
  },
  {
    feature: 'App & Integration Ecosystem',
    leftValue: 'Integrations and extensions can become expensive and difficult to maintain.',
    rightValue: 'Shopify has a large app marketplace for seamless business integrations.',
  },
  {
    feature: 'Scalability & Growth',
    leftValue: 'Scaling Magento stores may require advanced infrastructure upgrades.',
    rightValue: 'Shopify scales easily with growing business needs and traffic demands.',
  },
  {
    feature: 'Security & Compliance',
    leftValue: 'Security patches and PCI compliance require manual management.',
    rightValue: 'Shopify includes built-in security and PCI compliance support.',
  },
  {
    feature: 'Cost Efficiency',
    leftValue: 'Development, hosting, and maintenance costs can increase significantly over time.',
    rightValue: 'Shopify reduces operational costs with simplified management and support.',
  },
];

const APPROACH_GRID_SECTION: SvcApproachGridSection = {
  id: 1,
  __component: 'sections.svc-approach-grid',
  pill: 'BENEFITS',
  headingPrefix: 'The Business Benefits of',
  headingSerif: 'Shopify',
  description:
    'Own the Platform, Shape the Roadmap, and Publish Content Without Relying on Developers.',
  cards: [
    {
      id: 1,
      title: 'Fully Managed Ecommerce Platform',
      description:
        'No server management or hosting headaches. Shopify handles security, uptime, and platform reliability.',
      icon: 'key',
    },
    {
      id: 2,
      title: 'Easier Store Management',
      description:
        'Manage products, orders, discounts, pages, and inventory from one simple dashboard.',
      icon: 'edit',
    },
    {
      id: 3,
      title: 'Flexible App Ecosystem',
      description:
        'Integrate marketing, CRM, shipping, analytics, and automation tools using Shopify’s extensive app marketplace.',
      icon: 'plug',
    },
    {
      id: 4,
      title: 'Better Conversion Experience',
      description:
        'Optimized checkout experience, fast mobile performance, and modern storefront capabilities help increase revenue.',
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
      question: '1. Do you provide custom Shopify development?',
      answer: 'Yes, we develop fully customized Shopify stores based on your business requirements.',
    },
    {
      id: 2,
      question: '2. Can you redesign my existing Shopify store?',
      answer:
        'Yes. We can refresh your existing Shopify storefront with modern, fast-loading Online Store 2.0 sections tailored to your brand.',
    },
    {
      id: 3,
      question: '3. Do you support Shopify app integrations?',
      answer:
        'Yes. We integrate payment gateways, shipping providers, ERP/CRM systems, and marketing automation apps cleanly.',
    },
    {
      id: 4,
      question: '4. Is Shopify good for SEO?',
      answer:
        'Yes. With clean URL structures, metadata preservation, structured data, and 301 redirects, Shopify provides strong SEO performance.',
    },
    {
      id: 5,
      question: '5. Do you provide ongoing Shopify support?',
      answer:
        'Yes. We offer dedicated post-migration support, performance monitoring, and ongoing store maintenance.',
    },
  ],
};

async function MagentoToShopifyContent() {
  const [{ data }, pageRes] = await Promise.all([
    getLandingData(),
    getResolvedPageBySlug('magento-to-shopify'),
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
        currentPath="/magento-to-shopify"
        pageType="product"
        services={data?.services}
        products={data?.products}
      />
      <main>
        <MigrationIntro
          badgeText={introFromStrapi?.badgeText || "Magento to Shopify Migration Service"}
          title={
            <>
              Migrate your <em>Magento Store to Shopify</em> without Data Loss. Scale Faster with Shopify.
            </>
          }
          description="Get a Secure, SEO-Safe, and Zero-Downtime Magento-to-Shopify Migration Handled by Experienced Shopify Experts."
          features={MIGRATION_FEATURES}
          rightSlot={
            <MigrationEnquiryForm
              title="Magento To Shopify Migration"
              submitLabel="Get Free Migration Estimate"
            />
          }
        />

        <MigrationPartnerStrip section={partnerStripFromStrapi ?? PARTNER_STRIP_SECTION} />

        <MigrationAudit
          imageSrc={getStrapiMediaUrl(auditFromStrapi?.image?.url) ?? undefined}
          imageAlt={auditFromStrapi?.image?.alternativeText ?? undefined}
          badgeText="Free Magento Migration Audit"
          title={
            <>
              Let’s Plan Your <em>Shopify Migration</em>
            </>
          }
          description="Share your Magento store details with our migration experts. We’ll analyze your current setup and recommend the safest, most scalable migration strategy for your business."
          subtitle="Why Businesses Trust Walstar for Website Migration"
          items={[
            '500+ Ecommerce Projects Delivered',
            '8+ Years Ecommerce Development Experience',
            'SEO-Safe Migration Process',
            'Dedicated Shopify Migration Experts',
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
          sections={sections}
          badgeText="Don’t Let a Failed Migration Undermine It."
          title={
            <>
              Moving Away from Magento is <em>the Smart Move.</em>
            </>
          }
          intro="In Most Magento Migrations, The Same Three Problems Appear Repeatedly. Here’s How We Solve Them."
          cards={COMPARISON_CARDS}
        />

        <MigrationResults
          badgeText="Enterprise Logistics Platform Migrates From"
          title={
            <>
              Magento to Shopify with <em>Major Performance Improvements</em>
            </>
          }
          quote="“Moving from Magento to Shopify Plus helped us Simplify operations, Improve Performance, and Scale our Ecommerce Business Faster.”"
          authorName="Walter M."
          authorRole="Client"
          highlights={[
            'Performance score improved from 52 to 95',
            'Faster mobile shopping experience',
            'Reduced maintenance and hosting costs',
            'Improved checkout conversion rate',
            'Existing SEO rankings successfully retained',
            'Migration completed with zero order disruption',
          ]}
          metrics={[
            { label: 'Performance Score', source: 'PageSpeed Insights' },
            { label: 'Core Web Vitals', source: 'PageSpeed Insights' },
          ]}
          beforeLabel="Before"
          beforePlatform="Magento"
          beforeScore={52}
          beforeStatus="✕ Failed"
          afterLabel="After"
          afterPlatform="Shopify"
          afterScore={95}
          afterStatus="✓ Passed"
        />

        <ComparisonTableblock
          badgeText="Comparison"
          title={
            <>
              Rebuilding on Magento again? <em>There’s a Better Alternative.</em>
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
              Why Businesses Trust Us for <em>Website Migration</em>
            </>
          }
          stats={[
            { value: '500+', label: 'Websites Delivered' },
            { value: '8+', label: 'Years Of Web Development Experience' },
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
              What We Safely Migrate from <em>Magento to Shopify</em>
            </>
          }
          intro="We preserve your content, design structure, and SEO elements to make your migration stress-free and reliable."
          items={[
            { label: 'Products & Categories', background: '#f6f7fd' },
            { label: 'Product Images & Media', background: '#fdfeff' },
            { label: 'Menus & Navigation', background: '#ffefec' },
            { label: 'SEO Titles', background: '#eef7f3' },
            { label: 'URLs & Redirects', background: '#f9f6ef' },
            { label: 'Blog Content', background: '#f9f6ef' },
            { label: 'Contact Forms', background: '#eef7f3' },
            { label: 'Customer Accounts', background: '#ffefec' },
            { label: 'Order History', background: '#f6f7fd' },
            { label: 'Custom Store Features', background: '#fdfeff' },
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

export default function MagentoToShopifyMigrationPage() {
  return (
    <Suspense fallback={<PageLoadingSkeleton />}>
      <MagentoToShopifyContent />
    </Suspense>
  );
}

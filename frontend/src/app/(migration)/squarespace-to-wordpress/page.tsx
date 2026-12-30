import { buildStrapiMetadata } from '@/lib/seo';
import type { Metadata } from 'next';
import { connection } from 'next/server';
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
  const pageRes = await getResolvedPageBySlug('squarespace-to-wordpress');
  return buildStrapiMetadata(pageRes.data?.page?.seo, {
  title: 'Squarespace to WordPress Migration | Walstar Technologies',
  description:
    'Get a Secure, SEO-Safe, and Zero-Downtime Squarespace-to-WordPress Migration Handled by Experienced WordPress Experts.',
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
  headlinePrefix: 'Squarespace to WordPress Migration',
  description:
    'Get a Secure, SEO-Safe, and Zero-Downtime Squarespace-to-WordPress Migration Handled by Experienced WordPress Experts.',
};

const CAPABILITIES_SECTION: SvcCapabilitiesSection = {
  id: 1,
  __component: 'sections.svc-capabilities',
  pill: 'CHALLENGES',
  headingPrefix: 'Why Businesses',
  headingSerif: 'Leave Squarespace',
  description:
    'Helping businesses migrate from Squarespace to WordPress with minimal downtime and complete Data Security.',
  gridColumns: 'cols_3',
  showCardCta: false,
  capabilityItems: [
    {
      id: 1,
      title: 'Limited Customization Flexibility',
      description:
        'Squarespace works well for simple websites, but businesses often outgrow its customization limits when they need advanced functionality or unique user experiences.',
      icon: 'settings',
    },
    {
      id: 2,
      title: 'Scalability Challenges',
      description:
        'As content, traffic, and feature requirements grow, managing a large or complex website inside Squarespace can become restrictive.',
      icon: 'layers',
    },
    {
      id: 3,
      title: 'Limited Plugin & Integration Options',
      description:
        'Squarespace offers fewer third-party integrations and customization opportunities compared to WordPress’s extensive plugin ecosystem.',
      icon: 'wallet',
    },
    {
      id: 4,
      title: 'Content Management Limitations',
      description:
        'Growing teams may find Squarespace less flexible for managing dynamic content, multi-author workflows, and large-scale publishing needs.',
      icon: 'megaphone',
    },
    {
      id: 5,
      title: 'Restricted SEO Control',
      description:
        'While Squarespace includes basic SEO features, businesses may require deeper technical SEO customization and optimization capabilities available in WordPress.',
      icon: 'search',
    },
    {
      id: 6,
      title: 'Platform Dependency',
      description:
        'Squarespace websites rely heavily on the platform’s ecosystem, limiting flexibility, hosting control, and long-term ownership compared to WordPress.',
      icon: 'headphones',
    },
  ],
};

const PROCESS_BENEFITS_SECTION: SvcBenefitsSection = {
  id: 1,
  __component: 'sections.svc-benefits',
  pill: 'Our Process',
  headingPrefix: 'Migrate from',
  headingSerif: 'Squarespace to WordPress',
  benefitItems: [
    {
      id: 1,
      title: '1. Website Analysis & Planning',
      description:
        'We begin by reviewing your existing Squarespace website structure, content, pages, and functionality. Our migration experts create a customized migration strategy to ensure a smooth and risk-free transition to WordPress.\n\n• Squarespace Website Audit\n• Migration Strategy Planning\n• Feature & Functionality Analysis\n• SEO & URL Structure Review',
      icon: 'search',
    },
    {
      id: 2,
      title: '2. Secure Backup & Data Preparation',
      description:
        'Before starting the migration, we create a complete backup of your Squarespace website to protect all important content, media assets, and website data throughout the migration process.\n\n• Full Website Backup\n• Content & Data Protection\n• Media Asset Security\n• Safe Migration Environment Setup',
      icon: 'shield',
    },
    {
      id: 3,
      title: '3. Content & Media Migration',
      description:
        'Our team carefully transfers all website content from Squarespace to WordPress, including pages, blogs, images, videos, galleries, navigation menus, and other essential website data.\n\n• Pages & Blog Migration\n• Images & Media Transfer\n• Navigation & URL Mapping\n• Content Formatting Preservation',
      icon: 'database',
    },
    {
      id: 4,
      title: '4. Theme & Functionality Setup',
      description:
        'We recreate or customize your website design in WordPress and rebuild Squarespace functionality using scalable WordPress plugins, integrations, and custom features to improve flexibility and user experience.\n\n• Responsive WordPress Design\n• Plugin & Integration Setup\n• Custom Functionality Development\n• Performance Optimization',
      icon: 'layers',
    },
  ],
};

const COMPARISON_CARDS: MigrationComparisonCard[] = [
  {
    id: 'seo-preservation',
    problemIcon: 'database',
    problemTitle: 'SEO Preservation',
    problemDescription:
      'Your website rankings and organic traffic are valuable. Without proper URL mapping and SEO migration, search visibility can decline after moving from Squarespace to WordPress.',
    solutionIcon: 'shield',
    solutionTitle: 'How We Protect SEO Performance',
    solutionDescription:
      'We preserve metadata, maintain URL structures, implement 301 redirects, and perform detailed SEO testing before launch to help protect your existing rankings and traffic.',
  },
  {
    id: 'content-accuracy',
    problemIcon: 'content',
    problemTitle: 'Content Accuracy',
    problemDescription:
      'Squarespace websites often contain structured pages, blogs, galleries, media assets, and custom layouts that require careful migration into WordPress.',
    solutionIcon: 'shield',
    solutionTitle: 'How We Maintain Content Structure',
    solutionDescription:
      'We accurately migrate pages, blog content, images, navigation, galleries, and media while preserving formatting, structure, and overall user experience.',
  },
  {
    id: 'website-functionality',
    problemIcon: 'team',
    problemTitle: 'Website Functionality',
    problemDescription:
      'Squarespace’s built-in features and integrations may need to be rebuilt inside WordPress for greater flexibility and scalability.',
    solutionIcon: 'shield',
    solutionTitle: 'How We Rebuild Functionality',
    solutionDescription:
      'We recreate important website functionality using scalable WordPress plugins, custom development, and flexible integrations tailored to your business needs.',
  },
];

const COMPARISON_TABLE_ROWS: ComparisonTableRow[] = [
  {
    feature: 'Website Management',
    leftValue: 'Managing advanced content structures and scaling functionality can become restrictive over time.',
    rightValue: 'WordPress offers flexible content management with scalable publishing workflows and easier editing experiences.',
  },
  {
    feature: 'Maintenance & Updates',
    leftValue: 'Platform limitations may restrict customization and advanced feature development.',
    rightValue: 'WordPress provides greater flexibility with thousands of plugins, integrations, and custom development options.',
  },
  {
    feature: 'SEO Flexibility',
    leftValue: 'Advanced technical SEO customization may be limited for growing businesses.',
    rightValue: 'WordPress offers powerful SEO plugins and deeper technical SEO control for better search visibility.',
  },
  {
    feature: 'Design & Customization',
    leftValue: 'Custom design flexibility may become limited as website requirements grow.',
    rightValue: 'WordPress enables faster customization with flexible themes, builders, and scalable design systems.',
  },
  {
    feature: 'Plugin & Extension Support',
    leftValue: 'Third-party integrations and advanced business tools may be more limited.',
    rightValue: 'WordPress supports thousands of plugins and integrations for scalable website functionality.',
  },
  {
    feature: 'Business Scalability',
    leftValue: 'Scaling content, workflows, and advanced functionality can become difficult over time.',
    rightValue: 'WordPress makes scaling easier with flexible hosting, architecture, and enterprise-ready capabilities.',
  },
  {
    feature: 'Cost Efficiency',
    leftValue: 'Platform and scaling costs can increase as your website and business grow.',
    rightValue: 'WordPress provides greater ownership and lower long-term operational costs.',
  },
];

const APPROACH_GRID_SECTION: SvcApproachGridSection = {
  id: 1,
  __component: 'sections.svc-approach-grid',
  pill: 'BENEFITS',
  headingPrefix: 'The Business Benefits of Moving from',
  headingSerif: 'Squarespace to WordPress',
  description:
    'Own your website, simplify content management, and scale your digital presence with a flexible, future-ready WordPress platform.',
  cards: [
    {
      id: 1,
      title: 'Flexible Content Management',
      description:
        'WordPress offers a user-friendly dashboard and scalable content workflows that make managing pages, blogs, media, and dynamic content easier for growing teams.',
      icon: 'key',
    },
    {
      id: 2,
      title: 'Better SEO & Marketing Control',
      description:
        'WordPress provides advanced SEO tools, marketing integrations, and deeper technical customization to help improve rankings, traffic, and lead generation.',
      icon: 'edit',
    },
    {
      id: 3,
      title: 'Unlimited Plugin & Integration Flexibility',
      description:
        'Access thousands of WordPress plugins and integrations to extend website functionality without platform limitations or expensive workarounds.',
      icon: 'plug',
    },
    {
      id: 4,
      title: 'Improved Scalability & Ownership',
      description:
        'WordPress gives businesses greater control over hosting, performance optimization, scalability, and long-term website ownership compared to closed website platforms.',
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
      question: '1. Why should I migrate from Squarespace to WordPress?',
      answer:
        'WordPress offers greater flexibility, scalability, SEO control, and customization compared to Squarespace. It’s ideal for businesses that need advanced functionality, better integrations, and full website ownership.',
    },
    {
      id: 2,
      question: '2. Will my existing Squarespace design be preserved?',
      answer:
        'Yes. We can recreate your existing Squarespace layout accurately in WordPress or modernize it using fast, responsive Gutenberg blocks.',
    },
    {
      id: 3,
      question: '3. Will my SEO rankings be affected during migration?',
      answer:
        'We preserve your URL structures, metadata, and 301 redirects with thorough pre-launch testing to help protect your existing search rankings and traffic.',
    },
    {
      id: 4,
      question: '4. Can I manage my WordPress website after migration?',
      answer:
        'Yes. WordPress provides an intuitive dashboard and flexible editor so your team can update pages, blogs, and media easily without developer help.',
    },
    {
      id: 5,
      question: '5. Will my website be secure after migrating to WordPress?',
      answer:
        'Yes. We configure security hardening, SSL, backups, and update workflows so your new WordPress website stays safe and reliable.',
    },
  ],
};

async function SquarespaceToWordpressContent() {
  await connection();
  const [{ data }, pageRes] = await Promise.all([
    getLandingData(),
    getResolvedPageBySlug('squarespace-to-wordpress'),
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
        currentPath="/squarespace-to-wordpress"
        pageType="product"
        services={data?.services}
        products={data?.products}
      />
      <main>
        <MigrationIntro
          badgeText={introFromStrapi?.badgeText || "Migrate from Squarespace to WordPress Without Losing SEO or Data"}
          title={
            <>
              Upgrade <em>Squarespace Website to WordPress</em> for Better Performance and Security
            </>
          }
          description="Get a Secure, SEO-Safe, and Zero-Downtime Squarespace-to-WordPress Migration Handled by Experienced WordPress Experts."
          features={MIGRATION_FEATURES}
          rightSlot={
            <MigrationEnquiryForm
              title="Squarespace To WordPress Migration"
              submitLabel="Get Free Migration Estimate"
            />
          }
        />

        <MigrationPartnerStrip section={partnerStripFromStrapi ?? PARTNER_STRIP_SECTION} />

        <MigrationAudit
          imageSrc={getStrapiMediaUrl(auditFromStrapi?.image?.url) ?? undefined}
          imageAlt={auditFromStrapi?.image?.alternativeText ?? undefined}
          badgeText="Free Squarespace Migration Audit"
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
          ctaLabel="Request Free Squarespace Migration Audit"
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
              Move from Squarespace to WordPress <em>with Confidence</em>
            </>
          }
          intro="We don’t just migrate Squarespace websites; we modernize them with AI-ready architecture, faster performance, better SEO, and scalable WordPress systems."
          cards={COMPARISON_CARDS}
        />

        <MigrationResults
          badgeText="Enterprise Squarespace Website Successfully Migrated to WordPress"
          title={
            <>
              Squarespace to WordPress Migration with <em>Better Speed, SEO &amp; Scalability</em>
            </>
          }
          quote="“Migrating from Squarespace to WordPress gave us more control over our website, improved content management flexibility, and a scalable platform that better supports our long-term growth.”"
          authorName="Kit Sadgrove"
          authorRole="Client"
          highlights={[
            'Website Performance Score Improved Significantly',
            'SEO Rankings & Search Visibility Successfully Preserved',
            'Faster Website Speed & Better Core Web Vitals',
            'Existing Website Design Maintained During Migration',
            'Improved Content Management & Publishing Workflow',
            'Scalable WordPress Architecture for Future Growth',
          ]}
          metrics={[
            { label: 'Performance Score', source: 'PageSpeed Insights' },
            { label: 'Core Web Vitals', source: 'PageSpeed Insights' },
          ]}
          beforeLabel="Before"
          beforePlatform="Squarespace"
          beforeScore={46}
          beforeStatus="✕ Failed"
          afterLabel="After"
          afterPlatform="WordPress"
          afterScore={96}
          afterStatus="✓ Passed"
        />

        <ComparisonTableblock
          badgeText="Comparison"
          title={
            <>
              Rebuilding your Website <em>on Squarespace again?</em>
            </>
          }
          intro="Switch from Squarespace to WordPress for Better Flexibility & Growth"
          leftColumnLabel="Continue with Squarespace"
          rightColumnLabel="Migrate to WordPress"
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
              What we Safely Migrate from <em>Squarespace to WordPress</em>
            </>
          }
          intro="We preserve your content, design structure, and SEO elements to make your migration stress-free and reliable."
          items={[
            { label: 'Pages & Posts', background: '#f6f7fd' },
            { label: 'Images & Media Files', background: '#fdfeff' },
            { label: 'Navigation Menus', background: '#ffefec' },
            { label: 'SEO Metadata', background: '#eef7f3' },
            { label: 'URLs & Redirects', background: '#f9f6ef' },
            { label: 'Blog Content', background: '#f9f6ef' },
            { label: 'Contact Forms', background: '#eef7f3' },
            { label: 'User Data', background: '#ffefec' },
            { label: 'Design Layout', background: '#f6f7fd' },
            { label: 'Custom Features', background: '#fdfeff' },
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

export default function SquarespaceToWordpressMigrationPage() {
  return (
    <Suspense fallback={<PageLoadingSkeleton />}>
      <SquarespaceToWordpressContent />
    </Suspense>
  );
}

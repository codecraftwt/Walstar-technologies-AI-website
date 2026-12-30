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
  const pageRes = await getResolvedPageBySlug('hubspot-to-wordpress');
  return buildStrapiMetadata(pageRes.data?.page?.seo, {
  title: 'HubSpot to WordPress Migration | Walstar Technologies',
  description:
    'Get a Secure, SEO-Safe, and Zero-Downtime HubSpot-to-WordPress Migration Handled by Experienced WordPress Experts.',
});
}

const MIGRATION_FEATURES: MigrationFeatureItem[] = [
  {
    label: 'SEO-Safe Website Transfer',
    icon: (
      <svg viewBox="0 0 32 32" aria-hidden="true">
        <circle cx="13" cy="13" r="10" />
        <circle cx="13" cy="13" r="6.5" />
        <path d="M10 13l2 2 4-4M20 21l2-2 7 7-2 3z" />
      </svg>
    ),
  },
  {
    label: 'Secure Content And Data Migration',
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
  {
    label: 'Better Customization And Flexibility',
    icon: (
      <svg viewBox="0 0 32 32" aria-hidden="true">
        <circle cx="16" cy="16" r="13" />
        <path d="M16 8v8l5 5" />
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
  headlinePrefix: 'HubSpot to WordPress Migration',
  description:
    'Get a Secure, SEO-Safe, and Zero-Downtime HubSpot-to-WordPress Migration Handled by Experienced WordPress Experts.',
};

const CAPABILITIES_SECTION: SvcCapabilitiesSection = {
  id: 1,
  __component: 'sections.svc-capabilities',
  pill: 'CHALLENGES',
  headingPrefix: 'Why Businesses',
  headingSerif: 'Leave HubSpot',
  description:
    'Helping businesses migrate from HubSpot to WordPress with better flexibility, scalability, and long-term website control.',
  gridColumns: 'cols_3',
  showCardCta: false,
  capabilityItems: [
    {
      id: 1,
      title: 'Higher Platform Costs',
      description:
        'HubSpot websites can become expensive as businesses grow and require additional features, users, or marketing tools.',
      icon: 'wallet',
    },
    {
      id: 2,
      title: 'Limited Customization',
      description:
        'Many businesses move to WordPress for greater design flexibility, custom functionality, and complete control over their website experience.',
      icon: 'settings',
    },
    {
      id: 3,
      title: 'Restricted Scalability',
      description:
        'Scaling advanced website features and integrations in HubSpot can be limiting for growing businesses and complex websites.',
      icon: 'layers',
    },
    {
      id: 4,
      title: 'Content Management Limitations',
      description:
        'Growing teams may need more flexible content workflows, publishing control, and customization options than HubSpot’s CMS structure allows.',
      icon: 'megaphone',
    },
    {
      id: 5,
      title: 'Restricted SEO Flexibility',
      description:
        'While HubSpot offers built-in SEO features, businesses often require deeper technical SEO customization and optimization capabilities available in WordPress.',
      icon: 'search',
    },
    {
      id: 6,
      title: 'Platform Dependency',
      description:
        'HubSpot websites rely heavily on the platform’s ecosystem, which can limit hosting flexibility, customization freedom, and long-term ownership compared to WordPress.',
      icon: 'headphones',
    },
  ],
};

const PROCESS_BENEFITS_SECTION: SvcBenefitsSection = {
  id: 1,
  __component: 'sections.svc-benefits',
  pill: 'Our Process',
  headingPrefix: 'Migrate from',
  headingSerif: 'HubSpot to WordPress',
  benefitItems: [
    {
      id: 1,
      title: '1. Website Analysis & Planning',
      description:
        'We begin by reviewing your existing HubSpot website structure, content, pages, forms, and integrations. Our migration experts create a customized migration strategy to ensure a smooth, secure, and SEO-friendly transition to WordPress.\n\n• HubSpot Website Audit\n• Migration Strategy Planning\n• Content & Page Analysis\n• SEO & URL Structure Review',
      icon: 'search',
    },
    {
      id: 2,
      title: '2. Secure Content & Design Migration',
      description:
        'Our team carefully migrates your website content, blogs, media files, and design elements while maintaining brand consistency and minimizing downtime during the migration process.\n\n• Content & Media Migration\n• Design Recreation In WordPress\n• Blog & Landing Page Transfer\n• Mobile Responsiveness Optimization',
      icon: 'layers',
    },
    {
      id: 3,
      title: '3. WordPress Development & Optimization',
      description:
        'We build and optimize your new WordPress website for speed, flexibility, scalability, and better content management.\n\n• Custom WordPress Setup\n• Performance Optimization\n• Plugin & Feature Integration\n• Security Configuration',
      icon: 'database',
    },
    {
      id: 4,
      title: '4. SEO Preservation & Testing',
      description:
        'Before launch, we thoroughly test your new WordPress website to ensure all pages, redirects, SEO settings, and functionality work properly without affecting search rankings.\n\n• SEO-Safe Redirect Setup\n• Functional & Speed Testing\n• Cross-Device Compatibility Check\n• Final Quality Assurance',
      icon: 'shield',
    },
    {
      id: 5,
      title: '5. Launch & Post-Migration Support',
      description:
        'Once everything is verified, we launch your WordPress website with ongoing support and guidance to ensure a successful transition from HubSpot.\n\n• Smooth Website Launch\n• Post-Migration Support\n• WordPress Training Assistance\n• Ongoing Maintenance Support',
      icon: 'rocket',
    },
  ],
};

const COMPARISON_CARDS: MigrationComparisonCard[] = [
  {
    id: 'seo-preservation',
    problemIcon: 'database',
    problemTitle: 'SEO Preservation',
    problemDescription:
      'Your website rankings and organic traffic are important. We carefully manage URL structures, metadata, and redirects to help maintain SEO performance after migration.',
    solutionIcon: 'shield',
    solutionTitle: 'How We Protect SEO Performance',
    solutionDescription:
      'We implement SEO-safe migration practices including 301 redirects, metadata preservation, structured URL mapping, and detailed pre-launch testing.',
  },
  {
    id: 'content-accuracy',
    problemIcon: 'content',
    problemTitle: 'Content Accuracy',
    problemDescription:
      'HubSpot websites often include landing pages, blog structures, forms, and marketing content that require careful migration into WordPress without data loss.',
    solutionIcon: 'shield',
    solutionTitle: 'How We Maintain Content Structure',
    solutionDescription:
      'We accurately migrate pages, blogs, images, forms, and media content while preserving layout, organization, and user experience across the new WordPress website.',
  },
  {
    id: 'website-flexibility',
    problemIcon: 'team',
    problemTitle: 'Improved Website Flexibility',
    problemDescription:
      'WordPress provides greater customization, plugin support, and development flexibility compared to restrictive platform limitations.',
    solutionIcon: 'shield',
    solutionTitle: 'Better Performance & Scalability',
    solutionDescription:
      'We optimize your new WordPress website for faster loading speed, scalability, mobile responsiveness, and easier content management.',
  },
];

const COMPARISON_TABLE_ROWS: ComparisonTableRow[] = [
  {
    feature: 'Website Management',
    leftValue: 'Managing pages and content can become restrictive as your website grows.',
    rightValue: 'WordPress offers flexible content management with easier customization and control.',
  },
  {
    feature: 'Platform Costs',
    leftValue: 'Monthly subscription and feature costs can increase significantly over time.',
    rightValue: 'WordPress provides a more cost-effective and scalable website solution.',
  },
  {
    feature: 'SEO Flexibility',
    leftValue: 'Advanced SEO customization may involve platform limitations or require workarounds.',
    rightValue: 'WordPress supports powerful SEO plugins and complete optimization flexibility.',
  },
  {
    feature: 'Design & Customization',
    leftValue: 'Custom design changes can be limited by platform structure and templates.',
    rightValue: 'WordPress allows complete design freedom with custom themes and builders.',
  },
  {
    feature: 'Integrations & Features',
    leftValue: 'Some advanced integrations may require higher-tier plans or custom setup.',
    rightValue: 'WordPress supports thousands of plugins and third-party integrations.',
  },
  {
    feature: 'Business Scalability',
    leftValue: 'Scaling complex website features can become expensive and restrictive.',
    rightValue: 'WordPress makes scaling easier with flexible architecture and development options.',
  },
  {
    feature: 'Content Ownership',
    leftValue: 'Platform dependency can limit long-term flexibility and migration freedom.',
    rightValue: 'WordPress gives full ownership and control over your website and content.',
  },
  {
    feature: 'Performance Optimization',
    leftValue: 'Performance improvements can be limited by platform restrictions.',
    rightValue: 'WordPress allows advanced speed optimization and hosting flexibility.',
  },
];

const APPROACH_GRID_SECTION: SvcApproachGridSection = {
  id: 1,
  __component: 'sections.svc-approach-grid',
  pill: 'BENEFITS',
  headingPrefix: 'The Business Benefits of Moving from',
  headingSerif: 'HubSpot to WordPress',
  description:
    'Take full control of your website, improve flexibility, and build a scalable digital presence with a powerful WordPress platform.',
  cards: [
    {
      id: 1,
      title: 'Easier Website Management',
      description:
        'WordPress offers a flexible and user-friendly dashboard that makes managing pages, blogs, media, and website updates simple for teams of all sizes.',
      icon: 'key',
    },
    {
      id: 2,
      title: 'Better SEO & Marketing Flexibility',
      description:
        'WordPress supports advanced SEO tools, custom optimization, and marketing integrations to help improve search rankings, traffic, and lead generation.',
      icon: 'edit',
    },
    {
      id: 3,
      title: 'Greater Design & Customization Freedom',
      description:
        'Build fully customized website experiences without the design and functionality limitations often found in closed platforms.',
      icon: 'plug',
    },
    {
      id: 4,
      title: 'Improved Performance & Scalability',
      description:
        'WordPress allows businesses to scale websites more efficiently with better speed optimization, flexible hosting, and advanced functionality support.',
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
      question: '1. Why should I move from HubSpot to WordPress?',
      answer:
        'WordPress offers greater flexibility, better customization, advanced SEO capabilities, and lower long-term website management costs compared to platform-restricted solutions.',
    },
    {
      id: 2,
      question: '2. Will my SEO rankings be affected during migration?',
      answer:
        'We carefully preserve your URL structures, metadata, and 301 redirects with pre-launch SEO validation to help maintain your search rankings and organic traffic.',
    },
    {
      id: 3,
      question: '3. Can all my HubSpot content be migrated to WordPress?',
      answer:
        'Yes. We securely migrate your pages, blog posts, landing pages, images, media files, menus, and forms into WordPress without data loss.',
    },
    {
      id: 4,
      question: '4. Will my new WordPress website be mobile-friendly?',
      answer:
        'Yes. Every migrated WordPress website is fully responsive and tested across desktop, tablet, and mobile devices.',
    },
    {
      id: 5,
      question: '5. Is WordPress easier to manage after migration?',
      answer:
        'Yes. WordPress provides an intuitive dashboard and flexible block editor so your team can create, edit, and publish pages effortlessly.',
    },
    {
      id: 6,
      question: '6. Can I customize my website more with WordPress?',
      answer:
        'Yes. WordPress gives you full ownership and access to thousands of plugins and custom themes for unlimited design and feature flexibility.',
    },
  ],
};

async function HubspotToWordpressContent() {
  await connection();
  const [{ data }, pageRes] = await Promise.all([
    getLandingData(),
    getResolvedPageBySlug('hubspot-to-wordpress'),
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
        currentPath="/hubspot-to-wordpress"
        pageType="product"
        services={data?.services}
        products={data?.products}
      />
      <main>
        <MigrationIntro
          badgeText={introFromStrapi?.badgeText || "Upgrade Your HubSpot to WordPress"}
          title={
            <>
              Upgrade your <em>HubSpot Website to WordPress</em> for Better Flexibility and Control
            </>
          }
          description="Get a Secure, SEO-Safe, and Zero-Downtime HubSpot-to-WordPress Migration Handled by Experienced WordPress Experts."
          features={MIGRATION_FEATURES}
          rightSlot={
            <MigrationEnquiryForm
              title="HubSpot to WordPress Migration"
              submitLabel="Get Free Migration Estimate"
            />
          }
        />

        <MigrationPartnerStrip section={partnerStripFromStrapi ?? PARTNER_STRIP_SECTION} />

        <MigrationAudit
          imageSrc={getStrapiMediaUrl(auditFromStrapi?.image?.url) ?? undefined}
          imageAlt={auditFromStrapi?.image?.alternativeText ?? undefined}
          badgeText="Free HubSpot to WordPress Migration Audit"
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
          ctaLabel="Request Free HubSpot Migration Audit"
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
              Move from HubSpot to WordPress <em>with Confidence</em>
            </>
          }
          intro="We don’t just migrate HubSpot websites — we help businesses move to a more flexible, scalable, and SEO-friendly WordPress platform built for long-term growth and better website control."
          cards={COMPARISON_CARDS}
        />

        <MigrationResults
          badgeText="Enterprise HubSpot Website Successfully Migrated to WordPress"
          title={
            <>
              HubSpot to WordPress Migration with <em>Better Speed, SEO &amp; Flexibility</em>
            </>
          }
          quote="“Migrating from HubSpot to WordPress gave us greater flexibility, better website control, and improved performance while maintaining our SEO rankings and user experience.”"
          authorName="Brent Suen"
          authorRole="Client"
          highlights={[
            'Website Performance Improved Significantly',
            'SEO Rankings & Search Visibility Successfully Preserved',
            'Faster Website Speed & Better Core Web Vitals',
            'Existing Website Design Maintained During Migration',
            'Easier Content Management & Publishing Workflow',
            'Scalable WordPress Architecture for Future Growth',
          ]}
          metrics={[
            { label: 'Performance Score', source: 'PageSpeed Insights' },
            { label: 'Core Web Vitals', source: 'PageSpeed Insights' },
          ]}
          beforeLabel="Before"
          beforePlatform="HubSpot"
          beforeScore={52}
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
              Still Building Your Website <em>on HubSpot?</em>
            </>
          }
          intro="Move from HubSpot to WordPress for Better Flexibility & Scalability"
          leftColumnLabel="Continue with HubSpot"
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
              What we Safely Migrate from <em>HubSpot to WordPress</em>
            </>
          }
          intro="We preserve your content, design structure, and SEO elements to make your migration stress-free and reliable."
          items={[
            { label: 'Pages & Posts', background: '#f6f7fd' },
            { label: 'Images & Media Files', background: '#fdfeff' },
            { label: 'Menus & Navigation', background: '#ffefec' },
            { label: 'SEO Titles', background: '#eef7f3' },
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

export default function HubspotToWordpressMigrationPage() {
  return (
    <Suspense fallback={<PageLoadingSkeleton />}>
      <HubspotToWordpressContent />
    </Suspense>
  );
}

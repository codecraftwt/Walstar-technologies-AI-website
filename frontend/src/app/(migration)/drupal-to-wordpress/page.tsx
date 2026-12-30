import { buildStrapiMetadata } from '@/lib/seo';
import type { Metadata } from 'next';
import { Suspense } from 'react';
import { BenefitGridSection } from '@/components/common/BenefitGridSection';
import { BenefitsSection } from '@/components/common/BenefitsSection';
import { HeroBlock } from '@/components/common/HeroBlock';
import { PageLoadingSkeleton } from '@/components/common/PageLoadingSkeleton';
import { WalstarTopbar } from '@/components/common/WalstarBranding';
import { CapabilitiesBlock } from '@/components/home/CapabilitiesSection';
import { FaqSection } from '@/components/home/FaqSection';
import { PartnerStripBlock } from '@/components/home/PartnerStripBlock';
import { WalstarFooter } from '@/components/layout';
import { ComparisonTableblock } from '@/components/migration/ComparisonTableblock';
import { MigrationAudit } from '@/components/migration/MigrationAudit';
import { MigrationComparison } from '@/components/migration/MigrationComparison';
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
  const pageRes = await getResolvedPageBySlug('drupal-to-wordpress');
  return buildStrapiMetadata(pageRes.data?.page?.seo, {
  title: 'Drupal to WordPress Migration | Walstar Technologies',
  description:
    'Get a Secure, SEO-Safe, and Zero-Downtime Drupal to WordPress Migration Handled by Experienced WordPress Experts.',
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
  headlinePrefix: 'Drupal to WordPress Migration',
  description:
    'Seamless, SEO-safe, and zero-downtime migration from Drupal to WordPress handled by experienced engineers.',
};

const CAPABILITIES_SECTION: SvcCapabilitiesSection = {
  id: 1,
  __component: 'sections.svc-capabilities',
  pill: 'CHALLENGES',
  headingPrefix: 'Why Businesses',
  headingSerif: 'Leave Drupal',
  description:
    'Helping businesses migrate from Drupal to WordPress with minimal downtime and complete Data Security.',
  gridColumns: 'cols_3',
  showCardCta: false,
  capabilityItems: [
    {
      id: 1,
      title: 'Complex Website Management',
      description:
        'Managing content structures, modules, permissions, and backend workflows in Drupal can become difficult for non-technical teams and growing businesses.',
      icon: 'settings',
    },
    {
      id: 2,
      title: 'Expensive Maintenance & Development',
      description:
        'Drupal websites often require ongoing developer support, custom maintenance, and technical expertise, increasing long-term operational costs.',
      icon: 'wallet',
    },
    {
      id: 3,
      title: 'SEO & Performance Optimization Limitations',
      description:
        'While Drupal supports SEO functionality, businesses often move to WordPress for easier SEO management, plugin flexibility, and streamlined optimization workflows.',
      icon: 'search',
    },
    {
      id: 4,
      title: 'Scalability & Upgrade Challenges',
      description:
        'Major Drupal version upgrades and custom module compatibility can create complexity, redevelopment costs, and scalability challenges over time.',
      icon: 'layers',
    },
    {
      id: 5,
      title: 'Limited Flexibility For Marketing Teams',
      description:
        'Marketing and content teams may find Drupal less intuitive for managing landing pages, publishing workflows, and day-to-day website updates.',
      icon: 'megaphone',
    },
    {
      id: 6,
      title: 'Ongoing Support & Maintenance',
      description:
        'Managing content structures, modules, permissions, and backend workflows in Drupal can become difficult for non-technical teams and growing businesses.',
      icon: 'headphones',
    },
  ],
};

const PROCESS_BENEFITS_SECTION: SvcBenefitsSection = {
  id: 1,
  __component: 'sections.svc-benefits',
  pill: 'OUR PROCESS',
  headingPrefix: 'Migrate from',
  headingSerif: 'Drupal to WordPress',
  benefitItems: [
    {
      id: 1,
      title: 'Discovery & migration assessment',
      description:
        "We thoroughly audit your Drupal website's structure, content, integrations, functionality, and SEO performance to create a clear WordPress migration strategy with risk assessment, timeline, and cost estimation.",
      icon: 'search',
    },
    {
      id: 2,
      title: 'WordPress architecture planning',
      description:
        'We plan and structure your WordPress website by mapping Drupal content, rebuilding custom post types and taxonomies, defining Gutenberg blocks, and establishing a scalable theme and hosting strategy.',
      icon: 'layers',
    },
    {
      id: 3,
      title: 'Structured content migration',
      description:
        'We migrate all Drupal content, media, and relationships to WordPress using automated scripts, detailed validation, URL redirects, and staged quality checks to ensure data accuracy.',
      icon: 'database',
    },
    {
      id: 4,
      title: 'Integration rebuild & quality assurance',
      description:
        'We rebuild and thoroughly test all third-party integrations while validating performance, editorial workflows, security, compliance, and accessibility to ensure a smooth WordPress launch.',
      icon: 'shield',
    },
    {
      id: 5,
      title: 'Launch & post-migration support',
      description:
        'We launch your WordPress website with zero downtime, rollback protection, continuous monitoring, 30 days of dedicated support, technical documentation, and team training.',
      icon: 'rocket',
    },
  ],
};

const BENEFIT_GRID_SECTION: SvcBenefitsSection = {
  id: 2,
  __component: 'sections.svc-benefits',
  pill: 'BENEFITS',
  headingPrefix: 'The Enterprise',
  headingSerif: 'Benefits of WordPress',
  description:
    'Own the platform, shape the roadmap, and publish content without relying on developers.',
  benefitItems: [
    {
      id: 1,
      title: 'Fully Owned Platform',
      description:
        'No platform licensing costs. Your website and code belong to you. Extend it, customize it, or switch partners whenever needed.',
      icon: 'key',
    },
    {
      id: 2,
      title: 'Publishing Autonomy',
      description:
        'Gutenberg blocks give marketing teams a flexible visual builder. Create, edit, and launch pages without submitting developer requests',
      icon: 'edit',
    },
    {
      id: 3,
      title: 'Flexible Plugin & Integration Ecosystem',
      description:
        'Access thousands of WordPress plugins and integrations to extend website functionality without complex custom development or platform limitations.',
      icon: 'plug',
    },
    {
      id: 4,
      title: 'Improved Performance & Scalability',
      description:
        'WordPress allows businesses to scale websites efficiently with better performance optimization, responsive design, flexible hosting options .',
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
      question: 'How long does Drupal to WordPress migration take?',
      answer:
        'The migration timeline depends on your website size and complexity. Small websites usually take 1–2 weeks, while enterprise-level websites may require additional time.',
    },
    {
      id: 2,
      question: 'Will there be any downtime during migration?',
      answer:
        'No. We perform the migration in a staging environment and schedule the final cutover carefully to ensure zero downtime for your visitors.',
    },
    {
      id: 3,
      question: 'Is my data safe during migration?',
      answer:
        'Yes. We create full backups before starting, use secure transfer protocols, and validate all content, media, and user data before launch.',
    },
    {
      id: 4,
      question: 'Will my SEO rankings be affected after migration?',
      answer:
        'We preserve your URL structure, metadata, canonical tags, and 301 redirects so your search rankings and organic traffic remain protected.',
    },
    {
      id: 5,
      question: 'Can you migrate custom Drupal functionalities?',
      answer:
        'Yes. We rebuild custom Drupal modules, content types, and Views into clean, maintainable WordPress plugins and Gutenberg blocks.',
    },
  ],
};

async function DrupalToWordpressContent() {
  const [{ data }, pageRes] = await Promise.all([
    getLandingData(),
    getResolvedPageBySlug('drupal-to-wordpress'),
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
        currentPath="/drupal-to-wordpress"
        pageType="product"
        services={data?.services}
        products={data?.products}
      />
      <main>
        <MigrationIntro
          badgeText={introFromStrapi?.badgeText || "Drupal to WordPress Migration Service"}
          title={
            <>
              Migrate from Drupal Website to
              WordPress <em>without Losing SEO,
              Data, or Rankings</em>
            </>
          }
          description={
            <>
              Get a Secure, SEO-Safe, and Zero-Downtime Drupal to WordPress
              <br />
              Migration Handled by Experienced WordPress Experts.
            </>
          }
          features={MIGRATION_FEATURES}
          rightSlot={
            <MigrationEnquiryForm
              title="Drupal To WordPress Migration"
              submitLabel="Get free migration estimate"
            />
          }
        />

        <MigrationPartnerStrip section={partnerStripFromStrapi ?? PARTNER_STRIP_SECTION} />

        <MigrationAudit
          imageSrc={getStrapiMediaUrl(auditFromStrapi?.image?.url) ?? undefined}
          imageAlt={auditFromStrapi?.image?.alternativeText ?? undefined}
          badgeText="Free Drupal Migration Audit"
          title={
            <>
              Let’s Get Started With a <em>Free Consultation</em>
            </>
          }
          description="Share your project details with us, and our experts will contact you to discuss the best migration strategy for your business."
          subtitle="Why Businesses Trust Walstar for Website Migration :"
          items={[
            '500+ Projects Delivered',
            '8+ Years Web Development Experience',
            'SEO-Safe Migration Process',
            'Dedicated Migration Expert',
            'Post-Migration Support Included',
          ]}
          ctaLabel="Request Free Drupal Migration Audit"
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
          badgeText="Don’t let a failed migration undermine it."
          title={
            <>
              Moving away from Drupal is <em>the smart move.</em>
            </>
          }
          intro="In nearly every Drupal migration, the same three problems surface repeatedly. Here’s how we solve each one."
          cards={[
            {
              id: 'scalability-seo',
              problemIcon: 'database',
              problemTitle: 'Scalability & Upgrade Challenges',
              problemDescription:
                'Major Drupal version upgrades and custom module compatibility can create complexity, redevelopment costs, and scalability challenges over time.',
              solutionIcon: 'shield',
              solutionTitle: 'How We Protect SEO Performance',
              solutionDescription:
                'We review every URL before migration starts, verify redirect behavior, and perform a full crawl test before the DNS cutover happens.',
            },
            {
              id: 'content-consistency',
              problemIcon: 'content',
              problemTitle: 'Content Consistency',
              problemDescription:
                'Drupal’s node architecture, framework, and Views don’t translate directly into WordPress. Without detailed planning, content arrives disorganized.',
              solutionIcon: 'shield',
              solutionTitle: 'How We Protect Content Accuracy',
              solutionDescription:
                'We document every content type, taxonomy structure, field, and View during discovery. Everything is checked and validated against the original source.',
            },
            {
              id: 'team-efficiency',
              problemIcon: 'team',
              problemTitle: 'Team Efficiency',
              problemDescription:
                'Your team already struggled to publish independently in Drupal without developer support. A poor migration simply recreates the same dependency in WordPress.',
              solutionIcon: 'shield',
              solutionTitle: 'How We Prevent Adoption Issues',
              solutionDescription:
                'We design the platform around your team’s real publishing workflows. Live onboarding sessions and 30 days of Hypercare support are included by default.',
            },
          ]}
        />

        <MigrationResults
          badgeText="Enterprise logistics platform migrates from"
          title={
            <>
              Drupal to WordPress with <em>major performance improvements</em>
            </>
          }
          quote="“We design the platform around your team’s real publishing workflows. Live onboarding sessions and 30 days of Hypercare support are included by default.”"
          authorName="Brian Stark"
          authorRole="Client"
          highlights={[
            '500+ Projects Delivered',
            '8+ Years Web Development Experience',
            'SEO-Safe Migration Process',
            'Dedicated Migration Expert',
            'Post-Migration Support Included',
          ]}
          metrics={[
            { label: 'Performance Score', source: 'PageSpeed Insights' },
            { label: 'Core Web Vitals', source: 'PageSpeed Insights' },
          ]}
          beforeLabel="Before"
          beforePlatform="Drupal"
          beforeScore={48}
          beforeStatus="✕ Failed"
          afterLabel="After"
          afterPlatform="Wordpress"
          afterScore={93}
          afterStatus="✓ Passed"
        />

        <ComparisonTableblock
          badgeText="Comparison"
          title={
            <>
              Rebuilding on Drupal Again? <em>There’s a Better Alternative.</em>
            </>
          }
          intro="Compare the long-term value of staying on Drupal vs moving to WordPress."
          leftColumnLabel="Continue with Drupal"
          rightColumnLabel="Migrate to WordPress"
          rows={[
            {
              feature: 'Upgrade Process',
              leftValue:
                'Major Drupal upgrades often require rebuilding custom modules, themes, and integrations every few years.',
              rightValue:
                'WordPress offers smoother updates with long-term backward compatibility and fewer disruptions.',
            },
            {
              feature: 'Maintenance Cost',
              leftValue:
                'Ongoing development, module updates, and support costs can become expensive over time.',
              rightValue:
                'Lower maintenance costs allow you to focus more on growth and business improvements.',
            },
            {
              feature: 'Content Management',
              leftValue:
                'Many layout and structure changes still depend on developer assistance.',
              rightValue:
                'WordPress gives your team full control with an easy visual editor and flexible page builder tools.',
            },
            {
              feature: 'Plugin & Extension Ecosystem',
              leftValue:
                'Some Drupal modules become outdated or unsupported, creating compatibility challenges.',
              rightValue:
                'A large and active WordPress plugin ecosystem makes adding features simple and scalable.',
            },
            {
              feature: 'Scalability & Flexibility',
              leftValue:
                'Frequent upgrades and technical complexity can slow down future expansion.',
              rightValue:
                'WordPress provides a flexible platform that scales easily with your business needs.',
            },
            {
              feature: 'Ownership & Control',
              leftValue:
                'Major Drupal version changes may require significant redevelopment efforts.',
              rightValue:
                'With WordPress, you maintain full ownership and can evolve your website at your own pace.',
            },
          ]}
        />

        <MigrationStats
          title={
            <>
              Why Businesses Trust us for <em>Website Migration</em>
            </>
          }
          stats={[
            { value: '500+', label: 'Projects Delivered' },
            { value: '8+', label: 'Years Of Web Development Experience' },
            { value: '460+', label: 'Happy Clients Worldwide' },
            { value: '140+', label: 'IT Network' },
          ]}
        />

        <BenefitGridSection section={BENEFIT_GRID_SECTION} />

        <WhatWeMigrate
          section={whatWeMigrateFromStrapi}
          badgeText="What we migrate"
          title={
            <>
              What We Safely Migrate From <em>Drupal to WordPress</em>
            </>
          }
          intro="Own the platform, shape the roadmap, and publish content without relying on developers."
          items={[
            {
              label: 'Pages & Posts',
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
              label: 'User Data',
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
              label: 'Design Layout',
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
              label: 'Custom Features',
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

export default function DrupalToWordpressMigrationPage() {
  return (
    <Suspense fallback={<PageLoadingSkeleton />}>
      <DrupalToWordpressContent />
    </Suspense>
  );
}

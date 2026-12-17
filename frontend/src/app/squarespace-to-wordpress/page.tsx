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
  title: 'Squarespace to WordPress Migration | Walstar Technologies',
  description:
    'Get a Secure, SEO-Safe, and Zero-Downtime Squarespace to WordPress Migration Handled by Experienced WordPress Experts.',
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
  headlinePrefix: 'Squarespace to WordPress Migration',
  description:
    'Seamless, SEO-safe, and zero-downtime migration from Squarespace to WordPress handled by experienced engineers.',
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
      title: 'Limited Design & Layout Control',
      description:
        'Squarespace’s grid and template constraints make it difficult to build custom layouts, bespoke animations, or unique brand experiences.',
      icon: 'settings',
    },
    {
      id: 2,
      title: 'Restricted Plugin & Feature Ecosystem',
      description:
        'Squarespace offers a closed set of built-in extensions, whereas WordPress gives you thousands of plugins for SEO, CRM, and eCommerce.',
      icon: 'wallet',
    },
    {
      id: 3,
      title: 'SEO & Performance Optimization Limitations',
      description:
        'Businesses often move to WordPress for deeper technical SEO control, custom schema markup, and faster Core Web Vitals optimization.',
      icon: 'search',
    },
    {
      id: 4,
      title: 'Platform Lock-In & Ownership',
      description:
        'With Squarespace, you rent your website on a closed platform. Moving to WordPress gives you full ownership of your code, data, and hosting.',
      icon: 'layers',
    },
    {
      id: 5,
      title: 'Scalability Constraints',
      description:
        'As your content, traffic, or custom functionality grows, Squarespace’s rigid structure can slow down expansion and marketing agility.',
      icon: 'megaphone',
    },
    {
      id: 6,
      title: 'eCommerce & Integration Limits',
      description:
        'WooCommerce and WordPress integrations provide far greater flexibility for custom checkouts, memberships, and third-party APIs.',
      icon: 'headphones',
    },
  ],
};

const PROCESS_BENEFITS_SECTION: SvcBenefitsSection = {
  id: 1,
  __component: 'sections.svc-benefits',
  pill: 'OUR PROCESS',
  headingPrefix: 'Migrate from',
  headingSerif: 'Squarespace to WordPress',
  benefitItems: [
    {
      id: 1,
      title: 'Discovery & migration assessment',
      description:
        'We thoroughly audit your Squarespace pages, blog posts, galleries, products, forms, and SEO performance to create a clear WordPress migration strategy.',
      icon: 'search',
    },
    {
      id: 2,
      title: 'WordPress architecture planning',
      description:
        'We plan your WordPress architecture by mapping Squarespace pages, collections, and styles into clean Gutenberg blocks and custom post types.',
      icon: 'layers',
    },
    {
      id: 3,
      title: 'Structured content & media migration',
      description:
        'We migrate all pages, blogs, images, and metadata to WordPress with clean formatting, URL redirects, and staged quality checks.',
      icon: 'database',
    },
    {
      id: 4,
      title: 'Quality assurance & SEO validation',
      description:
        'We verify every URL, 301 redirect, meta tag, and form submission while testing performance, security, and responsiveness before launch.',
      icon: 'shield',
    },
    {
      id: 5,
      title: 'Launch & post-migration support',
      description:
        'We launch your WordPress website with zero downtime, rollback protection, continuous monitoring, 30 days of dedicated support, and team training.',
      icon: 'rocket',
    },
  ],
};

const COMPARISON_CARDS: MigrationComparisonCard[] = [
  {
    id: 'design-flexibility',
    problemIcon: 'database',
    problemTitle: 'Template & Scalability Limits',
    problemDescription:
      'Squarespace’s closed template system restricts custom functionality, third-party integrations, and advanced performance tuning.',
    solutionIcon: 'shield',
    solutionTitle: 'How We Protect SEO Performance',
    solutionDescription:
      'We review every URL before migration starts, verify redirect behavior, and perform a full crawl test before the DNS cutover happens.',
  },
  {
    id: 'content-consistency',
    problemIcon: 'content',
    problemTitle: 'Content & Media Consistency',
    problemDescription:
      'Squarespace’s block-based export doesn’t preserve all layouts, galleries, or custom CSS cleanly without structured migration.',
    solutionIcon: 'shield',
    solutionTitle: 'How We Protect Content Accuracy',
    solutionDescription:
      'We document every page, blog collection, gallery, and form during discovery and validate everything against the original source.',
  },
  {
    id: 'team-efficiency',
    problemIcon: 'team',
    problemTitle: 'Marketing & Growth Autonomy',
    problemDescription:
      'Growing teams need custom landing pages, advanced SEO tools, and flexible integrations that Squarespace cannot easily support.',
    solutionIcon: 'shield',
    solutionTitle: 'How We Empower Your Team',
    solutionDescription:
      'We build intuitive Gutenberg block patterns tailored to your brand and include live onboarding plus 30 days of Hypercare support.',
  },
];

const COMPARISON_TABLE_ROWS: ComparisonTableRow[] = [
  {
    feature: 'Design & Customization',
    leftValue:
      'Restricted by Squarespace’s grid system and closed template architecture.',
    rightValue:
      'Complete design freedom with custom Gutenberg blocks, themes, and tailored frontend experiences.',
  },
  {
    feature: 'SEO & Technical Control',
    leftValue:
      'Basic built-in SEO settings with limited schema, URL, and server-level optimization.',
    rightValue:
      'Full technical SEO control with Yoast/RankMath, custom schema, and Core Web Vitals tuning.',
  },
  {
    feature: 'Plugin & Extension Ecosystem',
    leftValue:
      'Small closed marketplace of third-party extensions.',
    rightValue:
      'Thousands of WordPress plugins for SEO, caching, eCommerce, memberships, and CRM integrations.',
  },
  {
    feature: 'eCommerce Flexibility',
    leftValue:
      'Fixed checkout flows and transaction limits on lower plans.',
    rightValue:
      'Full WooCommerce flexibility with custom checkouts, payment gateways, and zero platform fees.',
  },
  {
    feature: 'Scalability & Performance',
    leftValue:
      'Shared proprietary hosting with limited caching and backend control.',
    rightValue:
      'Scale on any managed WordPress host with full CDN, caching, and database optimization.',
  },
  {
    feature: 'Ownership & Control',
    leftValue:
      'Proprietary hosted platform where you cannot export full site code.',
    rightValue:
      '100% ownership of your code, database, and hosting infrastructure.',
  },
];

const APPROACH_GRID_SECTION: SvcApproachGridSection = {
  id: 1,
  __component: 'sections.svc-approach-grid',
  pill: 'BENEFITS',
  headingPrefix: 'The Enterprise',
  headingSerif: 'Benefits of WordPress',
  description:
    'Own the platform, shape the roadmap, and scale your website without Squarespace’s limitations.',
  cards: [
    {
      id: 1,
      title: 'Fully Owned Platform',
      description:
        'No closed-platform lock-in. Your website and code belong to you. Extend it, customize it, or switch hosting partners whenever needed.',
      icon: 'key',
    },
    {
      id: 2,
      title: 'Publishing Autonomy',
      description:
        'Gutenberg blocks give marketing teams a flexible visual builder. Create, edit, and launch landing pages without developer bottlenecks.',
      icon: 'edit',
    },
    {
      id: 3,
      title: 'Unlimited Plugin Ecosystem',
      description:
        'Access thousands of WordPress plugins and integrations to extend website functionality without platform limitations.',
      icon: 'plug',
    },
    {
      id: 4,
      title: 'Improved Performance & Scalability',
      description:
        'WordPress allows businesses to scale websites efficiently with better Core Web Vitals, caching, and flexible hosting options.',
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
      question: 'How long does Squarespace to WordPress migration take?',
      answer:
        'The migration timeline depends on your website size and complexity. Small websites usually take 1–2 weeks, while larger sites with custom designs or eCommerce may require additional time.',
    },
    {
      id: 2,
      question: 'Will there be any downtime during migration?',
      answer:
        'No. We build and test your WordPress site in a staging environment and schedule the DNS cutover carefully to ensure zero downtime.',
    },
    {
      id: 3,
      question: 'Is my data and media safe during migration?',
      answer:
        'Yes. We create full backups before starting, transfer all pages, blog posts, and high-resolution media securely, and validate everything before launch.',
    },
    {
      id: 4,
      question: 'Will my SEO rankings be affected after migration?',
      answer:
        'We preserve your URL structure, metadata, canonical tags, and 301 redirects so your search rankings and organic traffic remain protected.',
    },
    {
      id: 5,
      question: 'Can you recreate or improve our Squarespace design in WordPress?',
      answer:
        'Yes. We can either match your existing Squarespace design pixel-for-pixel or refresh it with modern, fast-loading Gutenberg blocks.',
    },
  ],
};

async function SquarespaceToWordpressContent() {
  const [{ data }, pageRes] = await Promise.all([
    getLandingData(),
    getResolvedPageBySlug('squarespace-to-wordpress'),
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
        currentPath="/squarespace-to-wordpress"
        pageType="product"
        services={data?.services}
        products={data?.products}
      />
      <main>
        <MigrationIntro
          badgeText="Squarespace to WordPress Migration Service"
          title={
            <>
              Migrate from Squarespace to
              <br />
              WordPress <em>without Losing SEO,
              <br />
              Data, or Rankings</em>
            </>
          }
          description={
            <>
              Get a Secure, SEO-Safe, and Zero-Downtime Squarespace to WordPress
              <br />
              Migration Handled by Experienced WordPress Experts.
            </>
          }
          features={MIGRATION_FEATURES}
          rightSlot={
            <MigrationEnquiryForm
              title="Squarespace To WordPress Migration"
              submitLabel="Get free migration estimate"
            />
          }
        />

        <MigrationPartnerStrip section={PARTNER_STRIP_SECTION} />

        <MigrationAudit
          badgeText="Free Squarespace Migration Audit"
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
          badgeText="Don’t let a failed migration undermine it."
          title={
            <>
              Moving away from Squarespace is <em>the smart move.</em>
            </>
          }
          intro="In nearly every Squarespace migration, the same three problems surface repeatedly. Here’s how we solve each one."
          cards={COMPARISON_CARDS}
        />

        <MigrationResults
          badgeText="Enterprise platform migrates from"
          title={
            <>
              Squarespace to WordPress with <em>major performance improvements</em>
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
          beforePlatform="Squarespace"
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
              Staying on Squarespace? <em>There’s a Better Alternative.</em>
            </>
          }
          intro="Compare the long-term value of staying on Squarespace vs moving to WordPress."
          leftColumnLabel="Continue with Squarespace"
          rightColumnLabel="Migrate to WordPress"
          rows={COMPARISON_TABLE_ROWS}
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

        <ApproachGridSection section={approachFromStrapi ?? APPROACH_GRID_SECTION} />

        <WhatWeMigrate
          badgeText="What we migrate"
          title={
            <>
              What We Safely Migrate From <em>Squarespace to WordPress</em>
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
          <FaqSection section={FAQ_SECTION} />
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

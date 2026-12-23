import { CaseStudyRenderer } from '@/components/case-studies/CaseStudyRenderer';
import type {
  HeroSection,
  LandingPayload,
  PageItem,
  SvcApproachGridSection,
  SvcCapabilitiesSection,
  SvcCtaSection,
  SvcIntroSection,
} from '@/types/strapi';

const CS_HERO: HeroSection = {
  __component: 'sections.hero',
  variant: 'compact',
  chip: 'CASE STUDY',
  headlinePrefix: 'Jockey\n',
  headlineSerif: 'Case Study',
  headlineSuffix: '',
  description: "Jockey Australia. E-commerce Website Revamp & Mother's Day Campaign",
  primaryCtaLabel: '',
  primaryCtaHref: '',
  secondaryCtaLabel: '',
  secondaryCtaHref: '',
};

const CS_INTRO: SvcIntroSection = {
  __component: 'sections.svc-intro',
  pill: 'CASE STUDY OVERVIEW',
  headingPrefix: 'Jockey Australia ',
  headingSerif: 'E-commerce Revamp',
  headingSuffix: '',
  description:
    'Jockey Australia is a globally recognized innerwear and lifestyle apparel brand serving customers across Australia and New Zealand. The brand is known for delivering premium comfort-focused products with a strong focus on quality, comfort, and modern shopping experiences.',
  ctaLabel: 'Visit the website ↗',
  ctaHref: '#footer-consultation',
  clientOverviewPill: 'CLIENT OVERVIEW',
  clientOverviewHeadingPrefix: 'About ',
  clientOverviewHeadingSerif: 'Jockey Australia',
  clientOverviewCards: [
    {
      icon: 'heart',
      title: 'Premium Innerwear & Lifestyle Brand',
      description:
        'Jockey Australia is a globally recognized innerwear and lifestyle apparel brand serving customers across Australia and New Zealand. The brand is known for delivering premium comfort-focused products with a strong focus on quality, comfort, and modern shopping experiences.',
    },
    {
      icon: 'globe',
      title: 'Magento to Shopify Migration',
      description:
        'As part of its digital transformation strategy, Jockey Australia migrated its existing Magento website to Shopify to create a faster, more scalable, and mobile-first e-commerce experience without losing existing SEO rankings and search visibility.',
    },
    {
      icon: 'settings',
      title: 'Fix Web Issue Integration',
      description:
        "To support the migration and improve website performance during the revamp and Mother's Day campaign launch, the brand utilized Fix Web Issue, a website optimization and performance platform developed by Walstar Technologies.",
    },
    {
      icon: 'target',
      title: 'Project Objective',
      description:
        'The project focused on preserving SEO rankings during the Magento-to-Shopify migration while improving website performance, responsiveness, user experience, and campaign scalability across all devices.',
    },
  ],
};

const CS_META = [
  { title: 'PLATFORM USED', description: 'Shopify, Fix Web Issue & Website Optimization Platform' },
  { title: 'REGION', description: 'Australia & New Zealand' },
  { title: 'INDUSTRY', description: 'Fashion & Apparel / Innerwear & Lifestyle' },
  { title: 'CLIENT SINCE', description: '2024' },
];

const CS_CAPABILITIES: SvcCapabilitiesSection = {
  __component: 'sections.svc-capabilities',
  gridColumns: 'cols_2',
  pill: 'CHALLENGES',
  headingPrefix: 'The Challenges Behind ',
  headingSerif: 'The Revamp',
  showCardCta: false,
  capabilityItems: [
    {
      icon: 'briefcase',
      title: 'Business Challenges',
      description:
        "Migrate from Magento to Shopify smoothly without impacting SEO rankings\nImprove customer engagement and shopping experience\nIncrease campaign visibility and seasonal conversions\nDeliver a premium mobile-first experience\nImprove product discoverability and navigation\nSupport scalable campaign launches and promotional activities\nCreate an emotionally engaging Mother's Day campaign landing experience aligned with the brand's premium identity",
    },
    {
      icon: 'settings',
      title: 'Technical Challenges',
      description:
        'Slow mobile loading speed\nInconsistent responsiveness across devices\nSEO migration and ranking preservation during Magento-to-Shopify transition\nPoor collection organization and navigation flow\nPerformance bottlenecks affecting engagement\nComplex management of campaigns and collections in the previous Magento setup\nBuild a scalable Shopify solution while maintaining existing search rankings and improving speed, usability, and digital performance',
    },
  ],
};

const CS_OUTCOMES: SvcCapabilitiesSection = {
  __component: 'sections.svc-capabilities',
  gridColumns: 'cols_2',
  pill: 'RESULTS',
  headingPrefix: 'Delivering Measurable ',
  headingSerif: 'Results',
  showCardCta: false,
  capabilityItems: [
    {
      icon: 'trending-up',
      title: 'Business Impact',
      description:
        'Successful migration from Magento to Shopify without losing SEO rankings\nImproved mobile shopping experience\nBetter campaign engagement and visibility\nEnhanced customer browsing experience\nStronger premium digital presentation\nImproved product discoverability',
    },
    {
      icon: 'settings',
      title: 'Technical Outcomes',
      description:
        'Faster website performance\nImproved responsiveness across devices\nPreserved search engine rankings after migration\nEnhanced SEO structure and indexing\nOptimized Core Web Vitals\nBetter scalability for future campaigns\nResolution of multiple technical website issues',
    },
  ],
};

const CS_PLATFORM_INTRO: SvcIntroSection = {
  __component: 'sections.svc-intro',
  pill: 'ABOUT THE PLATFORM',
  headingPrefix: 'About ',
  headingSerif: 'Fix Web Issue',
  headingSuffix: '',
  description:
    'Fix Web Issue is a website optimization and performance platform developed by Walstar Technologies to help businesses improve website speed, SEO performance, responsiveness, and user experience during website revamps and platform migrations, including Magento-to-Shopify migrations without affecting existing SEO rankings.',
  ctaLabel: '',
  ctaHref: '',
  clientOverviewCards: [
    {
      icon: 'activity',
      title: 'Technical Issue Identification',
      description:
        'The platform helps identify technical website issues that affect speed, performance, usability, and search visibility.',
    },
    {
      icon: 'gauge',
      title: 'Core Web Vitals Optimization',
      description:
        'Supports Core Web Vitals improvements and helps deliver faster, more responsive website experiences.',
    },
    {
      icon: 'smartphone',
      title: 'Mobile Performance',
      description: 'Improves mobile performance and responsiveness across different devices.',
    },
    {
      icon: 'search',
      title: 'SEO Visibility Preservation',
      description:
        'Helps preserve SEO visibility during website migrations and supports technical SEO improvements.',
    },
  ],
};

const CS_APPROACH: SvcApproachGridSection = {
  __component: 'sections.svc-approach-grid',
  pill: 'KEY CAPABILITIES',
  headingPrefix: 'What Fix Web Issue ',
  headingSerif: 'Delivers',
  description:
    'Fix Web Issue helps businesses create faster, user-friendly, and high-performing websites that improve customer engagement and support long-term digital growth.',
  cards: [
    { icon: 'gauge', title: 'Website Speed Optimization' },
    { icon: 'activity', title: 'Core Web Vitals Improvement' },
    { icon: 'smartphone', title: 'Mobile Responsiveness Enhancement' },
    { icon: 'search', title: 'Technical SEO Optimization' },
    { icon: 'monitor', title: 'Frontend Performance Monitoring' },
    { icon: 'target', title: 'Landing Page and Campaign Optimization' },
    { icon: 'settings', title: 'Ongoing Website Issue Resolution' },
  ],
};

const CS_PLATFORM_CTA: SvcCtaSection = {
  __component: 'sections.svc-cta',
  pill: 'FIX WEB ISSUE',
  headingPrefix: 'Optimize Your Website ',
  headingSerif: 'Performance',
  description1:
    'Identify technical issues, improve Core Web Vitals, boost SEO performance, and create faster digital experiences with Fix Web Issue. Fix Web Issue helps businesses create faster, user-friendly, and high-performing websites that improve customer engagement and support long-term digital growth.',
  btn1Label: 'Start Optimizing Your Website Today ↗',
  btn1Href: '/contact',
  btn2Label: '',
  btn2Href: '',
};

const CS_CTA: SvcCtaSection = {
  __component: 'sections.svc-cta',
  pill: "LET'S TALK",
  headingPrefix: "Let's Build Your ",
  headingSerif: 'Digital Future',
  description1:
    'Whether you need a high-performance website, a scalable mobile application, or a complete digital marketing strategy, Walstar Technologies is ready to help.',
  btn1Label: 'Get free consultation',
  btn1Href: '/contact',
  btn2Label: '',
  btn2Href: '',
};

export function JockeyAustraliaScreen({
  data,
  page,
}: {
  data: LandingPayload;
  page?: PageItem | null;
}) {
  return (
    <CaseStudyRenderer
      data={data}
      page={page}
      defaultLayout="layout_2"
      defaults={{
        hero: CS_HERO,
        intro: CS_INTRO,
        platformIntro: CS_PLATFORM_INTRO,
        meta: CS_META,
        capabilities: CS_CAPABILITIES,
        outcomes: CS_OUTCOMES,
        approach: CS_APPROACH,
        platformCta: CS_PLATFORM_CTA,
        cta: CS_CTA,
      }}
    />
  );
}

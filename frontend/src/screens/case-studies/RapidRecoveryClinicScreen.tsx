import { CaseStudyRenderer } from '@/components/case-studies/CaseStudyRenderer';
import type {
  HeroSection,
  LandingPayload,
  PageItem,
  SvcApproachGridSection,
  SvcCapabilitiesSection,
  SvcCtaSection,
  SvcIntroSection,
  SvcProcessSection,
} from '@/types/strapi';

const CS_HERO: HeroSection = {
  __component: 'sections.hero',
  variant: 'compact',
  chip: 'CASE STUDY',
  headlinePrefix: 'Rapid Recovery Clinic\n',
  headlineSerif: 'Local Growth Campaign',
  headlineSuffix: '',
  description: '',
  primaryCtaLabel: '',
  primaryCtaHref: '',
  secondaryCtaLabel: '',
  secondaryCtaHref: '',
};

const CS_INTRO: SvcIntroSection = {
  __component: 'sections.svc-intro',
  pill: 'OVERVIEW',
  headingPrefix: 'Dominating Google Maps for a\n',
  headingSerif: 'Physiotherapy & Recovery ',
  headingSuffix: 'Clinic in Australia',
  description:
    'Rapid Recovery Clinic needed stronger local search visibility to capture high-intent patients searching for physiotherapy, remedial massage, and pain recovery treatments across its Healesville, Seville, and Ferntree Gully clinics.',
  ctaLabel: 'Discuss a Similar Project ↗',
  ctaHref: '#footer-consultation',
  clientOverviewPill: 'OVERVIEW',
  clientOverviewHeadingPrefix: 'Client ',
  clientOverviewHeadingSerif: 'Overview',
  clientOverviewCards: [
    {
      icon: 'heart',
      title: 'Recovery & Wellness Care',
      description:
        'Healthcare center offering physiotherapy, recovery treatments, and wellness services across multiple Australian suburbs.',
    },
    {
      icon: 'target',
      title: 'Local SEO & Maps Visibility',
      description:
        'Strengthen local pack rankings, standardize citations, and build topical authority for treatment-specific searches.',
    },
  ],
};

const CS_META = [
  { title: 'INDUSTRY', description: 'Medical — Physiotherapy & Recovery' },
  { title: 'REGION', description: 'Australia (Healesville, Seville, Ferntree Gully)' },
  { title: 'SERVICES', description: 'SEO • Local SEO • GMB • Blog Writing' },
  { title: 'ENGAGEMENT', description: '3 Months' },
];

const CS_CAPABILITIES: SvcCapabilitiesSection = {
  __component: 'sections.svc-capabilities',
  gridColumns: 'cols_2',
  pill: 'CHALLENGES',
  headingPrefix: 'The Problems Holding\nBack ',
  headingSerif: 'Local Visibility',
  showCardCta: false,
  capabilityItems: [
    {
      icon: 'briefcase',
      title: 'Business Challenges',
      description:
        'Low visibility in Google Maps and local search results\nHigh competition from established clinics in the area\nInconsistent local citations and directory listings\nLimited organic traffic to key service pages',
    },
    {
      icon: 'settings',
      title: 'Technical Challenges',
      description:
        'Unoptimized Google Business Profile categories and services\nMissing local schema markup and location-specific signals\nWeak internal linking between treatment pages\nSlow mobile page speed affecting local rankings',
    },
  ],
};

const CS_PROCESS: SvcProcessSection = {
  __component: 'sections.svc-process',
  pill: 'STRATEGY & EXECUTION',
  headingPrefix: "Built Around Google's\nLocal ",
  headingSerif: 'Ranking Factors',
  steps: [
    {
      number: '01',
      title: 'Google Business Profile\nOptimization',
      description:
        'Refined primary and secondary categories, service descriptions, and location attributes across all clinic profiles.',
    },
    {
      number: '02',
      title: 'Local Keyword\nTargeting',
      description:
        'In-depth research into high-intent physiotherapy and recovery keywords across target Australian suburbs.',
    },
    {
      number: '03',
      title: 'Citations & NAP\nConsistency',
      description:
        'Cleaned up and standardized Name, Address, and Phone listings across top Australian directories.',
    },
    {
      number: '04',
      title: 'On-Page SEO\nImprovements',
      description:
        'Optimized title tags, meta descriptions, headings, and local schema markup across service pages.',
    },
    {
      number: '05',
      title: 'Review\nStrategy',
      description:
        'Implemented a structured patient review workflow to steadily grow authentic 5-star Google reviews.',
    },
    {
      number: '06',
      title: 'Content & Blog\nWriting',
      description:
        'Published locally relevant recovery guides and treatment articles to capture informational search traffic.',
    },
  ],
};

const CS_APPROACH: SvcApproachGridSection = {
  __component: 'sections.svc-approach-grid',
  pill: 'KEY CAPABILITIES',
  headingPrefix: 'What the Campaign ',
  headingSerif: 'Covers',
  description:
    "Rapid Recovery Clinic's SEO strategy focuses on strengthening local search visibility, improving rankings for treatment and pain-related searches, increasing qualified organic traffic, and building a stronger digital presence across its Healesville, Seville, and Ferntree Gully clinics.",
  cards: [
    { icon: '✓', title: 'Local SEO and organic traffic growth' },
    { icon: '✓', title: 'Location-based keyword visibility improvement' },
    { icon: '✓', title: 'Keyword research and search-intent optimization' },
    { icon: '✓', title: 'Technical SEO and on-page optimization' },
    { icon: '✓', title: 'Service and treatment page optimization' },
    { icon: '✓', title: 'Educational content and blog strategy' },
    { icon: '✓', title: 'Local landing page optimization' },
    { icon: '✓', title: 'Topical authority development' },
  ],
};

const CS_CTA: SvcCtaSection = {
  __component: 'sections.svc-cta',
  pill: "LET'S TALK",
  headingPrefix: "Let's Build Your ",
  headingSerif: 'Digital Future',
  description1:
    'Ready to grow your local visibility and attract more customers? Let our SEO and growth team craft a tailored strategy.',
  btn1Label: 'Connect Us ↗',
  btn1Href: '#footer-consultation',
  btn2Label: 'Get a free consultation ↗',
  btn2Href: '/contact',
};

export function RapidRecoveryClinicScreen({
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
        meta: CS_META,
        capabilities: CS_CAPABILITIES,
        process: CS_PROCESS,
        approach: CS_APPROACH,
        cta: CS_CTA,
      }}
    />
  );
}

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
  headlinePrefix: 'Mirai Clinical Organic Growth\n',
  headlineSerif: 'Case Study',
  headlineSuffix: '',
  description: 'eCommerce · Skincare & Wellness',
  primaryCtaLabel: '',
  primaryCtaHref: '',
  secondaryCtaLabel: '',
  secondaryCtaHref: '',
};

const CS_INTRO: SvcIntroSection = {
  __component: 'sections.svc-intro',
  pill: 'CASE STUDY OVERVIEW',
  headingPrefix: 'Mirai Clinical Organic Growth',
  headingSerif: '',
  headingSuffix: '',
  description:
    'Aging is a privilege that not everyone gets to experience. Mirai Clinical (mr · ai) celebrates it by helping you feel fresh and confident.',
  ctaLabel: 'Visit the website ↗',
  ctaHref: 'https://miraiclinical.com/',
  image: {
    url: '/images/placeholder.png',
    alternativeText: 'Mirai Clinical Organic Growth',
  },
};

const CS_META = [
  { title: 'PROJECT NAME', description: 'Mirai Clinical Organic Growth' },
  { title: 'REGION', description: 'Global' },
  { title: 'INDUSTRY', description: 'eCommerce (Skincare & Wellness)' },
  {
    title: 'PLATFORM USED',
    description:
      'Ahrefs, Google Search Console, Google Analytics, Surfer SEO, Shopify, AEO Content Structuring',
  },
];

const CS_CAPABILITIES: SvcCapabilitiesSection = {
  __component: 'sections.svc-capabilities',
  gridColumns: 'cols_2',
  pill: 'CHALLENGES',
  headingPrefix: 'The Challenges Behind ',
  headingSerif: 'Organic Growth',
  showCardCta: false,
  capabilityItems: [
    {
      icon: 'briefcase',
      title: 'Business Challenges',
      description:
        'Low visibility for non-branded skincare keywords\nHeavy reliance on paid traffic\nLow organic customer acquisition\nLimited authority in competitive skincare niches\nNeed to build customer trust through educational content\nIncrease organic visibility and qualified website traffic',
    },
    {
      icon: 'settings',
      title: 'Technical Challenges',
      description:
        'Poor rankings for relevant non-branded keywords\nLimited topical coverage across key skincare categories\nOn-page SEO optimization gaps\nWeak internal linking and website content structure\nTechnical SEO and crawlability improvements required\nLimited search-engine accessibility and indexation opportunities',
    },
  ],
};

const CS_PROCESS: SvcProcessSection = {
  __component: 'sections.svc-process',
  pill: 'OUR SOLUTION',
  headingPrefix: 'A Combined ',
  headingSerif: 'SEO + AEO Strategy',
  steps: [
    { number: '01', title: 'Keyword Mapping', description: 'Keyword mapping for blogs + product pages.' },
    { number: '02', title: 'Intent Content', description: 'SEO blog content targeting search intent.' },
    { number: '03', title: 'AI Optimization', description: 'Optimization for featured snippets & AI answers.' },
    { number: '04', title: 'Conversational Content', description: 'FAQ-style and conversational content structure.' },
    { number: '05', title: 'Internal Linking', description: 'Improved internal linking for authority flow.' },
    { number: '06', title: 'Local SEO', description: 'Optimization for location-based searches and clinic visibility.' },
  ],
};

const CS_RESULTS: SvcApproachGridSection = {
  __component: 'sections.svc-approach-grid',
  pill: 'RESULTS',
  headingPrefix: 'Driving Measurable ',
  headingSerif: 'Organic Growth',
  description:
    "The SEO + AEO strategy strengthened Mirai Clinical's organic search presence through improved keyword targeting, educational content optimization, and increased visibility across search engines.",
  cards: [
    {
      icon: 'trending-up',
      title: 'Strong Organic Traffic Growth',
      description:
        'Organic traffic showed a sustained upward trend over 12 months, helping Mirai Clinical attract more visitors through organic search.',
    },
    {
      icon: 'search',
      title: 'Page 1 Rankings',
      description:
        "Multiple educational blogs achieved Google Page 1 rankings, increasing the brand's visibility across competitive search queries.",
    },
    {
      icon: 'globe',
      title: 'Increased Non-Branded Visibility',
      description:
        "Improved keyword targeting and content optimization expanded Mirai Clinical's presence across non-branded skincare searches.",
    },
    {
      icon: 'book-open',
      title: 'Consistent Blog Traffic',
      description: 'Strategically optimized blog content continues to generate steady inbound traffic.',
    },
  ],
};

const CS_OUTCOMES: SvcCapabilitiesSection = {
  __component: 'sections.svc-capabilities',
  gridColumns: 'cols_2',
  pill: 'PROJECT OUTCOMES',
  headingPrefix: 'Business Impact & ',
  headingSerif: 'Technical Outcomes',
  showCardCta: false,
  capabilityItems: [
    {
      icon: 'chart-no-axes-combined',
      title: 'Business Impact',
      description:
        'Strong organic traffic growth over 12 months\nIncreased visibility for non-branded skincare searches\nMore keywords achieving Google Page 1 rankings\nConsistent organic traffic from educational blog content\nImproved brand visibility across search and AI-powered answers\nReduced dependency on paid traffic through sustainable organic growth',
    },
    {
      icon: 'settings',
      title: 'Technical Outcomes',
      description:
        'Expanded keyword and topical coverage across skincare queries\nOptimized blog content for SEO and AEO\nImproved internal linking and content structure\nStrengthened on-page SEO across targeted pages\nImproved crawlability, indexing, and search visibility\nBuilt content structured for better AI search visibility',
    },
  ],
};

const CS_APPROACH: SvcApproachGridSection = {
  __component: 'sections.svc-approach-grid',
  pill: 'KEY CAPABILITIES',
  headingPrefix: 'Organic Growth Through Search & ',
  headingSerif: 'Answer Engine Optimization',
  description:
    'Mirai Clinical is a skincare and wellness brand that partnered with Walstar Technologies to strengthen its organic search visibility, increase non-branded traffic, and build long-term digital authority through a strategic SEO + AEO approach.',
  cards: [
    { icon: 'trending-up', title: 'Organic Traffic Growth & SEO Optimization' },
    { icon: 'search', title: 'Non-Branded Keyword Visibility Improvement' },
    { icon: 'target', title: 'Keyword Research & Search-Intent Optimization' },
    { icon: 'settings', title: 'Technical SEO & On-Page Optimization' },
    { icon: 'book-open', title: 'Educational Content & Blog Strategy' },
    { icon: 'award', title: 'Topical Authority Development' },
  ],
};

const CS_CTA: SvcCtaSection = {
  __component: 'sections.svc-cta',
  pill: "LET'S TALK",
  headingPrefix: "Let's Build Your ",
  headingSerif: 'Digital Future',
  description1:
    'Whether you need a high-performance website, a scalable mobile application, or a complete digital marketing strategy, Walstar Technologies is ready to help.',
  btn1Label: 'Connect Us ↗',
  btn1Href: '#footer-consultation',
  btn2Label: 'Get a free consultation ↗',
  btn2Href: '/contact',
};

export function MiraiClinicalScreen({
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
        outcomes: CS_OUTCOMES,
        process: CS_PROCESS,
        resultsSection: CS_RESULTS,
        approach: CS_APPROACH,
        cta: CS_CTA,
      }}
    />
  );
}

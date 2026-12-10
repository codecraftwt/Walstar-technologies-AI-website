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
  chip: 'AIO & AEO CASE STUDY',
  headlinePrefix: 'Steadfast Golf\n',
  headlineSerif: 'AI Search Visibility Program',
  headlineSuffix: '',
  description: '',
  primaryCtaLabel: '',
  primaryCtaHref: '',
  secondaryCtaLabel: '',
  secondaryCtaHref: '',
};

const CS_INTRO: SvcIntroSection = {
  __component: 'sections.svc-intro',
  pill: 'CLIENT OVERVIEW',
  headingPrefix: 'From Zero Organic & AI Visibility to\n',
  headingSerif: 'Cited AI Search Source',
  headingSuffix: '',
  description:
    'Steadfast Golf is an eCommerce brand specializing in custom and carbon fiber golf shafts, helping golfers fit their driver, iron, and wedge shafts to their exact swing profile.\nGolf equipment shoppers research heavily before buying—comparing shafts, flex ratings, and materials on Google and, increasingly, on AI tools like ChatGPT and Gemini before ever visiting a site.',
  ctaLabel: 'Visit the website ↗',
  ctaHref: '#footer-consultation',
  image: {
    url: '/images/placeholder.png',
    alternativeText: 'Steadfast Golf',
  },
  clientOverviewPill: 'OVERVIEW',
  clientOverviewHeadingPrefix: 'Client ',
  clientOverviewHeadingSerif: 'Overview',
  clientOverviewCards: [
    {
      icon: 'heart',
      title: 'Custom & Carbon Fiber Golf Shafts',
      description:
        'Steadfast Golf is an eCommerce brand specializing in custom and carbon fiber golf shafts, helping golfers fit their driver, iron, and wedge shafts to their exact swing profile.',
    },
    {
      icon: 'globe',
      title: 'AI & Search-Driven Buyer Research',
      description:
        'Golf equipment shoppers research heavily before buying—comparing shafts, flex ratings, and materials on Google and, increasingly, on AI tools like ChatGPT and Gemini before ever visiting a site.',
    },
  ],
};

const CS_META = [
  { title: 'INDUSTRY', description: 'eCommerce — Custom Golf Shafts & Equipment' },
  { title: 'REGION', description: 'United States' },
  { title: 'SERVICES', description: 'SEO • Meta Ads • Google Ads' },
  { title: 'CLIENT SINCE', description: 'January 2026 — starting from zero organic & AI presence' },
];

const CS_CAPABILITIES: SvcCapabilitiesSection = {
  __component: 'sections.svc-capabilities',
  gridColumns: 'cols_2',
  pill: 'CHALLENGES',
  headingPrefix: 'The Problems Holding\nBack ',
  headingSerif: 'Visibility',
  showCardCta: false,
  capabilityItems: [
    {
      icon: 'briefcase',
      title: 'Business Challenges',
      description: '• Build SEO & Organic Traffic\n• Establish AI Search Presence',
    },
    {
      icon: 'settings',
      title: 'Technical Challenges',
      description:
        '• Cut Meta Ads CPA: $50 → $30\n• Stand Up a Profitable Google Ads Funnel',
    },
  ],
};

const CS_PROCESS: SvcProcessSection = {
  __component: 'sections.svc-process',
  pill: 'SOLUTION & TECHNOLOGIES',
  headingPrefix: 'AIO, AEO & Paid ',
  headingSerif: 'Growth Execution',
  steps: [
    {
      number: '01',
      title: 'Content & Topical\nAuthority',
      description:
        'Built structured golf shaft and equipment content to establish topical authority.',
    },
    {
      number: '02',
      title: 'Answer Engine\nOptimization',
      description:
        'Optimized content and entity signals for Google AI Overviews, ChatGPT, Gemini, Perplexity & Copilot.',
    },
    {
      number: '03',
      title: 'Ahrefs — Site Explorer\n& Brand Radar',
      description:
        'Analyzed organic visibility, backlinks, competitors, and brand mentions across search and AI-driven platforms.',
    },
    {
      number: '04',
      title: 'Google Search\nConsole',
      description:
        'Monitored search performance, indexing, keyword visibility, and technical SEO health.',
    },
    {
      number: '05',
      title: 'Schema / Structured\nData Markup',
      description:
        'Implemented structured data to help search engines better understand and display website content.',
    },
    {
      number: '06',
      title: 'AI Overview & LLM\nCitation Tracking',
      description:
        'Tracked brand visibility and citations across AI search results and large language model responses.',
    },
  ],
};

const CS_APPROACH: SvcApproachGridSection = {
  __component: 'sections.svc-approach-grid',
  pill: 'RESULTS',
  headingPrefix: 'Measurable ',
  headingSerif: 'Impact & Results',
  description: '',
  cards: [],
};

const CS_RESULTS = [
  {
    value: '171',
    label: 'AI Overview Appearances',
    description:
      "Steadfast Golf is now appearing across AI-powered search experiences, increasing the brand's visibility.",
  },
  {
    value: '815',
    label: 'Organic Traffic',
    description:
      'A growing stream of organic visitors is discovering Steadfast Golf through relevant search queries.',
  },
  {
    value: '361',
    label: 'Organic Keywords',
    description:
      'The website now ranks for hundreds of search terms related to golf shafts, custom fitting.',
  },
  {
    value: '455',
    label: 'Referring Domains',
    description:
      "A strong backlink profile from hundreds of referring domains has helped strengthen Steadfast Golf's online authority.",
  },
];

const CS_CTA: SvcCtaSection = {
  __component: 'sections.svc-cta',
  pill: "LET'S TALK",
  headingPrefix: "Let's Build Your ",
  headingSerif: 'Digital Future',
  description1:
    'Ready to grow your organic, AI search, and paid acquisition performance? Let our team craft a tailored strategy.',
  btn1Label: 'Connect Us ↗',
  btn1Href: '#footer-consultation',
  btn2Label: 'Get a free consultation ↗',
  btn2Href: '/contact',
};

export function SteadfastGolfScreen({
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
      defaultLayout="layout_1"
      defaults={{
        hero: CS_HERO,
        intro: CS_INTRO,
        meta: CS_META,
        capabilities: CS_CAPABILITIES,
        process: CS_PROCESS,
        approach: CS_APPROACH,
        results: CS_RESULTS,
        cta: CS_CTA,
      }}
    />
  );
}

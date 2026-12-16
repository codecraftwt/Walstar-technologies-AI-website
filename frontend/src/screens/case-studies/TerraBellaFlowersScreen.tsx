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
  headlinePrefix: 'Terra Bella Flowers\n',
  headlineSerif: 'Google Ads Strategy & Management',
  headlineSuffix: '',
  description: '',
  primaryCtaLabel: '',
  primaryCtaHref: '',
  secondaryCtaLabel: '',
  secondaryCtaHref: '',
};

const CS_INTRO: SvcIntroSection = {
  __component: 'sections.svc-intro',
  pill: 'CASE STUDY OVERVIEW',
  headingPrefix: 'Turning a Floral Gifting Brand Into a ',
  headingSerif: 'Scalable, High-ROAS Growth Engine',
  headingSuffix: '',
  description:
    'Terra Bella Flowers is an online floral brand offering premium flower arrangements for gifting occasions from birthdays and anniversaries to everyday celebrations. The business relies heavily on paid advertising to drive demand, especially during peak gifting seasons.',
  ctaLabel: 'Visit the website ↗',
  ctaHref: '#footer-consultation',
  clientOverviewPill: 'OVERVIEW',
  clientOverviewHeadingPrefix: 'Client ',
  clientOverviewHeadingSerif: 'Overview',
  clientOverviewCards: [
    {
      icon: 'heart',
      title: 'Floral Gifting & Paid Acquisition',
      description:
        'By restructuring campaigns around a full-funnel Google Ads architecture and weekly data-driven optimization, Terra Bella Flowers achieved consistent, scalable month-over-month growth.',
    },
    {
      icon: 'target',
      title: 'Technologies & Tools',
      description: 'Google Ads • Google Analytics • Google Tag Manager',
    },
  ],
};

const CS_META = [
  { title: 'INDUSTRY', description: 'eCommerce — Floral & Gifting' },
  { title: 'REGION', description: 'Global' },
  { title: 'SERVICES', description: 'Google Ads Strategy & Management' },
  { title: 'CLIENT SINCE', description: '1 Year' },
];

const CS_CAPABILITIES: SvcCapabilitiesSection = {
  __component: 'sections.svc-capabilities',
  gridColumns: 'cols_2',
  pill: 'CHALLENGES',
  headingPrefix: 'Business & ',
  headingSerif: 'Technical Challenges',
  showCardCta: false,
  capabilityItems: [
    {
      icon: 'briefcase',
      title: 'Business Challenges',
      description:
        'Build a scalable ad funnel: Structured campaigns and ad groups that could grow with demand.\nAlign ads with user intent: Matched messaging and offers to each stage of the buyer journey.\nContinuous testing: Ongoing experimentation across creatives and audience segments.\nData-driven optimization: Weekly performance reviews guided every budget and bid decision.',
    },
    {
      icon: 'settings',
      title: 'Technical Challenges',
      description:
        'Inconsistent ROAS: Return on ad spend fluctuated sharply from week to week, making budget planning difficult.\nRising Cost per Acquisition: CPA crept upward as competition for floral & gifting keywords intensified.\nNo Structured Funnel: Campaigns targeted all users the same way, with no clear path from awareness to purchase.\nLimited Scalability: Without a repeatable structure, the account couldn’t scale spend without eroding efficiency.',
    },
  ],
};

const CS_PROCESS: SvcProcessSection = {
  __component: 'sections.svc-process',
  pill: 'SOLUTION & TECHNOLOGIES',
  headingPrefix: 'Full-Funnel Google Ads & ',
  headingSerif: 'Analytics Execution',
  steps: [
    {
      number: '01',
      title: 'Awareness',
      description:
        'Built top-of-funnel campaigns to introduce Terra Bella Flowers to new floral gifting audiences.',
    },
    {
      number: '02',
      title: 'Consideration & Retargeting',
      description:
        'Re-engaged browsers and cart abandoners with tailored messaging across gifting occasions.',
    },
    {
      number: '03',
      title: 'High-Intent Conversions',
      description:
        'Captured ready-to-buy shoppers searching for premium flower arrangements and occasion gifting.',
    },
    {
      number: '04',
      title: 'Google Ads',
      description:
        'Creating and optimizing targeted Google Ads campaigns to drive qualified traffic, leads, and conversions.',
    },
    {
      number: '05',
      title: 'Google Analytics',
      description:
        'Tracking website performance, user behavior, traffic sources, and conversions using Google Analytics.',
    },
    {
      number: '06',
      title: 'Google Tag Manager',
      description:
        'Managing tracking tags, events, and conversion scripts efficiently through Google Tag Manager without frequent code changes.',
    },
  ],
};

const CS_RESULTS = [
  {
    value: '$224',
    label: 'AD Spend',
    description:
      'A highly optimized campaign structure allowed the brand to generate meaningful sales.',
  },
  {
    value: '5,378.80%',
    label: 'Actual ROAS',
    description:
      'The campaigns produced an outstanding return on advertising investment, demonstrating the impact of stronger targeting.',
  },
  {
    value: '71',
    label: 'Purchases / Sales',
    description:
      'The strategy successfully converted high-intent shoppers into paying customers, generating consistent purchase activity.',
  },
  {
    value: '$12K',
    label: 'Conversion Value',
    description:
      'Optimized campaigns generated approximately $12,000 in attributed conversion value, turning a small advertising investment.',
  },
];

const CS_APPROACH: SvcApproachGridSection = {
  __component: 'sections.svc-approach-grid',
  pill: 'KEY CAPABILITIES',
  headingPrefix: 'A Scalable, ',
  headingSerif: 'High-ROAS Growth Engine.',
  description:
    "By implementing a full-funnel Google Ads strategy, we transformed Terra Bella Flowers' campaigns into a scalable, high-ROAS growth engine reducing costs while increasing revenue.",
  cards: [
    { icon: '✓', title: 'Significant increase in purchase volume & sales' },
    { icon: '✓', title: 'Improved conversion value, last 6 months vs. previous' },
    { icon: '✓', title: 'Higher ROAS driven by structured funnel targeting' },
    { icon: '✓', title: 'Reduced Cost per Acquisition (CPA)' },
    { icon: '✓', title: 'More consistent, scalable performance month over month' },
  ],
};

const CS_CTA: SvcCtaSection = {
  __component: 'sections.svc-cta',
  pill: "LET'S TALK",
  headingPrefix: "Let's Build Your ",
  headingSerif: 'Digital Future',
  description1:
    'Ready to scale your paid acquisition and achieve consistent ROAS? Let our team craft a tailored strategy.',
  btn1Label: 'Connect Us ↗',
  btn1Href: '#footer-consultation',
  btn2Label: 'Get a free consultation ↗',
  btn2Href: '/contact',
};

export function TerraBellaFlowersScreen({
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
        results: CS_RESULTS,
        approach: CS_APPROACH,
        cta: CS_CTA,
      }}
    />
  );
}

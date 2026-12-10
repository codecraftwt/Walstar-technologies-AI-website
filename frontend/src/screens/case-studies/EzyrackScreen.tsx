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
  headlinePrefix: 'Ezyrack\n',
  headlineSerif: 'Case Study',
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
  headingPrefix: 'Digital Solution for\n',
  headingSerif: 'Ezyrack',
  headingSuffix: '',
  description: 'Building scalable, high-performance websites with responsive layouts and advanced content management capabilities.',
  ctaLabel: 'Visit the website ↗',
  ctaHref: '#footer-consultation',
  image: {
    url: '/images/placeholder.png',
    alternativeText: 'Ezyrack',
  },
};

const CS_META = [
  { title: 'INDUSTRY', description: 'Home & Storage' },
  { title: 'REGION', description: 'Australia' },
  { title: 'SERVICES', description: 'Shopify • E-Commerce • UI/UX' },
  { title: 'STATUS', description: 'Delivered' },
];

const CS_CAPABILITIES: SvcCapabilitiesSection = {
  __component: 'sections.svc-capabilities',
  gridColumns: 'cols_2',
  pill: 'CHALLENGES',
  headingPrefix: 'The Problems Holding\nBack ',
  headingSerif: 'Growth',
  showCardCta: false,
  capabilityItems: [
    {
      icon: 'briefcase',
      title: 'Business Challenges',
      description: '• Ezyrack - Walstar Technologies Skip to content We Do Things That Matter Ezyrack Product Launch & E-Commerce Growth EzyRack: Creating a High-Converting Digital Storefront for a Revolutionary Storage System EzyRack approached us with the goal of launching a p...\n• UI/UX Design & Conversion Optimization\n• CMS Architecture & Content Management',
    },
    {
      icon: 'settings',
      title: 'Technical Challenges',
      description: '• Analytics & Tracking Integration\n• As a new storage solution entering the market, EzyRack needed a website that could educate visitors about the benefits of modular storage while differentiating itself from traditional shelving products.\n• The storage system offers multiple configurations and customization options. Presenting these possibilities in a simple, user-friendly format was critical to helping customers understand the product\'s value.',
    },
  ],
};

const CS_PROCESS: SvcProcessSection = {
  __component: 'sections.svc-process',
  pill: 'STRATEGY',
  headingPrefix: 'Built Around ',
  headingSerif: 'Measurable Results',
  steps: [
    { number: '01', title: 'Discovery &\nAudit', description: 'Creating modern user experiences and interactive design prototypes.' },
    { number: '02', title: 'UX & Architecture\nPlanning', description: 'Implementing data-driven optimization strategies to improve visibility and conversion performance.' },
    { number: '03', title: 'Design &\nBranding', description: 'Prev SIRO Onhand Solution Next Let’s Build your Digital Future Whether you need a high-performance website, a scalable mobile application, or a complete digital marketing strategy, Walstar Technologies is ready to help. Connect Us Scroll to Top Request a Qu...' },
    { number: '04', title: 'Core\nDevelopment', description: 'Business Name' },
    { number: '05', title: 'SEO & Speed\nOptimization', description: 'Service Required Select Services Wordpress Shopify' },
    { number: '06', title: 'QA & Launch\nSupport', description: 'Project details' },
  ],
};

const CS_APPROACH: SvcApproachGridSection = {
  __component: 'sections.svc-approach-grid',
  pill: 'KEY CAPABILITIES',
  headingPrefix: 'What the Project ',
  headingSerif: 'Delivers',
  description:
    'The Ezyrack engagement focused on delivering a high-performing, user-centric digital experience that drives measurable business outcomes.',
  cards: [
    { icon: '✓', title: 'Ezyrack - Walstar Technologies Skip to content We Do Things That Matter Ezyrack Product Launch & E-Commerce Growth EzyRack: Creating a High-Converting Digital Storefront for a Revolutionary Storage System EzyRack approached us with the goal of launching a p...' },
    { icon: '✓', title: 'UI/UX Design & Conversion Optimization' },
    { icon: '✓', title: 'CMS Architecture & Content Management' },
    { icon: '✓', title: 'Analytics & Tracking Integration' },
    { icon: '✓', title: 'As a new storage solution entering the market, EzyRack needed a website that could educate visitors about the benefits of modular storage while differentiating itself from traditional shelving products.' },
    { icon: '✓', title: 'The storage system offers multiple configurations and customization options. Presenting these possibilities in a simple, user-friendly format was critical to helping customers understand the product\'s value.' },
    { icon: '✓', title: 'Client Overview' },
    { icon: '✓', title: 'Business Challenges' },
  ],
};

const CS_CTA: SvcCtaSection = {
  __component: 'sections.svc-cta',
  pill: "LET'S TALK",
  headingPrefix: "Let's Build Your ",
  headingSerif: 'Digital Future',
  description1:
    'Ready to elevate your digital presence and drive real results? Let our team craft a tailored solution.',
  btn1Label: 'Connect Us ↗',
  btn1Href: '#footer-consultation',
  btn2Label: 'Get a free consultation ↗',
  btn2Href: '/contact',
};

export function EzyrackScreen({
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
        cta: CS_CTA,
      }}
    />
  );
}

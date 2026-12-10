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
  headlinePrefix: 'AGE Defy\n',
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
  headingSerif: 'AGE Defy',
  headingSuffix: '',
  description: 'Building scalable e-commerce stores designed to maximize sales, performance, and customer experience.',
  ctaLabel: 'Visit the website ↗',
  ctaHref: '#footer-consultation',
  image: {
    url: '/images/placeholder.png',
    alternativeText: 'AGE Defy',
  },
};

const CS_META = [
  { title: 'INDUSTRY', description: 'Wellness & Longevity' },
  { title: 'REGION', description: 'Global' },
  { title: 'SERVICES', description: 'Shopify • E-Commerce • Branding' },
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
      description: '• AGE Defy - Walstar Technologies Skip to content We Do Things That Matter AGE Defy E-Commerce Growth & Brand Transformation Premium Shopify Store Development for Shop Defy We partnered with Shop Defy to create a modern Shopify store that delivers a seamless ...\n• Product Page Design & Optimization\n• Conversion Rate Optimization',
    },
    {
      icon: 'settings',
      title: 'Technical Challenges',
      description: '• Third-Party App Integration\n• The wellness and skincare industry is highly competitive. The website needed to establish credibility and clearly communicate product benefits to convert first-time visitors into customers.\n• The client wanted a clean and premium design that would highlight product quality while simplifying the customer decision-making process.',
    },
  ],
};

const CS_PROCESS: SvcProcessSection = {
  __component: 'sections.svc-process',
  pill: 'STRATEGY',
  headingPrefix: 'Built Around ',
  headingSerif: 'Measurable Results',
  steps: [
    { number: '01', title: 'Discovery &\nAudit', description: 'Designing intuitive user experiences that improve customer engagement and purchasing behavior.' },
    { number: '02', title: 'UX & Architecture\nPlanning', description: 'Improving visibility, loading speeds, and overall store performance to support long-term growth.' },
    { number: '03', title: 'Design &\nBranding', description: 'Prev Macwell Ever by X Next Let’s Build your Digital Future Whether you need a high-performance website, a scalable mobile application, or a complete digital marketing strategy, Walstar Technologies is ready to help. Connect Us Scroll to Top Request a Quote...' },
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
    'The AGE Defy engagement focused on delivering a high-performing, user-centric digital experience that drives measurable business outcomes.',
  cards: [
    { icon: '✓', title: 'AGE Defy - Walstar Technologies Skip to content We Do Things That Matter AGE Defy E-Commerce Growth & Brand Transformation Premium Shopify Store Development for Shop Defy We partnered with Shop Defy to create a modern Shopify store that delivers a seamless ...' },
    { icon: '✓', title: 'Product Page Design & Optimization' },
    { icon: '✓', title: 'Conversion Rate Optimization' },
    { icon: '✓', title: 'Third-Party App Integration' },
    { icon: '✓', title: 'The wellness and skincare industry is highly competitive. The website needed to establish credibility and clearly communicate product benefits to convert first-time visitors into customers.' },
    { icon: '✓', title: 'The client wanted a clean and premium design that would highlight product quality while simplifying the customer decision-making process.' },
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

export function AgeDefyScreen({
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

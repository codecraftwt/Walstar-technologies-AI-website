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
  headlinePrefix: 'AlcoEaze\n',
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
  headingSerif: 'AlcoEaze',
  headingSuffix: '',
  description: 'Building scalable e-commerce experiences optimized for customer acquisition and retention.',
  ctaLabel: 'Visit the website ↗',
  ctaHref: '#footer-consultation',
  image: {
    url: '/images/placeholder.png',
    alternativeText: 'AlcoEaze',
  },
};

const CS_META = [
  { title: 'INDUSTRY', description: 'Health & Wellness' },
  { title: 'REGION', description: 'United States' },
  { title: 'SERVICES', description: 'Shopify • CRO • E-Commerce' },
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
      description: '• AlcoEaze - Walstar Technologies Skip to content We Do Things That Matter AlcoEaze E-Commerce Growth & Consumer Wellness AlcoEaze: Creating a Premium Shopify Experience We partnered with AlcoEaze to build a conversion-focused Shopify store that effectively c...\n• Conversion Rate Optimization (CRO)\n• Mobile-First Responsive Development',
    },
    {
      icon: 'settings',
      title: 'Technical Challenges',
      description: '• Speed & Performance Optimization\n• Many visitors were unfamiliar with recovery gummies and needed clear explanations about how the product works, its ingredients, and its benefits.\n• As a health and wellness product, the website needed to establish credibility through ingredient transparency, scientific positioning, and customer-focused messaging.',
    },
  ],
};

const CS_PROCESS: SvcProcessSection = {
  __component: 'sections.svc-process',
  pill: 'STRATEGY',
  headingPrefix: 'Built Around ',
  headingSerif: 'Measurable Results',
  steps: [
    { number: '01', title: 'Discovery &\nAudit', description: 'Designing intuitive customer journeys that improve engagement and increase sales.' },
    { number: '02', title: 'UX & Architecture\nPlanning', description: 'Implementing technical SEO and speed improvements to support long-term growth.' },
    { number: '03', title: 'Design &\nBranding', description: 'Prev NAMA Fred.ai Next Let’s Build your Digital Future Whether you need a high-performance website, a scalable mobile application, or a complete digital marketing strategy, Walstar Technologies is ready to help. Connect Us Scroll to Top Request a Quote Firs...' },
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
    'The AlcoEaze engagement focused on delivering a high-performing, user-centric digital experience that drives measurable business outcomes.',
  cards: [
    { icon: '✓', title: 'AlcoEaze - Walstar Technologies Skip to content We Do Things That Matter AlcoEaze E-Commerce Growth & Consumer Wellness AlcoEaze: Creating a Premium Shopify Experience We partnered with AlcoEaze to build a conversion-focused Shopify store that effectively c...' },
    { icon: '✓', title: 'Conversion Rate Optimization (CRO)' },
    { icon: '✓', title: 'Mobile-First Responsive Development' },
    { icon: '✓', title: 'Speed & Performance Optimization' },
    { icon: '✓', title: 'Many visitors were unfamiliar with recovery gummies and needed clear explanations about how the product works, its ingredients, and its benefits.' },
    { icon: '✓', title: 'As a health and wellness product, the website needed to establish credibility through ingredient transparency, scientific positioning, and customer-focused messaging.' },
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

export function AlcoEazeScreen({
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

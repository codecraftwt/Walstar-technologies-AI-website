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
  headlinePrefix: 'Ever by X\n',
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
  headingSerif: 'Ever by X',
  headingSuffix: '',
  description: 'Building scalable and high-performing e-commerce stores optimized for fashion brands.',
  ctaLabel: 'Visit the website ↗',
  ctaHref: '#footer-consultation',
  image: {
    url: '/images/placeholder.png',
    alternativeText: 'Ever by X',
  },
};

const CS_META = [
  { title: 'INDUSTRY', description: 'Luxury Fashion' },
  { title: 'REGION', description: 'Global' },
  { title: 'SERVICES', description: 'Shopify Plus • Custom Theme • UI/UX' },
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
      description: '• Ever by X - Walstar Technologies Skip to content Fashion E-Commerce & Premium Brand Growth Ever by X Fashion E-Commerce & Premium Brand Growth Ever by X: Creating a High-Converting Shopify Store for a Luxury Multiwear Fashion Brand Ever by X approached us w...\n• Mobile-First Responsive Design\n• Shopify App Integration',
    },
    {
      icon: 'settings',
      title: 'Technical Challenges',
      description: '• Speed & Performance Optimization\n• The brand\'s multiwear garments offer numerous styling possibilities. The challenge was presenting these features clearly without overwhelming visitors.\n• The website needed to reflect the premium quality of the products while maintaining a clean and sophisticated shopping experience.',
    },
  ],
};

const CS_PROCESS: SvcProcessSection = {
  __component: 'sections.svc-process',
  pill: 'STRATEGY',
  headingPrefix: 'Built Around ',
  headingSerif: 'Measurable Results',
  steps: [
    { number: '01', title: 'Discovery &\nAudit', description: 'Designing elegant customer journeys focused on engagement and conversions.' },
    { number: '02', title: 'UX & Architecture\nPlanning', description: 'Improving search visibility, user experience, and store performance.' },
    { number: '03', title: 'Design &\nBranding', description: 'Prev AGE Defy NAMA Next Let’s Build your Digital Future Whether you need a high-performance website, a scalable mobile application, or a complete digital marketing strategy, Walstar Technologies is ready to help. Connect Us Scroll to Top Request a Quote Fir...' },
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
    'The Ever by X engagement focused on delivering a high-performing, user-centric digital experience that drives measurable business outcomes.',
  cards: [
    { icon: '✓', title: 'Ever by X - Walstar Technologies Skip to content Fashion E-Commerce & Premium Brand Growth Ever by X Fashion E-Commerce & Premium Brand Growth Ever by X: Creating a High-Converting Shopify Store for a Luxury Multiwear Fashion Brand Ever by X approached us w...' },
    { icon: '✓', title: 'Mobile-First Responsive Design' },
    { icon: '✓', title: 'Shopify App Integration' },
    { icon: '✓', title: 'Speed & Performance Optimization' },
    { icon: '✓', title: 'The brand\'s multiwear garments offer numerous styling possibilities. The challenge was presenting these features clearly without overwhelming visitors.' },
    { icon: '✓', title: 'The website needed to reflect the premium quality of the products while maintaining a clean and sophisticated shopping experience.' },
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

export function EverByXScreen({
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

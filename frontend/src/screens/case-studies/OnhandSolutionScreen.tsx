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
  headlinePrefix: 'Onhand Solution\n',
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
  headingSerif: 'Onhand Solution',
  headingSuffix: '',
  description: 'Built a modern, responsive, and high-performance website using Framer with optimized layouts and interactive components.',
  ctaLabel: 'Visit the website ↗',
  ctaHref: '#footer-consultation',
  image: {
    url: '/images/placeholder.png',
    alternativeText: 'Onhand Solution',
  },
};

const CS_META = [
  { title: 'INDUSTRY', description: 'Business Services' },
  { title: 'REGION', description: 'Global' },
  { title: 'SERVICES', description: 'Web Development • Digitalization' },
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
      description: '• Onhand Solution - Walstar Technologies Skip to content We Do Things That Matters Onhand Solution Technology & Business Solutions OnHand Solution – Digital Business Platform OnHand Solution is a technology-driven company providing modern software products an...\n• Responsive Website Design\n• SEO Optimization',
    },
    {
      icon: 'settings',
      title: 'Technical Challenges',
      description: '• CMS Implementation\n• Performance Optimization\n• Establish a professional online presence that builds trust with prospective clients.',
    },
  ],
};

const CS_PROCESS: SvcProcessSection = {
  __component: 'sections.svc-process',
  pill: 'STRATEGY',
  headingPrefix: 'Built Around ',
  headingSerif: 'Measurable Results',
  steps: [
    { number: '01', title: 'Discovery &\nAudit', description: 'Implemented scalable content management capabilities for services, company updates, and future business growth.' },
    { number: '02', title: 'UX & Architecture\nPlanning', description: 'Applied technical SEO best practices, metadata optimization, and search-friendly website architecture.' },
    { number: '03', title: 'Design &\nBranding', description: 'Prev Ezyrack Itinerary Insiders Next Let’s Build your Digital Future Whether you need a high-performance website, a scalable mobile application, or a complete digital marketing strategy, Walstar Technologies is ready to help. Connect Us Scroll to Top Reques...' },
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
    'The Onhand Solution engagement focused on delivering a high-performing, user-centric digital experience that drives measurable business outcomes.',
  cards: [
    { icon: '✓', title: 'Onhand Solution - Walstar Technologies Skip to content We Do Things That Matters Onhand Solution Technology & Business Solutions OnHand Solution – Digital Business Platform OnHand Solution is a technology-driven company providing modern software products an...' },
    { icon: '✓', title: 'Responsive Website Design' },
    { icon: '✓', title: 'SEO Optimization' },
    { icon: '✓', title: 'CMS Implementation' },
    { icon: '✓', title: 'Performance Optimization' },
    { icon: '✓', title: 'Establish a professional online presence that builds trust with prospective clients.' },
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

export function OnhandSolutionScreen({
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

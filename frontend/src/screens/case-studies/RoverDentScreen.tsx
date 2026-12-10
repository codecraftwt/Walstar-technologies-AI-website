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
  headlinePrefix: 'RoverDent\n',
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
  headingSerif: 'RoverDent',
  headingSuffix: '',
  description: 'Next Let’s Build your Digital Future Whether you need a high-performance website, a scalable mobile application, or a complete digital marketing strategy, Walstar Technologies is ready to help. Connect Us Scroll to Top Request a Quote First Name Last Name B...',
  ctaLabel: 'Visit the website ↗',
  ctaHref: '#footer-consultation',
  image: {
    url: '/images/placeholder.png',
    alternativeText: 'RoverDent',
  },
};

const CS_META = [
  { title: 'INDUSTRY', description: 'Pet Care & Dental' },
  { title: 'REGION', description: 'Global' },
  { title: 'SERVICES', description: 'Web Development • E-Commerce' },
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
      description: '• RoverDent – AI-Powered Dental Practice Management Skip to content We Do Things That Matters RoverDent Healthcare Technology RoverDent — AI-Powered Dental Practice Management Walstar Technologies designed an intelligent platform unifying patient engagement, ...\n• End-to-end UI/UX design\n• Design system creation',
    },
    {
      icon: 'settings',
      title: 'Technical Challenges',
      description: '• Workflow optimization for front desk teams\n• AI chat & voice assistant experience design\n• Insurance and billing dashboards',
    },
  ],
};

const CS_PROCESS: SvcProcessSection = {
  __component: 'sections.svc-process',
  pill: 'STRATEGY',
  headingPrefix: 'Built Around ',
  headingSerif: 'Measurable Results',
  steps: [
    { number: '01', title: 'Discovery &\nAudit', description: 'Business Name' },
    { number: '02', title: 'UX & Architecture\nPlanning', description: 'Service Required Select Services Wordpress Shopify' },
    { number: '03', title: 'Design &\nBranding', description: 'Crafted a cohesive visual identity and responsive interface aligned with RoverDent.' },
    { number: '04', title: 'Core\nDevelopment', description: 'Built a high-performance, scalable solution using modern web best practices.' },
    { number: '05', title: 'SEO & Speed\nOptimization', description: 'Optimized metadata, semantic structure, and asset loading for strong search visibility.' },
    { number: '06', title: 'QA & Launch\nSupport', description: 'Conducted thorough cross-device testing and ensured a smooth production rollout.' },
  ],
};

const CS_APPROACH: SvcApproachGridSection = {
  __component: 'sections.svc-approach-grid',
  pill: 'KEY CAPABILITIES',
  headingPrefix: 'What the Project ',
  headingSerif: 'Delivers',
  description:
    'The RoverDent engagement focused on delivering a high-performing, user-centric digital experience that drives measurable business outcomes.',
  cards: [
    { icon: '✓', title: 'RoverDent – AI-Powered Dental Practice Management Skip to content We Do Things That Matters RoverDent Healthcare Technology RoverDent — AI-Powered Dental Practice Management Walstar Technologies designed an intelligent platform unifying patient engagement, ...' },
    { icon: '✓', title: 'End-to-end UI/UX design' },
    { icon: '✓', title: 'Design system creation' },
    { icon: '✓', title: 'Workflow optimization for front desk teams' },
    { icon: '✓', title: 'AI chat & voice assistant experience design' },
    { icon: '✓', title: 'Insurance and billing dashboards' },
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

export function RoverDentScreen({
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

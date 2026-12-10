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
  headlinePrefix: 'SIRO\n',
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
  headingSerif: 'SIRO',
  headingSuffix: '',
  description: 'Designed and developed a modern, high-performance website using Framer, enabling rapid deployment, responsive layouts, and seamless user experiences across all devices.',
  ctaLabel: 'Visit the website ↗',
  ctaHref: '#footer-consultation',
  image: {
    url: '/images/placeholder.png',
    alternativeText: 'SIRO',
  },
};

const CS_META = [
  { title: 'INDUSTRY', description: 'Consulting & Advisory' },
  { title: 'REGION', description: 'Global' },
  { title: 'SERVICES', description: 'Web Design • Strategy • Development' },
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
      description: '• SIRO - Walstar Technologies Skip to content We Do Things That Matters SIRO Siro – Strategic Growth Advisory Platform Siro is a premium strategic growth advisory firm helping enterprise leaders and growth-stage companies build institutional-grade revenue sys...\n• Present complex advisory services in a clear and compelling format.\n• Differentiate the firm from traditional consulting agencies.',
    },
    {
      icon: 'settings',
      title: 'Technical Challenges',
      description: '• Communicate measurable business outcomes without publishing detailed client case studies.\n• Create a premium executive-level design experience.\n• Optimize performance despite rich visual content.',
    },
  ],
};

const CS_PROCESS: SvcProcessSection = {
  __component: 'sections.svc-process',
  pill: 'STRATEGY',
  headingPrefix: 'Built Around ',
  headingSerif: 'Measurable Results',
  steps: [
    { number: '01', title: 'Discovery &\nAudit', description: 'Prev AI Fitness Coaching Platform Ezyrack Next Let’s Build your Digital Future Whether you need a high-performance website, a scalable mobile application, or a complete digital marketing strategy, Walstar Technologies is ready to help. Connect Us Scroll to ...' },
    { number: '02', title: 'UX & Architecture\nPlanning', description: 'Business Name' },
    { number: '03', title: 'Design &\nBranding', description: 'Service Required Select Services Wordpress Shopify' },
    { number: '04', title: 'Core\nDevelopment', description: 'Project details' },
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
    'The SIRO engagement focused on delivering a high-performing, user-centric digital experience that drives measurable business outcomes.',
  cards: [
    { icon: '✓', title: 'SIRO - Walstar Technologies Skip to content We Do Things That Matters SIRO Siro – Strategic Growth Advisory Platform Siro is a premium strategic growth advisory firm helping enterprise leaders and growth-stage companies build institutional-grade revenue sys...' },
    { icon: '✓', title: 'Present complex advisory services in a clear and compelling format.' },
    { icon: '✓', title: 'Differentiate the firm from traditional consulting agencies.' },
    { icon: '✓', title: 'Communicate measurable business outcomes without publishing detailed client case studies.' },
    { icon: '✓', title: 'Create a premium executive-level design experience.' },
    { icon: '✓', title: 'Optimize performance despite rich visual content.' },
    { icon: '✓', title: 'Technical Challenges' },
    { icon: '✓', title: 'Premium Executive-Level Website Design' },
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

export function SiroScreen({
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

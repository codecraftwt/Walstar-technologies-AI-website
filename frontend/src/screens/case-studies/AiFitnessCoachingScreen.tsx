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
  headlinePrefix: 'AI Fitness Coaching Platform\n',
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
  headingSerif: 'AI Fitness Coaching Platform',
  headingSuffix: '',
  description: 'Building scalable, high-performance websites with modern design systems and flexible content management.',
  ctaLabel: 'Visit the website ↗',
  ctaHref: '#footer-consultation',
  image: {
    url: '/images/placeholder.png',
    alternativeText: 'AI Fitness Coaching Platform',
  },
};

const CS_META = [
  { title: 'INDUSTRY', description: 'Fitness & AI' },
  { title: 'REGION', description: 'Global' },
  { title: 'SERVICES', description: 'Web Platform • AI Integration • UI/UX' },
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
      description: '• AI Fitness Coaching Platform - Walstar Technologies Skip to content We Do Things That Matter AI Fitness Coaching Platform Fitness Technology & Digital Innovation AI Fitness Coaching Platform: Transforming Personal Training with Smart Technology Chairon appr...\n• UI/UX Design & User Journey Optimization\n• SEO Optimization (On-Page SEO Setup)',
    },
    {
      icon: 'settings',
      title: 'Technical Challenges',
      description: '• Analytics & Tracking Integration\n• Chairon combines AI, computer vision, coaching, analytics, and adaptive training into one platform. Communicating this complex value proposition in a simple and engaging way was a significant challenge.\n• Fitness users needed confidence that AI-generated coaching could provide meaningful guidance comparable to traditional personal trainers.',
    },
  ],
};

const CS_PROCESS: SvcProcessSection = {
  __component: 'sections.svc-process',
  pill: 'STRATEGY',
  headingPrefix: 'Built Around ',
  headingSerif: 'Measurable Results',
  steps: [
    { number: '01', title: 'Discovery &\nAudit', description: 'Designing user-centered interfaces and creating interactive design prototypes.' },
    { number: '02', title: 'UX & Architecture\nPlanning', description: 'Implementing technical SEO and performance tracking for continuous optimization and growth.' },
    { number: '03', title: 'Design &\nBranding', description: 'Prev Konduskar Kia SIRO Next Let’s Build your Digital Future Whether you need a high-performance website, a scalable mobile application, or a complete digital marketing strategy, Walstar Technologies is ready to help. Connect Us Scroll to Top Request a Quot...' },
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
    'The AI Fitness Coaching Platform engagement focused on delivering a high-performing, user-centric digital experience that drives measurable business outcomes.',
  cards: [
    { icon: '✓', title: 'AI Fitness Coaching Platform - Walstar Technologies Skip to content We Do Things That Matter AI Fitness Coaching Platform Fitness Technology & Digital Innovation AI Fitness Coaching Platform: Transforming Personal Training with Smart Technology Chairon appr...' },
    { icon: '✓', title: 'UI/UX Design & User Journey Optimization' },
    { icon: '✓', title: 'SEO Optimization (On-Page SEO Setup)' },
    { icon: '✓', title: 'Analytics & Tracking Integration' },
    { icon: '✓', title: 'Chairon combines AI, computer vision, coaching, analytics, and adaptive training into one platform. Communicating this complex value proposition in a simple and engaging way was a significant challenge.' },
    { icon: '✓', title: 'Fitness users needed confidence that AI-generated coaching could provide meaningful guidance comparable to traditional personal trainers.' },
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

export function AiFitnessCoachingScreen({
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

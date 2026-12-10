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
  headlinePrefix: 'Konduskar Kia\n',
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
  headingSerif: 'Konduskar Kia',
  headingSuffix: '',
  description: 'Building custom, scalable WordPress websites tailored to business needs.',
  ctaLabel: 'Visit the website ↗',
  ctaHref: '#footer-consultation',
  image: {
    url: '/images/placeholder.png',
    alternativeText: 'Konduskar Kia',
  },
};

const CS_META = [
  { title: 'INDUSTRY', description: 'Automotive' },
  { title: 'REGION', description: 'India' },
  { title: 'SERVICES', description: 'Web Development • Fast Delivery' },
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
      description: '• Fast Website Delivery for Family Business | Walstar Technologies Skip to content We Do Things That Matters Konduskar Kia Rapid Business Digitization Fast Website Delivery: Building Online Presence for Family Business In just two days, we successfully delive...\n• UI/UX Design using Elementor\n• SEO Optimization (On-page SEO setup)',
    },
    {
      icon: 'settings',
      title: 'Technical Challenges',
      description: '• Booking System Setup & Integration\n• The client provided minimal content and no clear design direction or references. This made it difficult to establish a defined aesthetic and content layout upfront.\n• The tight 2-day deadline demanded rapid delivery, and the client expected a fully functional, modern, and optimized website within this limited timeframe.',
    },
  ],
};

const CS_PROCESS: SvcProcessSection = {
  __component: 'sections.svc-process',
  pill: 'STRATEGY',
  headingPrefix: 'Built Around ',
  headingSerif: 'Measurable Results',
  steps: [
    { number: '01', title: 'Discovery &\nAudit', description: 'Designing responsive, pixel-perfect layouts using Elementor.' },
    { number: '02', title: 'UX & Architecture\nPlanning', description: 'Building dynamic backend functionality using PHP with efficient database handling through SQL.' },
    { number: '03', title: 'Design &\nBranding', description: 'Prev Top Tutors For Us AI Fitness Coaching Platform Next Let’s Build your Digital Future Whether you need a high-performance website, a scalable mobile application, or a complete digital marketing strategy, Walstar Technologies is ready to help. Connect Us ...' },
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
    'The Konduskar Kia engagement focused on delivering a high-performing, user-centric digital experience that drives measurable business outcomes.',
  cards: [
    { icon: '✓', title: 'Fast Website Delivery for Family Business | Walstar Technologies Skip to content We Do Things That Matters Konduskar Kia Rapid Business Digitization Fast Website Delivery: Building Online Presence for Family Business In just two days, we successfully delive...' },
    { icon: '✓', title: 'UI/UX Design using Elementor' },
    { icon: '✓', title: 'SEO Optimization (On-page SEO setup)' },
    { icon: '✓', title: 'Booking System Setup & Integration' },
    { icon: '✓', title: 'The client provided minimal content and no clear design direction or references. This made it difficult to establish a defined aesthetic and content layout upfront.' },
    { icon: '✓', title: 'The tight 2-day deadline demanded rapid delivery, and the client expected a fully functional, modern, and optimized website within this limited timeframe.' },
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

export function KonduskarKiaScreen({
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

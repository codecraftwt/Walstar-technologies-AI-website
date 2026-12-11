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
  headlinePrefix: 'Fred.ai\n',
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
  headingSerif: 'Fred.ai',
  headingSuffix: '',
  description: 'Developed a modern, responsive website with fast performance, smooth interactions, and scalable design systems.',
  ctaLabel: 'Visit the website ↗',
  ctaHref: '#footer-consultation',
  image: {
    url: '/images/placeholder.png',
    alternativeText: 'Fred.ai',
  },
};

const CS_META = [
  { title: 'INDUSTRY', description: 'AI & Automation' },
  { title: 'REGION', description: 'Global' },
  { title: 'SERVICES', description: 'Web Design • AI Strategy • Development' },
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
      description: '• Fred.ai - Walstar Technologies Skip to content We Do Things That Matters Fred.ai Artificial Intelligence & Business Consulting FRED.ai – AI Integration & Automation Platform FRED.ai is an AI strategy and automation consultancy helping small and medium-sized...\n• Brand Positioning\n• SEO Optimization',
    },
    {
      icon: 'settings',
      title: 'Technical Challenges',
      description: '• CMS Implementation\n• Performance Optimization\n• Simplify complex AI concepts for non-technical business owners.',
    },
  ],
};

const CS_PROCESS: SvcProcessSection = {
  __component: 'sections.svc-process',
  pill: 'STRATEGY',
  headingPrefix: 'Built Around ',
  headingSerif: 'Measurable Results',
  steps: [
    { number: '01', title: 'Discovery &\nAudit', description: 'Implemented a flexible content management structure for services, insights, FAQs, and future case studies.' },
    { number: '02', title: 'UX & Architecture\nPlanning', description: 'Results Stronger Brand Authority Established a professional digital presence that positions FRED.ai as a trusted AI strategy partner. Improved User Engagement Created a streamlined user experience that simplifies complex topics and increases visitor interac...' },
    { number: '03', title: 'Design &\nBranding', description: 'Business Name' },
    { number: '04', title: 'Core\nDevelopment', description: 'Service Required Select Services Wordpress Shopify' },
    { number: '05', title: 'SEO & Speed\nOptimization', description: 'Project details' },
    { number: '06', title: 'QA & Launch\nSupport', description: 'Conducted thorough cross-device testing and ensured a smooth production rollout.' },
  ],
};

const CS_APPROACH: SvcApproachGridSection = {
  __component: 'sections.svc-approach-grid',
  pill: 'KEY CAPABILITIES',
  headingPrefix: 'What the Project ',
  headingSerif: 'Delivers',
  description:
    'The Fred.ai engagement focused on delivering a high-performing, user-centric digital experience that drives measurable business outcomes.',
  cards: [
    { icon: '✓', title: 'Fred.ai - Walstar Technologies Skip to content We Do Things That Matters Fred.ai Artificial Intelligence & Business Consulting FRED.ai – AI Integration & Automation Platform FRED.ai is an AI strategy and automation consultancy helping small and medium-sized...' },
    { icon: '✓', title: 'Brand Positioning' },
    { icon: '✓', title: 'SEO Optimization' },
    { icon: '✓', title: 'CMS Implementation' },
    { icon: '✓', title: 'Performance Optimization' },
    { icon: '✓', title: 'Simplify complex AI concepts for non-technical business owners.' },
    { icon: '✓', title: 'Client Overview' },
    { icon: '✓', title: 'Business Challenges' },
  ],
};

const CS_SERVICES_DELIVERED: SvcCapabilitiesSection = {
  __component: 'sections.svc-capabilities',
  gridColumns: 'cols_3',
  pill: 'SERVICES WE DELIVERED',
  headingPrefix: 'Our ',
  headingSerif: 'Services',
  showCardCta: false,
  capabilityItems: [
    {
      icon: 'layout',
      title: 'Framer Website Development',
      description: 'Development of a modern, responsive website using Framer.',
    },
    {
      icon: 'palette',
      title: 'UI/UX Design',
      description:
        'User interface and experience design focused on usability and clear navigation.',
    },
    {
      icon: 'target',
      title: 'Brand Positioning',
      description: 'Establishing a clear digital brand identity and positioning for FRED.ai.',
    },
    {
      icon: 'search',
      title: 'SEO Optimization',
      description: 'Search engine optimization to improve website visibility.',
    },
    {
      icon: 'layers',
      title: 'CMS Implementation',
      description: 'Implementation of a content management structure for website content.',
    },
    {
      icon: 'gauge',
      title: 'Performance Optimization',
      description: 'Website performance optimization for a faster browsing experience.',
    },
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

export function FredAiScreen({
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
        outcomes: CS_SERVICES_DELIVERED,
        process: CS_PROCESS,
        approach: CS_APPROACH,
        cta: CS_CTA,
      }}
    />
  );
}

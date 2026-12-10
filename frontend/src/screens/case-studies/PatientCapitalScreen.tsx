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
  headlinePrefix: 'Patient Capital\n',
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
  headingSerif: 'Patient Capital',
  headingSuffix: '',
  description: 'Prev Fred.ai Jockey Next Let’s Build your Digital Future Whether you need a high-performance website, a scalable mobile application, or a complete digital marketing strategy, Walstar Technologies is ready to help. Connect Us Scroll to Top Request a Quote Fi...',
  ctaLabel: 'Visit the website ↗',
  ctaHref: '#footer-consultation',
  image: {
    url: '/images/placeholder.png',
    alternativeText: 'Patient Capital',
  },
};

const CS_META = [
  { title: 'INDUSTRY', description: 'Healthcare & FinTech' },
  { title: 'REGION', description: 'United States' },
  { title: 'SERVICES', description: 'Web Development • Conversion Optimization' },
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
      description: '• Patient Capital - Walstar Technologies Skip to content We Do Things That Matters Patient Capital Healthcare / Patient Financing / Ophthalmology Building a High-Conversion Patient Financing Website for Ophthalmology LH Patient Capital — A purpose-built digit...\n• The messaging had to balance patient benefits with measurable practice outcomes such as approval rates, fees, conversion, and revenue.\n• The site required a polished B2B healthcare/fintech visual experience that builds trust and credibility.',
    },
    {
      icon: 'settings',
      title: 'Technical Challenges',
      description: '• Multiple proof points and calls-to-action needed to be organized without making the experience feel crowded.\n• The website needed to work seamlessly across desktop and mobile devices while remaining easy to update.\n• Structuring complex product information into a simple, scannable user journey.',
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
    { number: '03', title: 'Design &\nBranding', description: 'Project details' },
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
    'The Patient Capital engagement focused on delivering a high-performing, user-centric digital experience that drives measurable business outcomes.',
  cards: [
    { icon: '✓', title: 'Patient Capital - Walstar Technologies Skip to content We Do Things That Matters Patient Capital Healthcare / Patient Financing / Ophthalmology Building a High-Conversion Patient Financing Website for Ophthalmology LH Patient Capital — A purpose-built digit...' },
    { icon: '✓', title: 'The messaging had to balance patient benefits with measurable practice outcomes such as approval rates, fees, conversion, and revenue.' },
    { icon: '✓', title: 'The site required a polished B2B healthcare/fintech visual experience that builds trust and credibility.' },
    { icon: '✓', title: 'Multiple proof points and calls-to-action needed to be organized without making the experience feel crowded.' },
    { icon: '✓', title: 'The website needed to work seamlessly across desktop and mobile devices while remaining easy to update.' },
    { icon: '✓', title: 'Structuring complex product information into a simple, scannable user journey.' },
    { icon: '✓', title: 'Technical Challenges' },
    { icon: '✓', title: 'Design & Customization' },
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

export function PatientCapitalScreen({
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

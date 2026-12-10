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
  headlinePrefix: 'Macwell\n',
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
  headingSerif: 'Macwell',
  headingSuffix: '',
  description: 'Building scalable, high-performance websites with advanced CMS functionality and responsive design.',
  ctaLabel: 'Visit the website ↗',
  ctaHref: '#footer-consultation',
  image: {
    url: '/images/placeholder.png',
    alternativeText: 'Macwell',
  },
};

const CS_META = [
  { title: 'INDUSTRY', description: 'Creative Agency' },
  { title: 'REGION', description: 'Global' },
  { title: 'SERVICES', description: 'Web Design • WordPress • Performance' },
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
      description: '• Macwell - Walstar Technologies Skip to content We Do Things That Matter Macwell Brand Strategy, Storytelling & Creative Production Macwell: Creating a Digital Experience That Reflects Ambition and Growth Macwell is a global creative collective that helps am...\n• Premium UI/UX Design\n• SEO Foundation Setup',
    },
    {
      icon: 'settings',
      title: 'Technical Challenges',
      description: '• Conversion-Focused Landing Pages\n• Macwell offers a combination of strategy, storytelling, creative production, and growth consulting. Presenting these interconnected services in a clear and compelling way required a carefully structured content strategy.\n• The website needed to demonstrate Macwell\'s experience working with globally recognized brands while maintaining a modern and approachable brand personality.',
    },
  ],
};

const CS_PROCESS: SvcProcessSection = {
  __component: 'sections.svc-process',
  pill: 'STRATEGY',
  headingPrefix: 'Built Around ',
  headingSerif: 'Measurable Results',
  steps: [
    { number: '01', title: 'Discovery &\nAudit', description: 'Creating premium UI/UX designs and interactive prototypes aligned with brand strategy.' },
    { number: '02', title: 'UX & Architecture\nPlanning', description: 'Implementing technical SEO best practices and performance enhancements for long-term visibility and growth.' },
    { number: '03', title: 'Design &\nBranding', description: 'Prev Itinerary Insiders AGE Defy Next Let’s Build your Digital Future Whether you need a high-performance website, a scalable mobile application, or a complete digital marketing strategy, Walstar Technologies is ready to help. Connect Us Scroll to Top Reque...' },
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
    'The Macwell engagement focused on delivering a high-performing, user-centric digital experience that drives measurable business outcomes.',
  cards: [
    { icon: '✓', title: 'Macwell - Walstar Technologies Skip to content We Do Things That Matter Macwell Brand Strategy, Storytelling & Creative Production Macwell: Creating a Digital Experience That Reflects Ambition and Growth Macwell is a global creative collective that helps am...' },
    { icon: '✓', title: 'Premium UI/UX Design' },
    { icon: '✓', title: 'SEO Foundation Setup' },
    { icon: '✓', title: 'Conversion-Focused Landing Pages' },
    { icon: '✓', title: 'Macwell offers a combination of strategy, storytelling, creative production, and growth consulting. Presenting these interconnected services in a clear and compelling way required a carefully structured content strategy.' },
    { icon: '✓', title: 'The website needed to demonstrate Macwell\'s experience working with globally recognized brands while maintaining a modern and approachable brand personality.' },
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

export function MacwellScreen({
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

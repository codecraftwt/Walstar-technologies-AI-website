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
  headlinePrefix: 'Mirai Clinical Organic Growth\n',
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
  headingSerif: 'Mirai Clinical Organic Growth',
  headingSuffix: '',
  description: 'Mirai Clinical’s SEO + AEO strategy helped create a stronger organic presence, drive consistent blog traffic, improve non-branded search visibility, and establish a scalable foundation for continued digital growth.',
  ctaLabel: 'Visit the website ↗',
  ctaHref: '#footer-consultation',
  image: {
    url: '/images/placeholder.png',
    alternativeText: 'Mirai Clinical Organic Growth',
  },
};

const CS_META = [
  { title: 'INDUSTRY', description: 'Skincare & Wellness' },
  { title: 'REGION', description: 'United States' },
  { title: 'SERVICES', description: 'SEO • Organic Growth • Content' },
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
      description: '• Mirai Clinical Organic Growth Case Study | Walstar Technologies Skip to content We Do Things That Matters Mirai Clinical Organic Growth eCommerce · Skincare & Wellness Mirai Clinical Organic Growth Aging is a privilege that not everyone gets to experience. ...\n• Heavy reliance on paid traffic\n• Low organic customer acquisition',
    },
    {
      icon: 'settings',
      title: 'Technical Challenges',
      description: '• Limited authority in competitive skincare niches\n• Need to build customer trust through educational content\n• Increase organic visibility and qualified website traffic',
    },
  ],
};

const CS_PROCESS: SvcProcessSection = {
  __component: 'sections.svc-process',
  pill: 'STRATEGY',
  headingPrefix: 'Built Around ',
  headingSerif: 'Measurable Results',
  steps: [
    { number: '01', title: 'Discovery &\nAudit', description: 'Prev Jockey Terra Bella Flowers Next Let’s Build your Digital Future Whether you need a high-performance website, a scalable mobile application, or a complete digital marketing strategy, Walstar Technologies is ready to help. Connect Us Scroll to Top Reques...' },
    { number: '02', title: 'UX & Architecture\nPlanning', description: 'Structured intuitive user journeys and clean information architecture.' },
    { number: '03', title: 'Design &\nBranding', description: 'Crafted a cohesive visual identity and responsive interface aligned with Mirai Clinical Organic Growth.' },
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
    'The Mirai Clinical Organic Growth engagement focused on delivering a high-performing, user-centric digital experience that drives measurable business outcomes.',
  cards: [
    { icon: '✓', title: 'Mirai Clinical Organic Growth Case Study | Walstar Technologies Skip to content We Do Things That Matters Mirai Clinical Organic Growth eCommerce · Skincare & Wellness Mirai Clinical Organic Growth Aging is a privilege that not everyone gets to experience. ...' },
    { icon: '✓', title: 'Heavy reliance on paid traffic' },
    { icon: '✓', title: 'Low organic customer acquisition' },
    { icon: '✓', title: 'Limited authority in competitive skincare niches' },
    { icon: '✓', title: 'Need to build customer trust through educational content' },
    { icon: '✓', title: 'Increase organic visibility and qualified website traffic' },
    { icon: '✓', title: 'Technical Challenges' },
    { icon: '✓', title: 'Keyword mapping' },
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

export function MiraiClinicalScreen({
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

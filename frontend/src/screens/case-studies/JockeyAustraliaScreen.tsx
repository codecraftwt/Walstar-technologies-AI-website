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
  headlinePrefix: 'Jockey\n',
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
  headingSerif: 'Jockey',
  headingSuffix: '',
  description: 'Fix Web Issue helps businesses create faster, user-friendly, and high-performing websites that improve customer engagement and support long-term digital growth.',
  ctaLabel: 'Visit the website ↗',
  ctaHref: '#footer-consultation',
  image: {
    url: '/images/placeholder.png',
    alternativeText: 'Jockey',
  },
};

const CS_META = [
  { title: 'INDUSTRY', description: 'Apparel & Retail' },
  { title: 'REGION', description: 'Australia' },
  { title: 'SERVICES', description: 'E-Commerce Revamp • Campaign • UI/UX' },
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
      description: '• Jockey E-commerce Website Case Study | Walstar Technologies Skip to content We Do Things That Matters Jockey Fashion & Apparel / Innerwear & Lifestyle Jockey Australia. E-commerce Website Revamp & Mother’s Day Campaign Jockey Australia is a globally recogni...\n• Improve customer engagement and shopping experience\n• Increase campaign visibility and seasonal conversions',
    },
    {
      icon: 'settings',
      title: 'Technical Challenges',
      description: '• Deliver a premium mobile-first experience\n• Improve product discoverability and navigation\n• Support scalable campaign launches and promotional activities',
    },
  ],
};

const CS_PROCESS: SvcProcessSection = {
  __component: 'sections.svc-process',
  pill: 'STRATEGY',
  headingPrefix: 'Built Around ',
  headingSerif: 'Measurable Results',
  steps: [
    { number: '01', title: 'Discovery &\nAudit', description: 'Prev Patient Capital Mirai Clinical Organic Growth Next Let’s Build your Digital Future Whether you need a high-performance website, a scalable mobile application, or a complete digital marketing strategy, Walstar Technologies is ready to help. Connect Us S...' },
    { number: '02', title: 'UX & Architecture\nPlanning', description: 'Business Name' },
    { number: '03', title: 'Design &\nBranding', description: 'Crafted a cohesive visual identity and responsive interface aligned with Jockey.' },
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
    'The Jockey engagement focused on delivering a high-performing, user-centric digital experience that drives measurable business outcomes.',
  cards: [
    { icon: '✓', title: 'Jockey E-commerce Website Case Study | Walstar Technologies Skip to content We Do Things That Matters Jockey Fashion & Apparel / Innerwear & Lifestyle Jockey Australia. E-commerce Website Revamp & Mother’s Day Campaign Jockey Australia is a globally recogni...' },
    { icon: '✓', title: 'Improve customer engagement and shopping experience' },
    { icon: '✓', title: 'Increase campaign visibility and seasonal conversions' },
    { icon: '✓', title: 'Deliver a premium mobile-first experience' },
    { icon: '✓', title: 'Improve product discoverability and navigation' },
    { icon: '✓', title: 'Support scalable campaign launches and promotional activities' },
    { icon: '✓', title: 'Technical Challenges' },
    { icon: '✓', title: 'Optimize Your Website Performance with Fix Web Issue' },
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

export function JockeyAustraliaScreen({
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

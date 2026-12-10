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
  headlinePrefix: 'Top Tutors For Us\n',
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
  headingSerif: 'Top Tutors For Us',
  headingSuffix: '',
  description: 'The frontend delivers a responsive and interactive user experience with visually appealing designs and seamless navigation.',
  ctaLabel: 'Visit the website ↗',
  ctaHref: '#footer-consultation',
  image: {
    url: '/images/placeholder.png',
    alternativeText: 'Top Tutors For Us',
  },
};

const CS_META = [
  { title: 'INDUSTRY', description: 'EdTech & Tutoring' },
  { title: 'REGION', description: 'Global' },
  { title: 'SERVICES', description: 'Web Platform • Marketplace • UI/UX' },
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
      description: '• Top Tutors Connect Case Study | Intelligent Tutoring Platform Skip to content We Do Things That Matters Top Tutors For Us Education / Tutoring & Student Success Top Tutors Connect — Intelligent Tutoring Platform Top Tutors Connect is a platform that streaml...\n• Intelligent tutor–student matching engine\n• Scheduling and availability management',
    },
    {
      icon: 'settings',
      title: 'Technical Challenges',
      description: '• Messaging and notification system\n• Reporting and analytics dashboards\n• Bulk data import/export tools (CSV)',
    },
  ],
};

const CS_PROCESS: SvcProcessSection = {
  __component: 'sections.svc-process',
  pill: 'STRATEGY',
  headingPrefix: 'Built Around ',
  headingSerif: 'Measurable Results',
  steps: [
    { number: '01', title: 'Discovery &\nAudit', description: 'The backend powers the application with scalable, efficient, and real-time server-side functionality.' },
    { number: '02', title: 'UX & Architecture\nPlanning', description: 'The database ensures secure, reliable, and organized storage of all application data.' },
    { number: '03', title: 'Design &\nBranding', description: 'Integrations enable smooth communication, automated workflows, and connectivity with external services.' },
    { number: '04', title: 'Core\nDevelopment', description: 'Prev EcosTravel Konduskar Kia Next Let’s Build your Digital Future Whether you need a high-performance website, a scalable mobile application, or a complete digital marketing strategy, Walstar Technologies is ready to help. Connect Us Scroll to Top Request ...' },
    { number: '05', title: 'SEO & Speed\nOptimization', description: 'Business Name' },
    { number: '06', title: 'QA & Launch\nSupport', description: 'Service Required Select Services Wordpress Shopify' },
  ],
};

const CS_APPROACH: SvcApproachGridSection = {
  __component: 'sections.svc-approach-grid',
  pill: 'KEY CAPABILITIES',
  headingPrefix: 'What the Project ',
  headingSerif: 'Delivers',
  description:
    'The Top Tutors For Us engagement focused on delivering a high-performing, user-centric digital experience that drives measurable business outcomes.',
  cards: [
    { icon: '✓', title: 'Top Tutors Connect Case Study | Intelligent Tutoring Platform Skip to content We Do Things That Matters Top Tutors For Us Education / Tutoring & Student Success Top Tutors Connect — Intelligent Tutoring Platform Top Tutors Connect is a platform that streaml...' },
    { icon: '✓', title: 'Intelligent tutor–student matching engine' },
    { icon: '✓', title: 'Scheduling and availability management' },
    { icon: '✓', title: 'Messaging and notification system' },
    { icon: '✓', title: 'Reporting and analytics dashboards' },
    { icon: '✓', title: 'Bulk data import/export tools (CSV)' },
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

export function TopTutorsConnectScreen({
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

import { CaseStudyRenderer } from '@/components/case-studies/CaseStudyRenderer';
import type {
  HeroSection,
  LandingPayload,
  PageItem,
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
      description:
        '• Simplify complex AI concepts for non-technical business owners.\n• Clearly communicate the value of AI strategy before implementation.\n• Create trust through transparent messaging and clear service offerings.',
    },
    {
      icon: 'settings',
      title: 'Technical Challenges',
      description:
        '• Build a fast and modern website that reflects innovation.\n• Structure multiple AI services into an easy-to-navigate experience.\n• Create scalable content management for future insights and case studies.\n• Optimize performance while maintaining engaging visual design.',
    },
  ],
};

const CS_PROCESS: SvcProcessSection = {
  __component: 'sections.svc-process',
  pill: 'STRATEGY',
  headingPrefix: 'Built Around ',
  headingSerif: 'Measurable Results',
  steps: [
    {
      number: '01',
      title: 'Strategic Website Architecture',
      description: 'Designed a content structure that guides visitors through AI opportunities, implementation processes, and business outcomes.',
    },
    {
      number: '02',
      title: 'Modern Framer Development',
      description: 'Developed a high-performance website in Framer with responsive layouts, smooth interactions, and optimized loading speeds.',
    },
    {
      number: '03',
      title: 'Conversion-Focused User Experience',
      description: 'Created clear consultation pathways, trust-building content sections, and compelling calls-to-action to encourage lead generation.',
    },
    {
      number: '04',
      title: 'Scalable CMS Structure',
      description: 'Implemented a flexible content framework to support future articles, insights, client success stories, and service updates.',
    },
    {
      number: '05',
      title: 'SEO & Performance Optimization',
      description: 'Optimized technical SEO, metadata, and page performance to improve visibility and user engagement.',
    },
    {
      number: '06',
      title: 'Framer Development',
      description: 'Developed a modern, responsive website with fast performance, smooth interactions, and scalable design systems.',
    },
    {
      number: '07',
      title: 'Framer CMS',
      description: 'Implemented a flexible content management structure for services, insights, FAQs, and future case studies.',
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
        process: CS_PROCESS,
        cta: CS_CTA,
      }}
    />
  );
}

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
  headlinePrefix: 'Itinerary Insiders\n',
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
  headingSerif: 'Itinerary Insiders',
  headingSuffix: '',
  description: 'Developed a fast, modern, and visually immersive travel website using Framer\'s advanced design and development capabilities.',
  ctaLabel: 'Visit the website ↗',
  ctaHref: '#footer-consultation',
  image: {
    url: '/images/placeholder.png',
    alternativeText: 'Itinerary Insiders',
  },
};

const CS_META = [
  { title: 'INDUSTRY', description: 'Travel & Hospitality' },
  { title: 'REGION', description: 'Global' },
  { title: 'SERVICES', description: 'Web Development • UI/UX • CMS' },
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
      description: '• Itinerary Insiders - Walstar Technologies Skip to content We Do Things That Matters Itinerary Insiders Travel & Tourism Itinerary Insiders – Personalized Travel Planning Platform Itinerary Insiders is a travel-focused platform dedicated to helping travelers...\n• Travel Website Design\n• CMS Implementation',
    },
    {
      icon: 'settings',
      title: 'Technical Challenges',
      description: '• SEO Optimization\n• Performance Optimization\n• Responsive UI/UX Design',
    },
  ],
};

const CS_PROCESS: SvcProcessSection = {
  __component: 'sections.svc-process',
  pill: 'STRATEGY',
  headingPrefix: 'Built Around ',
  headingSerif: 'Measurable Results',
  steps: [
    { number: '01', title: 'Discovery &\nAudit', description: 'Implemented a scalable CMS structure for managing destinations, travel blogs, itineraries, and travel resources.' },
    { number: '02', title: 'UX & Architecture\nPlanning', description: 'Configured technical SEO best practices, metadata management, and content structures for improved organic visibility.' },
    { number: '03', title: 'Design &\nBranding', description: 'Integrated analytics tools to track user engagement, popular destinations, and traveler behavior patterns.' },
    { number: '04', title: 'Core\nDevelopment', description: 'Prev Onhand Solution Macwell Next Let’s Build your Digital Future Whether you need a high-performance website, a scalable mobile application, or a complete digital marketing strategy, Walstar Technologies is ready to help. Connect Us Scroll to Top Request a...' },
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
    'The Itinerary Insiders engagement focused on delivering a high-performing, user-centric digital experience that drives measurable business outcomes.',
  cards: [
    { icon: '✓', title: 'Itinerary Insiders - Walstar Technologies Skip to content We Do Things That Matters Itinerary Insiders Travel & Tourism Itinerary Insiders – Personalized Travel Planning Platform Itinerary Insiders is a travel-focused platform dedicated to helping travelers...' },
    { icon: '✓', title: 'Travel Website Design' },
    { icon: '✓', title: 'CMS Implementation' },
    { icon: '✓', title: 'SEO Optimization' },
    { icon: '✓', title: 'Performance Optimization' },
    { icon: '✓', title: 'Responsive UI/UX Design' },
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

export function ItineraryInsidersScreen({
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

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
  description: 'Building a High-Conversion Patient Financing Website for Ophthalmology',
  primaryCtaLabel: '',
  primaryCtaHref: '',
  secondaryCtaLabel: '',
  secondaryCtaHref: '',
};

const CS_INTRO: SvcIntroSection = {
  __component: 'sections.svc-intro',
  pill: 'CLIENT OVERVIEW',
  headingPrefix: 'Digital Solution for\n',
  headingSerif: 'Patient Capital',
  headingSuffix: '',
  description:
    'LH Patient Capital is a purpose-built digital platform for improving patient access, approvals, and practice revenue. The website communicates a clear value proposition: helping ophthalmology practices convert more patients into treated patients while improving approval rates, reducing financing friction, and keeping more revenue within the practice.',
  ctaLabel: '',
  ctaHref: '',
  clientOverviewPill: 'CLIENT OVERVIEW',
  clientOverviewHeadingPrefix: 'About ',
  clientOverviewHeadingSerif: 'Patient Capital',
  clientOverviewCards: [
    {
      icon: 'heart',
      title: 'LH Patient Capital',
      description:
        'LH Patient Capital is a patient financing platform built specifically for ophthalmology practices. The website presents the platform, its advantages, proof points, case study content, team credibility, FAQs, and a strong demo-request journey.',
    },
  ],
};

const CS_META = [
  { title: 'CLIENT', description: 'LCG (Leon Capital Group)' },
  { title: 'REGION', description: 'United States' },
  { title: 'INDUSTRY', description: 'Healthcare / Patient Financing / Ophthalmology' },
  { title: 'PROJECT TYPE', description: 'B2B SaaS / Financial Services Website' },
];

const CS_CAPABILITIES: SvcCapabilitiesSection = {
  __component: 'sections.svc-capabilities',
  gridColumns: 'cols_2',
  pill: 'CHALLENGES',
  headingPrefix: 'The Challenges Behind ',
  headingSerif: 'Conversion',
  showCardCta: false,
  capabilityItems: [
    {
      icon: 'briefcase',
      title: 'Business Challenges',
      description:
        'The website needed to explain a specialized financial product to both ophthalmology operators and business decision-makers in a concise way.\nThe messaging had to balance patient benefits with measurable practice outcomes such as approval rates, fees, conversion, and revenue.\nThe site required a polished B2B healthcare/fintech visual experience that builds trust and credibility.\nMultiple proof points and calls-to-action needed to be organized without making the experience feel crowded.\nThe website needed to work seamlessly across desktop and mobile devices while remaining easy to update.',
    },
    {
      icon: 'settings',
      title: 'Technical Challenges',
      description:
        'Structuring complex product information into a simple, scannable user journey.\nCreating consistent responsive layouts across content sections, metrics, cards, navigation, and calls-to-action.\nMaintaining visual consistency while presenting multiple quantitative proof points such as approval rates, $0-down options, and longer payment terms.\nBuilding a flexible page structure that allows the client to update content and expand the platform story over time.',
    },
  ],
};

const CS_PROCESS: SvcProcessSection = {
  __component: 'sections.svc-process',
  pill: 'OUR SOLUTION',
  headingPrefix: 'A Conversion-Focused ',
  headingSerif: 'Digital Experience',
  steps: [
    {
      number: '01',
      title: 'Design &\nCustomization',
      description:
        'The interface uses a modern B2B healthcare/fintech presentation with strong headlines, benefit-led sections, metric-driven content blocks, and clear calls-to-action. Responsive implementation ensures the same messaging hierarchy remains effective across desktop and mobile.',
    },
    {
      number: '02',
      title: 'Conversion-Focused\nExperience',
      description:
        'The website consistently reinforces the primary business outcome — converting more patients and capturing more revenue. Key proof points are surfaced early, while the platform, case study, advantage, team, and FAQ sections provide supporting information for users who need more confidence before requesting a demo.',
    },
    {
      number: '03',
      title: 'Flexibility &\nScalability',
      description:
        'The content architecture is organized into reusable sections that can support future product updates, additional case studies, testimonials, resources, and conversion campaigns without requiring a complete redesign.',
    },
  ],
};

const CS_APPROACH: SvcApproachGridSection = {
  __component: 'sections.svc-approach-grid',
  pill: 'RESULTS',
  headingPrefix: 'Creating a Stronger ',
  headingSerif: 'Conversion Journey',
  description:
    'The Patient Capital website brings together focused product positioning, strategic conversion pathways, business proof points, and responsive design to create a scalable digital experience for ophthalmology practices.',
  cards: [
    {
      icon: 'target',
      title: 'Clearer Product Positioning',
      description:
        'The website presents patient financing in a focused, ophthalmology-specific context.',
    },
    {
      icon: 'trending-up',
      title: 'Stronger Conversion Journey',
      description: 'Strategic calls-to-action guide qualified visitors toward requesting a demo.',
    },
    {
      icon: 'award',
      title: 'Credibility Through Proof',
      description:
        'Business metrics, operator experience, case study results, and team credentials are integrated into the experience.',
    },
    {
      icon: 'smartphone',
      title: 'Responsive Experience',
      description:
        'The site is structured for consistent usability across desktop and mobile screens.',
    },
    {
      icon: 'layers',
      title: 'Scalable Foundation',
      description:
        'The modular content structure can accommodate future product, marketing, and proof-point expansion.',
    },
  ],
};

const CS_HIGHLIGHTS: SvcCapabilitiesSection = {
  __component: 'sections.svc-capabilities',
  gridColumns: 'cols_2',
  pill: 'KEY WEBSITE HIGHLIGHTS',
  headingPrefix: 'Patient Financing ',
  headingSerif: 'Advantages',
  showCardCta: false,
  capabilityItems: [
    { icon: 'check-circle', title: 'High Approval Rate', description: 'Approximately 95% approval messaging.' },
    { icon: 'wallet', title: '$0 Down Options', description: '$0 down for qualified applicants.' },
    { icon: 'percent', title: 'No-Interest Options', description: 'No-interest financing options.' },
    { icon: 'trending-down', title: 'Lower Merchant Fees', description: 'Lower merchant fees presented as a platform advantage.' },
    { icon: 'zap', title: 'Fast Application & Instant Decisions', description: 'Fast application and instant decision positioning.' },
    { icon: 'calendar-clock', title: 'Extended Payment Terms', description: 'Payment terms of up to five years.' },
    {
      icon: 'eye',
      title: 'Ophthalmology-Specific Positioning',
      description: 'Patient financing positioning specifically focused on ophthalmology practices.',
    },
    {
      icon: 'mouse-pointer-click',
      title: 'Demo-Focused Conversion Path',
      description: 'A demo-focused journey guides qualified visitors toward requesting a demo.',
    },
  ],
};

const CS_CTA: SvcCtaSection = {
  __component: 'sections.svc-cta',
  pill: "LET'S TALK",
  headingPrefix: "Let's Build Your ",
  headingSerif: 'Digital Future',
  description1:
    'Whether you need a high-performance website, a scalable mobile application, or a complete digital marketing strategy, Walstar Technologies is ready to help.',
  btn1Label: 'Get free consultation',
  btn1Href: '/contact',
  btn2Label: '',
  btn2Href: '',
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
        outcomes: CS_HIGHLIGHTS,
        process: CS_PROCESS,
        approach: CS_APPROACH,
        cta: CS_CTA,
      }}
    />
  );
}

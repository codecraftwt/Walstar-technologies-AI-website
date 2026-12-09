import { HeroBlock } from '@/components/common/HeroBlock';
import { LetsTalkSection } from '@/components/common/LetsTalkSection';
import { ProcessGridSection } from '@/components/common/ProcessGridSection';
import { ServiceIntroSection } from '@/components/common/ServiceIntroSection';
import { WalstarTopbar } from '@/components/common/WalstarBranding';
import { CapabilitiesBlock } from '@/components/home/CapabilitiesSection';
import { WalstarFooter } from '@/components/layout/WalstarFooter';
import { ProductApproachSection } from '@/components/products/ProductApproachSection';
import { getStrapiMediaUrl } from '@/lib/strapi';
import type { LandingPayload } from '@/types/strapi';
import type {
  CapabilitiesSection as CapabilitiesSectionType,
  HeroSection,
  PageItem,
  SvcApproachGridSection,
  SvcCapabilitiesSection,
  SvcCtaSection,
  SvcIntroSection,
  SvcProcessSection,
} from '@/types/strapi';

const DEFAULT_SMART_APTI_HERO: HeroSection = {
  __component: 'sections.hero',
  variant: 'compact',
  chip: 'SmartApti • Multi-Tenant Aptitude Assessment SaaS',
  headlinePrefix: 'Create, Manage & Analyze',
  headlineSerif: 'Aptitude Exams',
  headlineSuffix: 'In Minutes',
  description: '',
  primaryCtaLabel: '',
  primaryCtaHref: '',
  secondaryCtaLabel: '',
  secondaryCtaHref: '',
};

const DEFAULT_SMART_APTI_INTRO_1: SvcIntroSection = {
  __component: 'sections.svc-intro',
  pill: 'BUILT BY WALSTAR TECHNOLOGIES',
  headingPrefix: 'White-Labeled Exam Workspaces\n',
  headingSerif: 'At 50,000+ Candidate Scale',
  description:
    'SmartApti gives institutions, coaching academies, and hiring teams their own white-labeled workspace ({workspace}.smartapti.com), question bank, built-in proctoring, and instant analytics—without managing any exam infrastructure.\nEngineered with under 80KB JS footprint and graceful 3G low-bandwidth support so candidates never drop off.',
  ctaLabel: 'Book Institutional Demo ↗',
  ctaHref: '#footer-consultation',
  image: {
    url: '/images/placeholder.png',
    alternativeText: 'SmartApti Multi-Tenant Assessment Portal',
  },
};

const DEFAULT_SMART_APTI_INTRO_2: SvcIntroSection = {
  __component: 'sections.svc-intro',
  pill: 'CORE ARCHITECTURE',
  headingPrefix: 'Why Institutions Choose ',
  headingSerif: 'SmartApti?',
  description:
    'Every institution gets an isolated workspace, custom subdomain, logo, and accent color with row-level database isolation and audit trails.\nProctoring is native to the exam surface—combining full-screen lockdown, copy/paste/right-click restriction, tab-switch tracking, periodic webcam snapshots, and revocable unique exam codes.',
  image: {
    url: '/images/placeholder.png',
    alternativeText: 'SmartApti Proctoring & Integrity Controls',
  },
};

const DEFAULT_SMART_APTI_CAPABILITIES: SvcCapabilitiesSection = {
  __component: 'sections.svc-capabilities',
  gridColumns: 'cols_3',
  pill: 'CAPABILITIES',
  headingPrefix: 'Built for Administrators,\n',
  headingSerif: 'Evaluators & Candidates',
  description:
    'Everything an institution needs—without stitching spreadsheets together.',
  showCardCta: false,
  capabilityItems: [
    {
      icon: '🏢',
      title: 'True Multi-Tenant Isolation',
      description:
        'Dedicated white-labeled subdomain ({workspace}.smartapti.com), custom branding, and row-level database isolation.',
    },
    {
      icon: '🧠',
      title: 'Question Bank & AI Generation',
      description:
        'Organize, tag, version, and reuse questions across drives, or generate topic- and difficulty-aligned questions with AI.',
    },
    {
      icon: '🛡',
      title: 'Anti-Cheating & Webcam Proctoring',
      description:
        'Full-screen lock, copy/paste/right-click block, tab-switch detection, periodic webcam snapshots, and unique exam codes.',
    },
    {
      icon: '⚡',
      title: 'Low-Bandwidth 3G Ready',
      description:
        'Under 80KB JS footprint with graceful 3G support, 5-minute timer warnings, keyboard navigation, and multi-device access.',
    },
    {
      icon: '📊',
      title: 'Real-Time Analytics & Exports',
      description:
        'Track completion rates, pass trends, score distributions, and item difficulty with one-click CSV, Excel, and PDF exports.',
    },
    {
      icon: '🔔',
      title: 'Custom Rules & Notifications',
      description:
        'Configure timers, negative marking, shuffling, cut-offs, and automated email/in-app alerts for invites and results.',
    },
  ],
};

const DEFAULT_SMART_APTI_PROCESS: SvcProcessSection = {
  __component: 'sections.svc-process',
  pill: 'HOW IT WORKS',
  headingPrefix: 'Workspace to Ranked Results ',
  headingSerif: 'In 4 Steps',
  steps: [
    {
      number: '01',
      title: 'Create & Brand\nWorkspace',
      description:
        'Set up your institution portal ({workspace}.smartapti.com) with your logo and brand accent color.',
    },
    {
      number: '02',
      title: 'Build &\nConfigure Exams',
      description:
        'Curate from your tagged bank or AI-generate questions; set duration, negative marking, shuffling, and cut-offs.',
    },
    {
      number: '03',
      title: 'Share Codes\n& Launch',
      description:
        'Candidates join in one click using a unique exam code across desktop, tablet, or mobile browsers.',
    },
    {
      number: '04',
      title: 'Review Instant\nRanked Results',
      description:
        'Scores, rankings, item difficulty, and pass trends refresh immediately with CSV, Excel, and PDF exports.',
    },
  ],
};

const DEFAULT_SMART_APTI_APPROACH: SvcApproachGridSection = {
  __component: 'sections.svc-approach-grid',
  pill: 'WHY US',
  headingPrefix: 'Trusted by Educators &\n',
  headingSerif: 'Hiring Teams',
  description:
    'Built to handle 50,000+ candidates with under 10-minute setup and a 4-hour paid support SLA.',
  cards: [
    {
      icon: '⚡',
      title: '50,000+ candidate scale',
    },
    {
      icon: '⏱',
      title: 'Under 10-minute workspace setup',
    },
    {
      icon: '🛡',
      title: '4-hour paid support SLA',
    },
  ],
};

const DEFAULT_SMART_APTI_LETS_TALK: SvcCtaSection = {
  __component: 'sections.svc-cta',
  pill: "LET'S TALK",
  headingPrefix: 'Need Custom LMS/ERP Integration or ',
  headingSerif: 'Managed Exam Operations?',
  description1:
    'Built and supported by Walstar Technologies, SmartApti can be adopted as a ready-to-use SaaS workspace or paired with custom integrations and dedicated onboarding.',
  btn1Label: 'Start Free on SmartApti.com ↗',
  btn1Href: 'https://smartapti.com',
  btn2Label: 'Talk to Walstar Technologies ↗',
  btn2Href: '/contact',
};

export function SmartAptitudeScreen({
  data,
  page,
}: {
  data: LandingPayload;
  page?: PageItem | null;
}) {
  const sections = page?.sections ?? [];
  const heroSection =
    (sections.find((s) => s.__component === 'sections.hero') as HeroSection | undefined) ??
    DEFAULT_SMART_APTI_HERO;
  const introSections = sections.filter(
    (s) => s.__component === 'sections.svc-intro'
  ) as SvcIntroSection[];
  const intro1 = introSections[0] ?? DEFAULT_SMART_APTI_INTRO_1;
  const intro2 = introSections[1] ?? DEFAULT_SMART_APTI_INTRO_2;
  const capabilitiesSection =
    (sections.find(
      (s) =>
        s.__component === 'sections.svc-capabilities' ||
        s.__component === 'sections.capabilities'
    ) as CapabilitiesSectionType | SvcCapabilitiesSection | undefined) ??
    DEFAULT_SMART_APTI_CAPABILITIES;
  const processSection =
    (sections.find(
      (s) => s.__component === 'sections.svc-process'
    ) as SvcProcessSection | undefined) ?? DEFAULT_SMART_APTI_PROCESS;
  const approachSection =
    (sections.find(
      (s) => s.__component === 'sections.svc-approach-grid'
    ) as SvcApproachGridSection | undefined) ?? DEFAULT_SMART_APTI_APPROACH;
  const letsTalkSection =
    (sections.find(
      (s) => s.__component === 'sections.svc-cta'
    ) as SvcCtaSection | undefined) ?? DEFAULT_SMART_APTI_LETS_TALK;

  return (
    <div className="min-h-screen bg-[#f5f6f8] text-[#11142d]">
      <WalstarTopbar siteSetting={data.siteSetting} />

      <HeroBlock
        section={heroSection}
        navbar={data.navbar}
        siteSetting={data.siteSetting}
        services={data.services}
        products={data.products}
        includeNavbar={true}
        pageType="service"
        currentPath="/products/smart-aptitude"
      />

      <ServiceIntroSection section={intro1} />

      <ServiceIntroSection
        section={intro2}
        reverse
        bgClassName="bg-[#DDEFFF]"
      />

      <CapabilitiesBlock
        section={{
          ...capabilitiesSection,
          gridColumns: capabilitiesSection.gridColumns || 'cols_3',
        }}
        fallbackServices={data.services}
        forceSection80Width
      />

      <ProcessGridSection section={processSection} columns={4} />

      <ProductApproachSection
        section={approachSection}
        imageUrl={getStrapiMediaUrl(approachSection.image?.url)}
        imageAlt={approachSection.image?.alternativeText}
      />

      <LetsTalkSection section={letsTalkSection} />

      <WalstarFooter
        footer={data.footer}
        siteSetting={data.siteSetting}
      />
    </div>
  );
}

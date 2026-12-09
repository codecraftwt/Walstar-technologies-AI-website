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
  chip: 'Smart Aptitude',
  headlinePrefix: 'Multi-Tenant Online',
  headlineSerif: 'Assessment & Aptitude',
  headlineSuffix: 'Examination Platform',
  description: '',
  primaryCtaLabel: '',
  primaryCtaHref: '',
  secondaryCtaLabel: '',
  secondaryCtaHref: '',
};

const DEFAULT_SMART_APTI_INTRO_1: SvcIntroSection = {
  __component: 'sections.svc-intro',
  pill: 'ABOUT THE PLATFORM',
  headingPrefix: 'Conduct Secure Online Exams\n',
  headingSerif: 'At Any Scale',
  description:
    'Smart Aptitude (SmartApti) is a multi-tenant online assessment platform that lets institutions and organizations create, conduct, proctor, evaluate, and analyze aptitude exams from a centralized dashboard across small tests or large candidate drives.\nWith AI-assisted question generation, automated grading, and built-in exam integrity controls, SmartApti eliminates manual bottlenecks from start to finish.',
  ctaLabel: 'Discuss Your Software Project ↗',
  ctaHref: '#footer-consultation',
  image: {
    url: '/images/placeholder.png',
    alternativeText: 'Smart Aptitude Online Examination Platform',
  },
};

const DEFAULT_SMART_APTI_INTRO_2: SvcIntroSection = {
  __component: 'sections.svc-intro',
  pill: 'OVERVIEW',
  headingPrefix: 'What Is ',
  headingSerif: 'Smart Aptitude?',
  description:
    'SmartApti brings question banks, candidate management, proctoring controls, automated evaluation, and real-time analytics together in one multi-device portal.\nWhether you are running campus placement drives, institutional assessments, or corporate hiring tests, candidates can take exams seamlessly on desktops, tablets, or smartphones.',
  image: {
    url: '/images/placeholder.png',
    alternativeText: 'What Is Smart Aptitude',
  },
};

const DEFAULT_SMART_APTI_CAPABILITIES: SvcCapabilitiesSection = {
  __component: 'sections.svc-capabilities',
  gridColumns: 'cols_3',
  pill: 'CAPABILITIES',
  headingPrefix: 'One Portal. Complete\n',
  headingSerif: 'Assessment Control',
  description:
    'Everything institutions and hiring teams need to author, proctor, grade, and analyze online aptitude tests.',
  showCardCta: false,
  capabilityItems: [
    {
      icon: '📝',
      title: 'Online Examination Management',
      description:
        'Configure and run aptitude tests through a structured, centralized digital portal.',
    },
    {
      icon: '🧠',
      title: 'Question Bank & AI Generation',
      description:
        'Organize questions by subject, topic, difficulty, and type, or generate aptitude questions with AI assistance.',
    },
    {
      icon: '🛡',
      title: 'Candidate & Exam Security Controls',
      description:
        'Manage exam codes alongside tab-switch detection, full-screen mode, IP restrictions, and auto-submission.',
    },
    {
      icon: '⚡',
      title: 'Automated Evaluation & Bulk Ops',
      description:
        'Grade submissions automatically, bulk-import questions and candidates via CSV/Excel, and export in CSV, PDF, or Excel.',
    },
    {
      icon: '📊',
      title: 'Real-Time Analytics & Multi-Device',
      description:
        'Inspect candidate scores, performance trends, and question-level insights across desktops, tablets, and smartphones.',
    },
  ],
};

const DEFAULT_SMART_APTI_PROCESS: SvcProcessSection = {
  __component: 'sections.svc-process',
  pill: 'PROCESS',
  headingPrefix: 'How Smart Aptitude ',
  headingSerif: 'Works',
  steps: [
    {
      number: '01',
      title: 'Build Your\nQuestion Bank',
      description:
        'Import questions via CSV/Excel or generate topic-wise aptitude questions using AI.',
    },
    {
      number: '02',
      title: 'Configure &\nSecure Exam',
      description:
        'Set exam codes, time limits, full-screen enforcement, tab-switch detection, and IP rules.',
    },
    {
      number: '03',
      title: 'Conduct\nOnline Test',
      description:
        'Candidates complete the assessment on desktop, tablet, or mobile with automated submission.',
    },
    {
      number: '04',
      title: 'Evaluate &\nExport Reports',
      description:
        'Review instant scores, question-level analytics, and export results in CSV, PDF, or Excel.',
    },
  ],
};

const DEFAULT_SMART_APTI_APPROACH: SvcApproachGridSection = {
  __component: 'sections.svc-approach-grid',
  pill: 'WHY US',
  headingPrefix: 'Why Smart Aptitude\n',
  headingSerif: 'Stands Out',
  description:
    'Smart Aptitude cuts manual grading time, safeguards exam integrity, and gives administrators instant analytics across devices.',
  cards: [
    {
      icon: '⚡',
      title: 'Zero manual grading effort',
    },
    {
      icon: '🛡',
      title: 'Built-in exam integrity controls',
    },
    {
      icon: '📊',
      title: 'Instant multi-device analytics',
    },
  ],
};

const DEFAULT_SMART_APTI_LETS_TALK: SvcCtaSection = {
  __component: 'sections.svc-cta',
  pill: "LET'S TALK",
  headingPrefix: 'Ready to Modernize Your ',
  headingSerif: 'Online Assessments?',
  description1:
    'Run secure, scalable aptitude exams with automated grading and instant analytics using Smart Aptitude.',
  btn1Label: 'Connect Us ↗',
  btn1Href: '#footer-consultation',
  btn2Label: 'Get a free consultation ↗',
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

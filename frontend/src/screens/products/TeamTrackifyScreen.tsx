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

const DEFAULT_TEAM_TRACKIFY_HERO: HeroSection = {
  __component: 'sections.hero',
  variant: 'compact',
  chip: 'Team Trackify',
  headlinePrefix: 'Field Workforce &',
  headlineSerif: 'Location Tracking',
  headlineSuffix: 'Software',
  description: '',
  primaryCtaLabel: '',
  primaryCtaHref: '',
  secondaryCtaLabel: '',
  secondaryCtaHref: '',
};

const DEFAULT_TEAM_TRACKIFY_INTRO_1: SvcIntroSection = {
  __component: 'sections.svc-intro',
  pill: 'ABOUT THE PLATFORM',
  headingPrefix: 'Real-Time Visibility Into\n',
  headingSerif: 'Your Field Operations',
  description:
    'Team Trackify is a workforce tracking and field-operations platform that gives managers real-time visibility into employee locations, attendance, routes, and task execution through a centralized system and mobile app support.\nEliminate operational blind spots and empower your field teams with effortless check-ins and live task updates.',
  ctaLabel: 'Discuss Your Software Project ↗',
  ctaHref: '#footer-consultation',
  image: {
    url: '/images/placeholder.png',
    alternativeText: 'Team Trackify Field Workforce Tracking',
  },
};

const DEFAULT_TEAM_TRACKIFY_INTRO_2: SvcIntroSection = {
  __component: 'sections.svc-intro',
  pill: 'OVERVIEW',
  headingPrefix: 'What Is ',
  headingSerif: 'Team Trackify?',
  description:
    'Team Trackify combines live GPS tracking, geo-tagged attendance, route history, and field task management into one unified platform.\nManagers gain actionable insights into workforce activity and productivity, while field staff can submit updates and check-ins seamlessly from the mobile app.',
  image: {
    url: '/images/placeholder.png',
    alternativeText: 'What Is Team Trackify',
  },
};

const DEFAULT_TEAM_TRACKIFY_CAPABILITIES: SvcCapabilitiesSection = {
  __component: 'sections.svc-capabilities',
  gridColumns: 'cols_3',
  pill: 'CAPABILITIES',
  headingPrefix: 'One Platform. Complete\n',
  headingSerif: 'Field Accountability',
  description:
    'Everything operations managers need to track attendance, routes, and field tasks in real time.',
  showCardCta: false,
  capabilityItems: [
    {
      icon: '📍',
      title: 'Live GPS Tracking',
      description:
        'Monitors field employee movements in real time across territories.',
    },
    {
      icon: '✓',
      title: 'Geo-Tagging & Attendance',
      description:
        'Verifies attendance and location check-ins to support complete transparency.',
    },
    {
      icon: '🗺',
      title: 'Route History',
      description:
        'Tracks travel routes to review field coverage and optimize daily operations.',
    },
    {
      icon: '📋',
      title: 'Task Management',
      description:
        'Assigns, tracks, and manages field tasks efficiently from a central dashboard.',
    },
    {
      icon: '📊',
      title: 'Performance Analytics',
      description:
        'Delivers insights into workforce activity, attendance, and overall productivity.',
    },
    {
      icon: '📱',
      title: 'Mobile App Support',
      description:
        'Enables field staff to submit easy updates and check-ins while on the move.',
    },
  ],
};

const DEFAULT_TEAM_TRACKIFY_PROCESS: SvcProcessSection = {
  __component: 'sections.svc-process',
  pill: 'PROCESS',
  headingPrefix: 'How Team Trackify ',
  headingSerif: 'Works',
  steps: [
    {
      number: '01',
      title: 'Geo-Tagged\nCheck-In',
      description:
        'Field staff mark attendance with verified GPS and location check-ins via mobile.',
    },
    {
      number: '02',
      title: 'Assign &\nTrack Tasks',
      description:
        'Managers assign field tasks and monitor live GPS movement and route coverage.',
    },
    {
      number: '03',
      title: 'Submit\nField Updates',
      description:
        'Staff log task progress and completion updates directly from the mobile app.',
    },
    {
      number: '04',
      title: 'Analyze &\nOptimize',
      description:
        'Review route history, attendance logs, and productivity analytics to optimize operations.',
    },
  ],
};

const DEFAULT_TEAM_TRACKIFY_APPROACH: SvcApproachGridSection = {
  __component: 'sections.svc-approach-grid',
  pill: 'WHY US',
  headingPrefix: 'Why Team Trackify\n',
  headingSerif: 'Stands Out',
  description:
    'Team Trackify improves field accountability, reduces operational blind spots, and helps teams optimize routes and productivity.',
  cards: [
    {
      icon: '📍',
      title: 'Verified GPS & attendance',
    },
    {
      icon: '🗺',
      title: 'Optimized field route coverage',
    },
    {
      icon: '📊',
      title: 'Actionable workforce analytics',
    },
  ],
};

const DEFAULT_TEAM_TRACKIFY_LETS_TALK: SvcCtaSection = {
  __component: 'sections.svc-cta',
  pill: "LET'S TALK",
  headingPrefix: 'Ready to Empower Your ',
  headingSerif: 'Field Workforce?',
  description1:
    'Gain real-time visibility into attendance, routes, and field tasks with Team Trackify.',
  btn1Label: 'Connect Us ↗',
  btn1Href: '#footer-consultation',
  btn2Label: 'Get a free consultation ↗',
  btn2Href: '/contact',
};

export function TeamTrackifyScreen({
  data,
  page,
}: {
  data: LandingPayload;
  page?: PageItem | null;
}) {
  const sections = page?.sections ?? [];
  const heroSection =
    (sections.find((s) => s.__component === 'sections.hero') as HeroSection | undefined) ??
    DEFAULT_TEAM_TRACKIFY_HERO;
  const introSections = sections.filter(
    (s) => s.__component === 'sections.svc-intro'
  ) as SvcIntroSection[];
  const intro1 = introSections[0] ?? DEFAULT_TEAM_TRACKIFY_INTRO_1;
  const intro2 = introSections[1] ?? DEFAULT_TEAM_TRACKIFY_INTRO_2;
  const capabilitiesSection =
    (sections.find(
      (s) =>
        s.__component === 'sections.svc-capabilities' ||
        s.__component === 'sections.capabilities'
    ) as CapabilitiesSectionType | SvcCapabilitiesSection | undefined) ??
    DEFAULT_TEAM_TRACKIFY_CAPABILITIES;
  const processSection =
    (sections.find(
      (s) => s.__component === 'sections.svc-process'
    ) as SvcProcessSection | undefined) ?? DEFAULT_TEAM_TRACKIFY_PROCESS;
  const approachSection =
    (sections.find(
      (s) => s.__component === 'sections.svc-approach-grid'
    ) as SvcApproachGridSection | undefined) ?? DEFAULT_TEAM_TRACKIFY_APPROACH;
  const letsTalkSection =
    (sections.find(
      (s) => s.__component === 'sections.svc-cta'
    ) as SvcCtaSection | undefined) ?? DEFAULT_TEAM_TRACKIFY_LETS_TALK;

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
        currentPath="/products/team-trackify"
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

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
  chip: 'Team Trackify • TrackEveryMove. ProveEveryVisit.',
  headlinePrefix: 'Manage Your Field Workforce',
  headlineSerif: 'With Real-Time Location',
  headlineSuffix: '& Verified Visit Proof',
  description: '',
  primaryCtaLabel: '',
  primaryCtaHref: '',
  secondaryCtaLabel: '',
  secondaryCtaHref: '',
};

const DEFAULT_TEAM_TRACKIFY_INTRO_1: SvcIntroSection = {
  __component: 'sections.svc-intro',
  pill: 'TRUSTED BY 500+ BUSINESSES',
  headingPrefix: 'Move From Guesswork to\n',
  headingSerif: 'Verified Field Accountability',
  description:
    'Replace manual paper logs and unverified check-ins with live GPS tracking, timestamped photo and location visit proof, attendance insights, and mobile apps for iOS and Android.\nBuilt for teams from 10 to 10,000+ users, Team Trackify eliminates blind spots in daily field reporting and customer visits.',
  ctaLabel: 'Book a Live Demo ↗',
  ctaHref: '#footer-consultation',
  image: {
    url: '/images/placeholder.png',
    alternativeText: 'Team Trackify Field Workforce Dashboard',
  },
};

const DEFAULT_TEAM_TRACKIFY_INTRO_2: SvcIntroSection = {
  __component: 'sections.svc-intro',
  pill: 'OVERVIEW',
  headingPrefix: 'What Is ',
  headingSerif: 'Team Trackify?',
  description:
    'Team Trackify is a real-time GPS field workforce tracking, visit proof, and mobile operations platform.\nEvery field visit is backed by photo + GPS location proof, geo-verified attendance logs, and clear performance metrics inside a centralized admin dashboard.',
  image: {
    url: '/images/placeholder.png',
    alternativeText: 'What Is Team Trackify',
  },
};

const DEFAULT_TEAM_TRACKIFY_CAPABILITIES: SvcCapabilitiesSection = {
  __component: 'sections.svc-capabilities',
  gridColumns: 'cols_3',
  pill: 'WHO IT IS FOR',
  headingPrefix: 'Built for Every Mobile &\n',
  headingSerif: 'On-Site Role',
  description:
    'Real-time GPS movement, territory visibility, and photo + location verified check-ins across 6 core field teams.',
  showCardCta: false,
  capabilityItems: [
    {
      icon: '💼',
      title: 'Field Sales Teams',
      description:
        'Track active field movement, monitor client meetings, and collect faster, more accurate visit reporting.',
    },
    {
      icon: '💳',
      title: 'Collection Agents',
      description:
        'Capture reliable location proof for every payment or recovery visit made in the field.',
    },
    {
      icon: '🔧',
      title: 'Service Engineers',
      description:
        'Coordinate on-site service visits, track technician progress, and streamline task execution on the go.',
    },
    {
      icon: '📣',
      title: 'Marketing Executives',
      description:
        'Map territory coverage, review field activity, and evaluate ground-level campaign execution.',
    },
    {
      icon: '📋',
      title: 'Survey & Inspection Teams',
      description:
        'Record location-tagged site checks and inspections with clear verification trails.',
    },
    {
      icon: '🚚',
      title: 'Delivery & Logistics',
      description:
        'Monitor on-ground movement and support timely, accountable local deliveries.',
    },
  ],
};

const DEFAULT_TEAM_TRACKIFY_PROCESS: SvcProcessSection = {
  __component: 'sections.svc-process',
  pill: 'HOW IT WORKS',
  headingPrefix: 'Start Tracking & Verifying ',
  headingSerif: 'In Simple Steps',
  steps: [
    {
      number: '01',
      title: 'Sign Up &\nInvite Team',
      description:
        'Create your organization workspace and onboard field executives, engineers, or agents quickly.',
    },
    {
      number: '02',
      title: 'Track &\nVerify Visits',
      description:
        'Team members log visits from the iOS/Android app using GPS coordinates and live photo verification.',
    },
    {
      number: '03',
      title: 'Monitor\nLive Routes',
      description:
        'Follow real-time field movement, territory coverage, and geo-verified attendance logs.',
    },
    {
      number: '04',
      title: 'Get Real-Time\nInsights',
      description:
        'Review attendance summaries and team performance inside the centralized admin dashboard.',
    },
  ],
};

const DEFAULT_TEAM_TRACKIFY_APPROACH: SvcApproachGridSection = {
  __component: 'sections.svc-approach-grid',
  pill: 'PLATFORM STRENGTHS',
  headingPrefix: 'Accuracy, Security &\n',
  headingSerif: 'Enterprise Scalability',
  description:
    'Trusted by 500+ businesses with iOS & Android mobile apps, cloud backups, and architecture built to scale from 10 to 10,000+ users.',
  cards: [
    {
      icon: '📍',
      title: 'Real-time GPS & visit accuracy',
    },
    {
      icon: '🛡',
      title: 'Secure & reliable cloud backups',
    },
    {
      icon: '📈',
      title: 'Scalable from 10 to 10,000+ users',
    },
  ],
};

const DEFAULT_TEAM_TRACKIFY_LETS_TALK: SvcCtaSection = {
  __component: 'sections.svc-cta',
  pill: "LET'S TALK",
  headingPrefix: 'Ready to Track Every Move & ',
  headingSerif: 'Prove Every Visit?',
  description1:
    'Launch Team Trackify on iOS and Android or connect with Walstar Technologies for custom workflows, ERP/CRM integrations, and enterprise rollout.',
  btn1Label: 'Get Started on TeamTrackify.com ↗',
  btn1Href: 'https://www.teamtrackify.com/',
  btn2Label: 'Book a Live Demo ↗',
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

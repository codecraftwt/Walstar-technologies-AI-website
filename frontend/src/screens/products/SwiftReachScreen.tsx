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

const DEFAULT_SWIFT_HERO: HeroSection = {
  __component: 'sections.hero',
  variant: 'compact',
  chip: 'Swift Reach',
  headlinePrefix: 'Smart Vehicle Service &',
  headlineSerif: 'Car Care',
  headlineSuffix: 'Booking App',
  description: '',
  primaryCtaLabel: '',
  primaryCtaHref: '',
  secondaryCtaLabel: '',
  secondaryCtaHref: '',
};

const DEFAULT_SWIFT_INTRO_1: SvcIntroSection = {
  __component: 'sections.svc-intro',
  pill: 'ABOUT THE PLATFORM',
  headingPrefix: 'Effortless Car Care,\n',
  headingSerif: 'Booked In Seconds',
  description:
    'Swift Reach is a mobile vehicle-care platform that helps vehicle owners discover, compare, and book car wash, cleaning, and maintenance services from their phones with streamlined booking, tracking, and payments.\nIt removes the hassle of calling workshops or waiting in queues by bringing transparent service options and real-time updates into one mobile app.',
  ctaLabel: 'Discuss Your Software Project ↗',
  ctaHref: '#footer-consultation',
  image: {
    url: '/images/placeholder.png',
    alternativeText: 'Swift Reach Vehicle Service Booking App',
  },
};

const DEFAULT_SWIFT_INTRO_2: SvcIntroSection = {
  __component: 'sections.svc-intro',
  pill: 'OVERVIEW',
  headingPrefix: 'What Is ',
  headingSerif: 'Swift Reach?',
  description:
    'Swift Reach connects vehicle owners with trusted car wash, detailing, and maintenance providers through an intuitive mobile interface.\nUsers can add their vehicles once, browse transparent service details, schedule bookings in a few taps, and track service progress and payments all in one place.',
  image: {
    url: '/images/placeholder.png',
    alternativeText: 'What Is Swift Reach',
  },
};

const DEFAULT_SWIFT_CAPABILITIES: SvcCapabilitiesSection = {
  __component: 'sections.svc-capabilities',
  gridColumns: 'cols_3',
  pill: 'CAPABILITIES',
  headingPrefix: 'One App. Complete\n',
  headingSerif: 'Vehicle Care Control',
  description:
    'Everything vehicle owners and service providers need for fast, transparent car care.',
  showCardCta: false,
  capabilityItems: [
    {
      icon: '🚗',
      title: 'Easy Account & Vehicle Setup',
      description:
        'Create an account and add personal and vehicle details to get started quickly.',
    },
    {
      icon: '🔍',
      title: 'Service Discovery & Transparency',
      description:
        'Browse car wash, cleaning, and automotive care options with upfront service details before booking.',
    },
    {
      icon: '⚡',
      title: 'Quick Booking & Tracking',
      description:
        'Select a service and place a request in a few steps, supported by real-time tracking, payments, and workflow automation.',
    },
    {
      icon: '📱',
      title: 'Centralized Vehicle Care',
      description:
        'Keep routine vehicle cleaning and maintenance requests organized in one mobile interface.',
    },
  ],
};

const DEFAULT_SWIFT_PROCESS: SvcProcessSection = {
  __component: 'sections.svc-process',
  pill: 'PROCESS',
  headingPrefix: 'How Swift Reach ',
  headingSerif: 'Works',
  steps: [
    {
      number: '01',
      title: 'Add Your\nVehicle',
      description:
        'Create your account and save your vehicle details in seconds.',
    },
    {
      number: '02',
      title: 'Browse &\nCompare',
      description:
        'Explore car wash, cleaning, and maintenance services with upfront pricing and details.',
    },
    {
      number: '03',
      title: 'Book &\nTrack Live',
      description:
        'Place a booking in a few taps and follow real-time service status updates.',
    },
    {
      number: '04',
      title: 'Pay &\nManage',
      description:
        'Complete seamless digital payments and keep all maintenance history in one place.',
    },
  ],
};

const DEFAULT_SWIFT_APPROACH: SvcApproachGridSection = {
  __component: 'sections.svc-approach-grid',
  pill: 'WHY US',
  headingPrefix: 'Why Swift Reach\n',
  headingSerif: 'Stands Out',
  description:
    'Swift Reach makes routine vehicle care easier to schedule and manage while helping service providers streamline operations and customer retention.',
  cards: [
    {
      icon: '⚡',
      title: 'Fast, tap-and-book scheduling',
    },
    {
      icon: '✓',
      title: 'Upfront transparent service details',
    },
    {
      icon: '📱',
      title: 'Real-time tracking & payments',
    },
  ],
};

const DEFAULT_SWIFT_LETS_TALK: SvcCtaSection = {
  __component: 'sections.svc-cta',
  pill: "LET'S TALK",
  headingPrefix: 'Ready to Simplify ',
  headingSerif: 'Vehicle Care?',
  description1:
    'Deliver seamless car wash and maintenance bookings with Swift Reach.',
  btn1Label: 'Connect Us ↗',
  btn1Href: '#footer-consultation',
  btn2Label: 'Get a free consultation ↗',
  btn2Href: '/contact',
};

export function SwiftReachScreen({
  data,
  page,
}: {
  data: LandingPayload;
  page?: PageItem | null;
}) {
  const sections = page?.sections ?? [];
  const heroSection =
    (sections.find((s) => s.__component === 'sections.hero') as HeroSection | undefined) ??
    DEFAULT_SWIFT_HERO;
  const introSections = sections.filter(
    (s) => s.__component === 'sections.svc-intro'
  ) as SvcIntroSection[];
  const intro1 = introSections[0] ?? DEFAULT_SWIFT_INTRO_1;
  const intro2 = introSections[1] ?? DEFAULT_SWIFT_INTRO_2;
  const capabilitiesSection =
    (sections.find(
      (s) =>
        s.__component === 'sections.svc-capabilities' ||
        s.__component === 'sections.capabilities'
    ) as CapabilitiesSectionType | SvcCapabilitiesSection | undefined) ??
    DEFAULT_SWIFT_CAPABILITIES;
  const processSection =
    (sections.find(
      (s) => s.__component === 'sections.svc-process'
    ) as SvcProcessSection | undefined) ?? DEFAULT_SWIFT_PROCESS;
  const approachSection =
    (sections.find(
      (s) => s.__component === 'sections.svc-approach-grid'
    ) as SvcApproachGridSection | undefined) ?? DEFAULT_SWIFT_APPROACH;
  const letsTalkSection =
    (sections.find(
      (s) => s.__component === 'sections.svc-cta'
    ) as SvcCtaSection | undefined) ?? DEFAULT_SWIFT_LETS_TALK;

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
        currentPath="/products/swift-reach"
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

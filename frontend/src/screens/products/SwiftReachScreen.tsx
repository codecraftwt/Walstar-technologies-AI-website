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
  chip: 'SwiftReach • Doorstep Vehicle Care in Kolhapur',
  headlinePrefix: 'Sparkling Clean, Every Time —',
  headlineSerif: 'Your Ride,',
  headlineSuffix: 'Our Priority',
  description: '',
  primaryCtaLabel: '',
  primaryCtaHref: '',
  secondaryCtaLabel: '',
  secondaryCtaHref: '',
};

const DEFAULT_SWIFT_INTRO_1: SvcIntroSection = {
  __component: 'sections.svc-intro',
  pill: 'MOBILE APP & MONTHLY PLANS',
  headingPrefix: 'Skip Washing Queues &\n',
  headingSerif: 'Save Weekend Hours',
  description:
    'Get reliable doorstep two-wheeler and four-wheeler washing, interior vacuuming, and care right at your home, office, or preferred spot in Kolhapur.\nBuilt and operated by Walstar Technologies / SwiftReach Services with transparent monthly subscription plans starting at ₹400/month.',
  ctaLabel: 'Book Your Doorstep Wash ↗',
  ctaHref: '#footer-consultation',
  image: {
    url: '/images/placeholder.png',
    alternativeText: 'SwiftReach Doorstep Vehicle Care',
  },
};

const DEFAULT_SWIFT_INTRO_2: SvcIntroSection = {
  __component: 'sections.svc-intro',
  pill: 'SERVING KOLHAPUR',
  headingPrefix: 'Where Does ',
  headingSerif: 'SwiftReach Serve?',
  description:
    'Serving key neighborhoods across Kolhapur including Rukmini Nagar / Shivaji Park, Shahupuri, Tarabai Park, Laxmipuri, Rajarampuri, Udyamnagar, and Gandhinagar.\nChoose from Two-Wheeler Basic (₹400/mo), Two-Wheeler Premium (₹600/mo), Four-Wheeler Basic (₹800/mo), or Four-Wheeler Premium (₹1,000/mo) plans.',
  image: {
    url: '/images/placeholder.png',
    alternativeText: 'SwiftReach Kolhapur Coverage',
  },
};

const DEFAULT_SWIFT_CAPABILITIES: SvcCapabilitiesSection = {
  __component: 'sections.svc-capabilities',
  gridColumns: 'cols_2',
  pill: 'WHAT WE DO',
  headingPrefix: 'Complete Vehicle Care\n',
  headingSerif: 'At Your Doorstep',
  description:
    'Gentle, thorough cleaning tailored for daily commuters, family cars, and local fleets.',
  showCardCta: false,
  capabilityItems: [
    {
      icon: '🧽',
      title: 'Exterior Hand Wash',
      description:
        'Careful manual washing using microfiber mitts and pH-neutral shampoos to protect paintwork and gloss without harsh abrasion.',
    },
    {
      icon: '🧹',
      title: 'Interior Vacuuming',
      description:
        'Thorough vacuuming of seats, floor mats, footwells, and hard-to-reach cabin corners for a fresh interior.',
    },
    {
      icon: '🛞',
      title: 'Tyre & Rim Detailing',
      description:
        'Focused cleaning of tyres, alloys, and wheel arches to remove road grime, mud, and brake dust.',
    },
    {
      icon: '📍',
      title: 'Doorstep Service',
      description:
        'Convenient on-location service at your home, office, or apartment complex across Kolhapur—no driving to wash bays required.',
    },
  ],
};

const DEFAULT_SWIFT_PROCESS: SvcProcessSection = {
  __component: 'sections.svc-process',
  pill: 'HOW IT WORKS',
  headingPrefix: 'How SwiftReach ',
  headingSerif: 'Works',
  steps: [
    {
      number: '01',
      title: 'Register &\nAdd Vehicles',
      description:
        'Create your account and add your two-wheeler(s) or four-wheeler(s) in minutes.',
    },
    {
      number: '02',
      title: 'Select a\nSubscription',
      description:
        'Pick a monthly plan that matches your vehicle type and care expectations.',
    },
    {
      number: '03',
      title: 'Schedule\nYour Wash',
      description:
        'Choose your vehicle, doorstep address, and convenient time slot.',
    },
    {
      number: '04',
      title: 'Get Washed\n& Reviewed',
      description:
        'Your vehicle is cleaned on schedule and paired with before/after wash photos and a service report.',
    },
  ],
};

const DEFAULT_SWIFT_APPROACH: SvcApproachGridSection = {
  __component: 'sections.svc-approach-grid',
  pill: 'WHY CHOOSE SWIFTREACH',
  headingPrefix: 'Built for Convenience,\n',
  headingSerif: 'Consistency & Care',
  description:
    'Reliable, on-time doorstep slots with quality cleaning agents, flexible monthly plans, and mindful water usage.',
  cards: [
    {
      icon: '🕒',
      title: 'Scheduled on-time washes',
    },
    {
      icon: '✨',
      title: 'Premium pH-neutral products',
    },
    {
      icon: '💳',
      title: 'Flexible monthly plans',
    },
    {
      icon: '💧',
      title: 'Sustainable water practices',
    },
  ],
};

const DEFAULT_SWIFT_LETS_TALK: SvcCtaSection = {
  __component: 'sections.svc-cta',
  pill: "LET'S TALK",
  headingPrefix: 'Book Your Doorstep ',
  headingSerif: 'Wash Today',
  description1:
    'Available on Google Play & App Store across Kolhapur. Call +91 96234 48771 or connect with our team.',
  btn1Label: 'Book Now / Get Started ↗',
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

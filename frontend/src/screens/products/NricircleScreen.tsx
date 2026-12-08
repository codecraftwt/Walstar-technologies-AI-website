import { HeroBlock } from '@/components/common/HeroBlock';
import { LetsTalkSection } from '@/components/common/LetsTalkSection';
import { ProcessGridSection } from '@/components/common/ProcessGridSection';
import { ServiceIntroSection } from '@/components/common/ServiceIntroSection';
import { WalstarTopbar } from '@/components/common/WalstarBranding';
import { CapabilitiesBlock } from '@/components/home/CapabilitiesSection';
import { WalstarFooter } from '@/components/layout/WalstarFooter';
import { ProductApproachSection } from '@/components/products/ProductApproachSection';
import type { LandingPayload } from '@/types/strapi';
import type {
  CapabilitiesSection as CapabilitiesSectionType,
  HeroSection,
  PageItem,
  ServiceItem,
  SvcApproachGridSection,
  SvcCtaSection,
  SvcIntroSection,
  SvcProcessSection,
} from '@/types/strapi';

const DEFAULT_NRI_HERO: HeroSection = {
  __component: 'sections.hero',
  variant: 'compact',
  chip: 'NRI Circle',
  headlinePrefix: 'Digital Platform For',
  headlineSerif: 'NRI Family',
  headlineSuffix: 'Care & India-Side Assistance',
  description: '',
  primaryCtaLabel: '',
  primaryCtaHref: '',
  secondaryCtaLabel: '',
  secondaryCtaHref: '',
};

const DEFAULT_NRI_INTRO_1: SvcIntroSection = {
  __component: 'sections.svc-intro',
  pill: 'ABOUT THE PLATFORM',
  headingPrefix: 'Bringing India Closer to NRIs,\n',
  headingSerif: 'Wherever They Are',
  description:
    'Living thousands of kilometres away from home shouldn’t mean being disconnected from the people and responsibilities that matter most.\nNRI Circle is a digital platform built to help Indians living abroad manage their families, properties, paperwork, emergencies and everyday needs in India, all from one convenient place.\nWith technology, verified local service providers, dedicated Relationship Managers and transparent service tracking, getting things done in India feels easy and stress-free.',
  ctaLabel: 'Discuss Your Software Project ↗',
  ctaHref: '#footer-consultation',
  image: {
    url: '/images/placeholder.png',
    alternativeText: 'Bringing India Closer to NRIs',
  },
};

const DEFAULT_NRI_INTRO_2: SvcIntroSection = {
  __component: 'sections.svc-intro',
  pill: 'OVERVIEW',
  headingPrefix: 'What Is ',
  headingSerif: 'NRI Circle?',
  description:
    'Living thousands of kilometres away from home shouldn’t mean being disconnected from the people and responsibilities that matter most.\nNRI Circle is a digital platform built to help Indians living abroad manage their families, properties, paperwork, emergencies and everyday needs in India, all from one convenient place.\nWith technology, verified local service providers, dedicated Relationship Managers and transparent service tracking, getting things done in India feels easy and stress-free.',
  image: {
    url: '/images/placeholder.png',
    alternativeText: 'What Is NRI Circle',
  },
};

const NRI_CAPABILITY_SERVICES: ServiceItem[] = [
  {
    id: 1,
    documentId: 'nri-parent-care',
    title: 'Parent Care',
    slug: 'parent-care',
    description:
      'Wellness visits, doctor escorts, medicine delivery, companionship and other support for parents.',
    icon: '♥',
    order: 1,
    themeVariant: 'a',
  },
  {
    id: 2,
    documentId: 'nri-property-management',
    title: 'Property Management',
    slug: 'property-management',
    description:
      'Homes, land, tenants, maintenance, cleaning, inspections, repairs and bill payments without being present.',
    icon: '🏛',
    order: 2,
    themeVariant: 'a',
  },
  {
    id: 3,
    documentId: 'nri-documents-government',
    title: 'Documents & Government',
    slug: 'documents-government',
    description:
      'PAN, Aadhaar updates, property tax, certificates, notary work and more.',
    icon: '📄',
    order: 3,
    themeVariant: 'a',
  },
  {
    id: 4,
    documentId: 'nri-emergency-assistance',
    title: '24x7 Emergency Assistance',
    slug: 'emergency-assistance',
    description:
      'Support during medical emergencies, hospital visits, ambulance needs, break-ins and urgent situations.',
    icon: '🚑',
    order: 4,
    themeVariant: 'a',
  },
  {
    id: 5,
    documentId: 'nri-gifts-celebrations',
    title: 'Gifts & Celebrations',
    slug: 'gifts-celebrations',
    description:
      'Birthdays, anniversaries and festivals made special with local gift delivery and celebration arrangements.',
    icon: '🎁',
    order: 5,
    themeVariant: 'a',
  },
  {
    id: 6,
    documentId: 'nri-additional-services',
    title: 'Additional Services',
    slug: 'additional-services',
    description:
      'Legal and financial help, insurance, travel, vehicles, pets, education, farm management, religious services and return-to-India planning.',
    icon: '⚙',
    order: 6,
    themeVariant: 'a',
  },
];

const DEFAULT_NRI_CAPABILITIES: CapabilitiesSectionType = {
  __component: 'sections.capabilities',
  pill: 'SERVICES',
  headingPrefix: 'One Platform. Multiple\n',
  headingSerif: 'India-Side Services',
  subtitle: 'Everything an NRI family needs back home, managed by one coordinated team.',
  showCardCta: false,
  showOverlapBanner: false,
};

const DEFAULT_NRI_PROCESS: SvcProcessSection = {
  __component: 'sections.svc-process',
  pill: 'PROCESS',
  headingPrefix: 'How NRI Circle ',
  headingSerif: 'Works',
  steps: [
    {
      number: '01',
      title: 'Raise a\nRequest',
      description:
        'Book from the app, website or WhatsApp, or call your Relationship Manager and they\'ll do it for you.',
    },
    {
      number: '02',
      title: 'Verified Vendor\nAssigned',
      description:
        'We assign a suitable local provider based on the service, location and other relevant criteria.',
    },
    {
      number: '03',
      title: 'Done, With\nProof',
      description:
        'The job is completed with GPS check-in and geo-tagged photos and videos. No visit goes unverified.',
    },
    {
      number: '04',
      title: 'Report on\nWhatsApp',
      description:
        'Your manager reviews the report and sends it to you on the app and WhatsApp. Rate it, and you\'re done.',
    },
  ],
};

const DEFAULT_NRI_APPROACH: SvcApproachGridSection = {
  __component: 'sections.svc-approach-grid',
  pill: 'WHY US',
  headingPrefix: 'Why NRI Circle\n',
  headingSerif: 'Stands Out',
  description:
    'NRI Circle goes beyond a marketplace or directory. It combines technology, verified local execution and human coordination into one complete support ecosystem. No more searching for vendors, making endless calls or depending on family members to coordinate everything.',
  cards: [
    {
      icon: '✓',
      title: 'Verified & transparent services',
    },
    {
      icon: '⚡',
      title: 'Faster response',
    },
    {
      icon: '⊞',
      title: 'Centralized service management',
    },
  ],
};

const DEFAULT_NRI_LETS_TALK: SvcCtaSection = {
  __component: 'sections.svc-cta',
  pill: 'LET\'S TALK',
  headingPrefix: 'Ready to Care for Family ',
  headingSerif: 'From Anywhere?',
  description1:
    'Whether it\'s a parent\'s check-up or a property inspection, NRI Circle gets it done with proof.',
  btn1Label: 'Connect Us ↗',
  btn1Href: '#footer-consultation',
  btn2Label: 'Get a free consultation ↗',
  btn2Href: '/contact',
};

export function NricircleScreen({
  data,
  page,
}: {
  data: LandingPayload;
  page?: PageItem | null;
}) {
  const sections = page?.sections ?? [];
  const heroSection =
    (sections.find((s) => s.__component === 'sections.hero') as HeroSection | undefined) ??
    DEFAULT_NRI_HERO;
  const introSections = sections.filter(
    (s) => s.__component === 'sections.svc-intro'
  ) as SvcIntroSection[];
  const intro1 = introSections[0] ?? DEFAULT_NRI_INTRO_1;
  const intro2 = introSections[1] ?? DEFAULT_NRI_INTRO_2;
  const capabilitiesSection =
    (sections.find(
      (s) => s.__component === 'sections.capabilities'
    ) as CapabilitiesSectionType | undefined) ?? DEFAULT_NRI_CAPABILITIES;
  const processSection =
    (sections.find(
      (s) => s.__component === 'sections.svc-process'
    ) as SvcProcessSection | undefined) ?? DEFAULT_NRI_PROCESS;
  const approachSection =
    (sections.find(
      (s) => s.__component === 'sections.svc-approach-grid'
    ) as SvcApproachGridSection | undefined) ?? DEFAULT_NRI_APPROACH;
  const letsTalkSection =
    (sections.find(
      (s) => s.__component === 'sections.svc-cta'
    ) as SvcCtaSection | undefined) ?? DEFAULT_NRI_LETS_TALK;

  return (
    <div className="min-h-screen bg-[#f5f6f8] text-[#11142d]">
      <WalstarTopbar siteSetting={data.siteSetting} />

      <HeroBlock
        section={heroSection}
        navbar={data.navbar}
        siteSetting={data.siteSetting}
        services={data.services}
        includeNavbar={true}
      />

      <ServiceIntroSection section={intro1} />

      <ServiceIntroSection
        section={intro2}
        reverse
        bgClassName="bg-[#DDEFFF]"
      />

      <CapabilitiesBlock
        section={capabilitiesSection}
        fallbackServices={NRI_CAPABILITY_SERVICES}
      />

      <ProcessGridSection section={processSection} columns={4} />

      <ProductApproachSection section={approachSection} />

      <LetsTalkSection section={letsTalkSection} />

      <WalstarFooter
        footer={data.footer}
        siteSetting={data.siteSetting}
      />
    </div>
  );
}

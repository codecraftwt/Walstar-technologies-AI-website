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
  pill: 'About NRI Circle',
  headingPrefix: 'Bringing India Closer to NRIs,\n',
  headingSerif: 'Wherever They Are',
  description:
    'Living abroad shouldn’t mean worrying about aging parents, property upkeep, or pending paperwork back home. NRI Circle is a digital platform that connects Non-Resident Indians with verified, reliable, and transparent India-side assistance—so your family and commitments are always in safe hands.\n\nFrom healthcare coordination and home maintenance to legal documentation and emergency support, we act as your trusted local presence in India.',
  ctaLabel: 'Start Your India Care Journey',
  ctaHref: '#footer-consultation',
  image: {
    url: '/images/placeholder.png',
    alternativeText: 'Bringing India Closer to NRIs',
  },
};

const DEFAULT_NRI_INTRO_2: SvcIntroSection = {
  __component: 'sections.svc-intro',
  pill: 'What Is It?',
  headingPrefix: 'What Is ',
  headingSerif: 'NRI Circle?',
  description:
    'NRI Circle is a dedicated concierge and care-management platform built specifically for Non-Resident Indians. Whether you need routine wellness check-ins for your parents, property inspections, government document processing, or urgent on-ground help, our vetted network handles it end-to-end.\n\nEvery request is tracked with photo/video proof, transparent pricing, and real-time WhatsApp updates—giving you complete peace of mind from anywhere in the world.',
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
      'Regular wellness check-ins, doctor appointment coordination, medicine delivery, and companionship visits for your loved ones.',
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
      'Periodic property inspections, tenant coordination, utility bill payments, repairs, and upkeep with photo/video reports.',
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
      'Hassle-free assistance with PAN, Aadhaar, birth/marriage certificates, notarization, and local municipal paperwork.',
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
      'Rapid on-ground response for medical emergencies, hospitalization support, and urgent family situations anytime.',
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
      'Thoughtful festive deliveries, birthday surprises, and personalized occasion planning to stay close to family milestones.',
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
      'Custom errands, banking coordination, travel pickups, and tailored local assistance based on your family’s needs.',
    icon: '⚙',
    order: 6,
    themeVariant: 'a',
  },
];

const DEFAULT_NRI_CAPABILITIES: CapabilitiesSectionType = {
  __component: 'sections.capabilities',
  pill: 'Our Services',
  headingPrefix: 'One Platform. Multiple\n',
  headingSerif: 'India-Side Services',
  subtitle: 'Everything you need to manage home, family, and commitments.',
  showCardCta: false,
  showOverlapBanner: false,
};

const DEFAULT_NRI_PROCESS: SvcProcessSection = {
  __component: 'sections.svc-process',
  pill: 'How It Works',
  headingPrefix: 'How NRI Circle ',
  headingSerif: 'Works',
  steps: [
    {
      number: '01',
      title: 'Raise a\nRequest',
      description:
        'Submit your requirement online or via WhatsApp in under a minute.',
    },
    {
      number: '02',
      title: 'Verified Vendor\nAssigned',
      description:
        'We match your task with a background-checked local specialist.',
    },
    {
      number: '03',
      title: 'Track With\nProof',
      description:
        'Receive timestamped photos, videos, and status milestones.',
    },
    {
      number: '04',
      title: 'Updates on\nWhatsApp',
      description:
        'Stay informed in real time with a dedicated relationship manager.',
    },
  ],
};

const DEFAULT_NRI_APPROACH: SvcApproachGridSection = {
  __component: 'sections.svc-approach-grid',
  pill: 'Why Us',
  headingPrefix: 'Why NRI Circle\n',
  headingSerif: 'Stands Out',
  description:
    'We combine technology with human empathy to deliver trustworthy, transparent, and accountable India-side care—built around the real challenges NRIs face.',
  cards: [
    {
      icon: '✓',
      title: 'Verified & Background-Checked Staff',
    },
    {
      icon: '⚡',
      title: 'Real-Time Updates',
    },
    {
      icon: '👤',
      title: 'Dedicated Relationship Manager',
    },
  ],
};

const DEFAULT_NRI_LETS_TALK: SvcCtaSection = {
  __component: 'sections.svc-cta',
  pill: 'Get Started',
  headingPrefix: 'Ready to Care for Family ',
  headingSerif: 'From Anywhere?',
  description1:
    'Join thousands of NRIs who trust NRI Circle for reliable, transparent India-side support.',
  btn1Label: 'Get Started',
  btn1Href: '#footer-consultation',
  btn2Label: 'Talk to Our Team',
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

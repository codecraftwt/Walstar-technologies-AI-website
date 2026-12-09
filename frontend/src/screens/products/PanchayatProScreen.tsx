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

const DEFAULT_PANCHAYAT_HERO: HeroSection = {
  __component: 'sections.hero',
  variant: 'compact',
  chip: 'Panchayat Pro',
  headlinePrefix: 'Digital Gram Panchayat &',
  headlineSerif: 'Village Management',
  headlineSuffix: 'Platform',
  description: '',
  primaryCtaLabel: '',
  primaryCtaHref: '',
  secondaryCtaLabel: '',
  secondaryCtaHref: '',
};

const DEFAULT_PANCHAYAT_INTRO_1: SvcIntroSection = {
  __component: 'sections.svc-intro',
  pill: 'ABOUT THE PLATFORM',
  headingPrefix: 'Modernizing Village Governance\n',
  headingSerif: 'With Paperless Precision',
  description:
    'Panchayat Pro is a digital management platform built to make village and Gram Panchayat administration simpler, faster, more accurate, and paperless—with dedicated focus on Gram Panchayats in Maharashtra as well as community request and record workflows.\nIt replaces manual registers and fragmented paperwork with a unified digital system for certificates, tax collection, citizen requests, and transparent reporting.',
  ctaLabel: 'Discuss Your Software Project ↗',
  ctaHref: '#footer-consultation',
  image: {
    url: '/images/placeholder.png',
    alternativeText: 'Panchayat Pro Digital Gram Panchayat Platform',
  },
};

const DEFAULT_PANCHAYAT_INTRO_2: SvcIntroSection = {
  __component: 'sections.svc-intro',
  pill: 'OVERVIEW',
  headingPrefix: 'What Is ',
  headingSerif: 'Panchayat Pro?',
  description:
    'Panchayat Pro empowers Gram Panchayats to digitize village records, issue civic certificates, collect taxes online, and handle citizen requests from one centralized portal.\nDesigned for both administrators and residents, it streamlines Namuna 8, 9, and 10 workflows, improves transparency, and provides data analytics for local development planning.',
  image: {
    url: '/images/placeholder.png',
    alternativeText: 'What Is Panchayat Pro',
  },
};

const DEFAULT_PANCHAYAT_CAPABILITIES: SvcCapabilitiesSection = {
  __component: 'sections.svc-capabilities',
  gridColumns: 'cols_3',
  pill: 'CAPABILITIES',
  headingPrefix: 'One Platform. Complete\n',
  headingSerif: 'Gram Panchayat Control',
  description:
    'Everything a Gram Panchayat needs to digitize records, serve citizens faster, and manage village administration.',
  showCardCta: false,
  capabilityItems: [
    {
      icon: '📁',
      title: 'Paperless Administration & Records',
      description:
        'Digitizes Gram Panchayat documentation and village records to reduce paperwork, time, and administrative effort.',
    },
    {
      icon: '📜',
      title: 'Certificates & Civic Workflows',
      description:
        'Supports workflows for property tax, birth, death, marriage, and residence certificates, plus Namuna 8, 9, and 10.',
    },
    {
      icon: '💳',
      title: 'Online Tax & Fee Payments',
      description:
        'Enables convenient citizen payments across methods such as cash, UPI, and net banking.',
    },
    {
      icon: '📢',
      title: 'Citizen Requests & Announcements',
      description:
        'Allows residents to submit service requests, track issues, and view local announcements while administrators share updates.',
    },
    {
      icon: '📊',
      title: 'Data Analytics & Custom Reports',
      description:
        'Provides structured reporting and insights to support village development planning and audits.',
    },
  ],
};

const DEFAULT_PANCHAYAT_PROCESS: SvcProcessSection = {
  __component: 'sections.svc-process',
  pill: 'PROCESS',
  headingPrefix: 'How Panchayat Pro ',
  headingSerif: 'Works',
  steps: [
    {
      number: '01',
      title: 'Digitize\nVillage Records',
      description:
        'Onboard Gram Panchayat registers, property records, and Namuna 8, 9, and 10 data into the system.',
    },
    {
      number: '02',
      title: 'Submit Citizen\nRequests',
      description:
        'Residents apply for certificates, submit service requests, or pay property taxes via UPI, net banking, or cash.',
    },
    {
      number: '03',
      title: 'Process &\nVerify',
      description:
        'Administrators review, approve, and issue digital certificates with full audit trails.',
    },
    {
      number: '04',
      title: 'Track &\nReport',
      description:
        'Generate custom reports, publish announcements, and monitor village development metrics.',
    },
  ],
};

const DEFAULT_PANCHAYAT_APPROACH: SvcApproachGridSection = {
  __component: 'sections.svc-approach-grid',
  pill: 'WHY US',
  headingPrefix: 'Why Panchayat Pro\n',
  headingSerif: 'Stands Out',
  description:
    'Panchayat Pro streamlines village record-keeping, speeds up citizen services and fee collection, and improves transparency and reporting across Gram Panchayats.',
  cards: [
    {
      icon: '✓',
      title: 'Paperless & accurate records',
    },
    {
      icon: '⚡',
      title: 'Faster citizen service delivery',
    },
    {
      icon: '⊞',
      title: 'Transparent reporting & analytics',
    },
  ],
};

const DEFAULT_PANCHAYAT_LETS_TALK: SvcCtaSection = {
  __component: 'sections.svc-cta',
  pill: "LET'S TALK",
  headingPrefix: 'Ready to Digitize Your ',
  headingSerif: 'Gram Panchayat?',
  description1:
    'Bring paperless efficiency, online tax collection, and transparent citizen services to your village with Panchayat Pro.',
  btn1Label: 'Connect Us ↗',
  btn1Href: '#footer-consultation',
  btn2Label: 'Get a free consultation ↗',
  btn2Href: '/contact',
};

export function PanchayatProScreen({
  data,
  page,
}: {
  data: LandingPayload;
  page?: PageItem | null;
}) {
  const sections = page?.sections ?? [];
  const heroSection =
    (sections.find((s) => s.__component === 'sections.hero') as HeroSection | undefined) ??
    DEFAULT_PANCHAYAT_HERO;
  const introSections = sections.filter(
    (s) => s.__component === 'sections.svc-intro'
  ) as SvcIntroSection[];
  const intro1 = introSections[0] ?? DEFAULT_PANCHAYAT_INTRO_1;
  const intro2 = introSections[1] ?? DEFAULT_PANCHAYAT_INTRO_2;
  const capabilitiesSection =
    (sections.find(
      (s) =>
        s.__component === 'sections.svc-capabilities' ||
        s.__component === 'sections.capabilities'
    ) as CapabilitiesSectionType | SvcCapabilitiesSection | undefined) ??
    DEFAULT_PANCHAYAT_CAPABILITIES;
  const processSection =
    (sections.find(
      (s) => s.__component === 'sections.svc-process'
    ) as SvcProcessSection | undefined) ?? DEFAULT_PANCHAYAT_PROCESS;
  const approachSection =
    (sections.find(
      (s) => s.__component === 'sections.svc-approach-grid'
    ) as SvcApproachGridSection | undefined) ?? DEFAULT_PANCHAYAT_APPROACH;
  const letsTalkSection =
    (sections.find(
      (s) => s.__component === 'sections.svc-cta'
    ) as SvcCtaSection | undefined) ?? DEFAULT_PANCHAYAT_LETS_TALK;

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
        currentPath="/products/panchayat-pro"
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

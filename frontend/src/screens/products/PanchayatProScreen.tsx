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
  chip: 'PanchayatPro • Digital Panchayat & Village Operations',
  headlinePrefix: 'Smart Digital Management For',
  headlineSerif: 'Modern Village &',
  headlineSuffix: 'Panchayat Operations',
  description: '',
  primaryCtaLabel: '',
  primaryCtaHref: '',
  secondaryCtaLabel: '',
  secondaryCtaHref: '',
};

const DEFAULT_PANCHAYAT_INTRO_1: SvcIntroSection = {
  __component: 'sections.svc-intro',
  pill: 'BUILT BY WALSTAR TECHNOLOGIES',
  headingPrefix: 'Marathi-Friendly Web & Mobile\n',
  headingSerif: 'Village Administration',
  description:
    'Streamline record-keeping, tax collection workflows, certificate/request tracking, and community coordination in a simple Marathi-friendly web and mobile platform.\nDesigned to reduce manual paperwork, save time, and bring clarity to everyday local operations.',
  ctaLabel: 'Request a Demo ↗',
  ctaHref: '#footer-consultation',
  image: {
    url: '/images/placeholder.png',
    alternativeText: 'PanchayatPro Digital Village Management',
  },
};

const DEFAULT_PANCHAYAT_INTRO_2: SvcIntroSection = {
  __component: 'sections.svc-intro',
  pill: 'OVERVIEW',
  headingPrefix: 'What Is ',
  headingSerif: 'PanchayatPro?',
  description:
    'PanchayatPro is a digital village and Gram Panchayat administration platform built by Walstar Technologies in Kolhapur, Maharashtra.\nWith a native Marathi interface (मराठी भाषेतील इंटरफेस), Property Tax & Namuna 8, 9, 10 registers, and online payment support (Cash, UPI, Net Banking), staff can work confidently without heavy technical training.',
  image: {
    url: '/images/placeholder.png',
    alternativeText: 'What Is PanchayatPro',
  },
};

const DEFAULT_PANCHAYAT_CAPABILITIES: SvcCapabilitiesSection = {
  __component: 'sections.svc-capabilities',
  gridColumns: 'cols_3',
  pill: 'CAPABILITIES',
  headingPrefix: 'Comprehensive Tools\n',
  headingSerif: 'In One Place',
  description:
    'Designed to reduce manual paperwork, save time, and bring clarity to everyday local operations.',
  showCardCta: false,
  capabilityItems: [
    {
      icon: '🏛',
      title: 'Property Tax & Namuna 8, 9, 10',
      description:
        'Track property records, tax dues, and standard registers/forms (Namuna 8, 9, 10) in an organized digital format.',
    },
    {
      icon: '📜',
      title: 'Certificate & Record Workflows',
      description:
        'Manage birth, death, marriage, and residence record requests and documentation smoothly without scattered registers.',
    },
    {
      icon: '💳',
      title: 'Online & Offline Payment Support',
      description:
        'Support convenient payment collection including Cash, UPI, and Net Banking options.',
    },
    {
      icon: '🌐',
      title: 'Marathi-First Usability',
      description:
        'Intuitive Marathi interface built so staff and operators can work confidently without heavy technical training.',
    },
    {
      icon: '📁',
      title: 'Paperless & Time-Saving Ops',
      description:
        'Reduce physical register handling, speed up lookups, and minimize repetitive manual work.',
    },
    {
      icon: '📱',
      title: 'Web & Mobile Accessibility',
      description:
        'Access records and updates from the web portal and mobile app during working hours.',
    },
  ],
};

const DEFAULT_PANCHAYAT_PROCESS: SvcProcessSection = {
  __component: 'sections.svc-process',
  pill: 'HOW IT WORKS',
  headingPrefix: 'Get Started With ',
  headingSerif: 'Digital Workflows',
  steps: [
    {
      number: '01',
      title: 'Workspace &\nSetup',
      description:
        'Configure your organization/community workspace and onboard authorized staff members.',
    },
    {
      number: '02',
      title: 'Digitize Records\n& Masters',
      description:
        'Organize property/record entries, standard forms, and service requests in a central system.',
    },
    {
      number: '03',
      title: 'Collect &\nTrack Payments',
      description:
        'Process Cash, UPI, and Net Banking payments and track request statuses in real time.',
    },
    {
      number: '04',
      title: 'Generate\nCustom Reports',
      description:
        'Generate clear operational summaries and custom reports for routine administrative review.',
    },
  ],
};

const DEFAULT_PANCHAYAT_APPROACH: SvcApproachGridSection = {
  __component: 'sections.svc-approach-grid',
  pill: 'KEY BENEFITS',
  headingPrefix: 'Built for Teams &\n',
  headingSerif: 'Communities',
  description:
    'PanchayatPro is a privately developed software application by Walstar Technologies that lowers paper overhead, speeds up lookups, and keeps records access-controlled.',
  cards: [
    {
      icon: '🛡',
      title: 'Data security & privacy',
    },
    {
      icon: '💰',
      title: 'Cost-effective paperless solution',
    },
    {
      icon: '⚡',
      title: 'Faster turnaround & lookups',
    },
    {
      icon: '📊',
      title: 'Custom administrative reporting',
    },
  ],
};

const DEFAULT_PANCHAYAT_LETS_TALK: SvcCtaSection = {
  __component: 'sections.svc-cta',
  pill: "LET'S TALK",
  headingPrefix: 'Digitize Your Operations With ',
  headingSerif: 'Walstar Technologies',
  description1:
    'Connect with Walstar Technologies in Kolhapur for a live walkthrough, custom reporting requirements, and guided onboarding.',
  btn1Label: 'Visit PanchayatPro.in ↗',
  btn1Href: 'https://panchayatpro.in/',
  btn2Label: 'Book Demo With Walstar ↗',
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

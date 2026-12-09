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

const DEFAULT_HOSPITAL_HERO: HeroSection = {
  __component: 'sections.hero',
  variant: 'compact',
  chip: 'Multispecialty Hospital',
  headlinePrefix: 'All-In-One Cloud',
  headlineSerif: 'Healthcare & Hospital',
  headlineSuffix: 'Management Platform',
  description: '',
  primaryCtaLabel: '',
  primaryCtaHref: '',
  secondaryCtaLabel: '',
  secondaryCtaHref: '',
};

const DEFAULT_HOSPITAL_INTRO_1: SvcIntroSection = {
  __component: 'sections.svc-intro',
  pill: 'ABOUT THE PLATFORM',
  headingPrefix: 'Unified Hospital Operations\n',
  headingSerif: 'For Better Patient Care',
  description:
    'Multispecialty Hospital Management System is a unified cloud-based healthcare platform for clinics and multispecialty hospitals that connects patient care, appointments, diagnostics, pharmacy, billing, and analytics.\nBy bringing every department onto a single real-time system, healthcare teams reduce manual errors and focus more time on patients.',
  ctaLabel: 'Discuss Your Software Project ↗',
  ctaHref: '#footer-consultation',
  image: {
    url: '/images/placeholder.png',
    alternativeText: 'Multispecialty Hospital Management System',
  },
};

const DEFAULT_HOSPITAL_INTRO_2: SvcIntroSection = {
  __component: 'sections.svc-intro',
  pill: 'OVERVIEW',
  headingPrefix: 'What Is ',
  headingSerif: 'Multispecialty Hospital?',
  description:
    'Designed for both growing clinics and full-scale multispecialty hospitals, the platform centralizes Electronic Medical Records (EMR), appointment scheduling, lab and pharmacy coordination, and automated billing & insurance claims.\nAuthorized staff can access real-time dashboards and patient histories securely from any location.',
  image: {
    url: '/images/placeholder.png',
    alternativeText: 'What Is Multispecialty Hospital',
  },
};

const DEFAULT_HOSPITAL_CAPABILITIES: SvcCapabilitiesSection = {
  __component: 'sections.svc-capabilities',
  gridColumns: 'cols_3',
  pill: 'CAPABILITIES',
  headingPrefix: 'One Cloud Platform. Complete\n',
  headingSerif: 'Hospital Coordination',
  description:
    'Everything clinics and multispecialty hospitals need to connect clinical care, diagnostics, and administration.',
  showCardCta: false,
  capabilityItems: [
    {
      icon: '🩺',
      title: 'Electronic Medical Records (EMR)',
      description:
        'Maintains centralized, accurate patient records for faster, informed treatment decisions.',
    },
    {
      icon: '📅',
      title: 'Appointment & Patient Flow',
      description:
        'Simplifies scheduling, reduces waiting times, and coordinates clinic or hospital visits.',
    },
    {
      icon: '💳',
      title: 'Billing & Insurance Processing',
      description:
        'Automates billing operations and supports insurance claim workflows with higher accuracy.',
    },
    {
      icon: '🧪',
      title: 'Lab & Pharmacy Integration',
      description:
        'Connects diagnostic labs and pharmacy operations with clinical workflows for smoother coordination.',
    },
    {
      icon: '📊',
      title: 'Real-Time Analytics & Cloud Access',
      description:
        'Offers reporting dashboards and scalable cloud access from authorized locations.',
    },
  ],
};

const DEFAULT_HOSPITAL_PROCESS: SvcProcessSection = {
  __component: 'sections.svc-process',
  pill: 'PROCESS',
  headingPrefix: 'How Hospital Management ',
  headingSerif: 'Works',
  steps: [
    {
      number: '01',
      title: 'Register &\nSchedule',
      description:
        'Book appointments and manage patient check-ins to minimize waiting times.',
    },
    {
      number: '02',
      title: 'Clinical Care\n& EMR',
      description:
        'Doctors access centralized EMR histories and record diagnoses and prescriptions.',
    },
    {
      number: '03',
      title: 'Lab & Pharmacy\nSync',
      description:
        'Diagnostic orders and prescriptions flow directly to lab and pharmacy teams.',
    },
    {
      number: '04',
      title: 'Billing &\nAnalytics',
      description:
        'Automate invoices, process insurance claims, and monitor hospital performance in real time.',
    },
  ],
};

const DEFAULT_HOSPITAL_APPROACH: SvcApproachGridSection = {
  __component: 'sections.svc-approach-grid',
  pill: 'WHY US',
  headingPrefix: 'Why Multispecialty Hospital\n',
  headingSerif: 'Stands Out',
  description:
    'Reduces manual errors, improves inter-departmental coordination, and supports faster, more reliable patient care across your entire healthcare facility.',
  cards: [
    {
      icon: '✓',
      title: 'Fewer manual & billing errors',
    },
    {
      icon: '🔗',
      title: 'Seamless inter-department sync',
    },
    {
      icon: '☁',
      title: 'Scalable cloud access anywhere',
    },
  ],
};

const DEFAULT_HOSPITAL_LETS_TALK: SvcCtaSection = {
  __component: 'sections.svc-cta',
  pill: "LET'S TALK",
  headingPrefix: 'Ready to Streamline Your ',
  headingSerif: 'Hospital Operations?',
  description1:
    'Unify EMR, appointments, labs, pharmacy, and billing in one cloud platform.',
  btn1Label: 'Connect Us ↗',
  btn1Href: '#footer-consultation',
  btn2Label: 'Get a free consultation ↗',
  btn2Href: '/contact',
};

export function MultispecialtyHospitalScreen({
  data,
  page,
}: {
  data: LandingPayload;
  page?: PageItem | null;
}) {
  const sections = page?.sections ?? [];
  const heroSection =
    (sections.find((s) => s.__component === 'sections.hero') as HeroSection | undefined) ??
    DEFAULT_HOSPITAL_HERO;
  const introSections = sections.filter(
    (s) => s.__component === 'sections.svc-intro'
  ) as SvcIntroSection[];
  const intro1 = introSections[0] ?? DEFAULT_HOSPITAL_INTRO_1;
  const intro2 = introSections[1] ?? DEFAULT_HOSPITAL_INTRO_2;
  const capabilitiesSection =
    (sections.find(
      (s) =>
        s.__component === 'sections.svc-capabilities' ||
        s.__component === 'sections.capabilities'
    ) as CapabilitiesSectionType | SvcCapabilitiesSection | undefined) ??
    DEFAULT_HOSPITAL_CAPABILITIES;
  const processSection =
    (sections.find(
      (s) => s.__component === 'sections.svc-process'
    ) as SvcProcessSection | undefined) ?? DEFAULT_HOSPITAL_PROCESS;
  const approachSection =
    (sections.find(
      (s) => s.__component === 'sections.svc-approach-grid'
    ) as SvcApproachGridSection | undefined) ?? DEFAULT_HOSPITAL_APPROACH;
  const letsTalkSection =
    (sections.find(
      (s) => s.__component === 'sections.svc-cta'
    ) as SvcCtaSection | undefined) ?? DEFAULT_HOSPITAL_LETS_TALK;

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
        currentPath="/products/multispecialty-hospital"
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

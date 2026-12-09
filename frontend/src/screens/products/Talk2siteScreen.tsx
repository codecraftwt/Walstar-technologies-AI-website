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

const DEFAULT_TALK2SITE_HERO: HeroSection = {
  __component: 'sections.hero',
  variant: 'compact',
  chip: 'Talk2Site',
  headlinePrefix: 'AI Chatbot SaaS For',
  headlineSerif: 'Website Automation',
  headlineSuffix: '& Lead Generation',
  description: '',
  primaryCtaLabel: '',
  primaryCtaHref: '',
  secondaryCtaLabel: '',
  secondaryCtaHref: '',
};

const DEFAULT_TALK2SITE_INTRO_1: SvcIntroSection = {
  __component: 'sections.svc-intro',
  pill: 'ABOUT THE PLATFORM',
  headingPrefix: 'Turn Every Website Visit Into\n',
  headingSerif: 'A Qualified Conversation',
  description:
    'Talk2Site turns business websites into a 24/7 AI sales and support assistant that engages visitors in real time, answers questions, qualifies leads, and drives conversions without manual delays.\nBuilt for modern businesses that cannot afford missed inquiries, it delivers instant, accurate responses around the clock while routing qualified prospects directly into your sales pipeline.',
  ctaLabel: 'Discuss Your Software Project ↗',
  ctaHref: '#footer-consultation',
  image: {
    url: '/images/placeholder.png',
    alternativeText: 'Talk2Site AI Sales Assistant',
  },
};

const DEFAULT_TALK2SITE_INTRO_2: SvcIntroSection = {
  __component: 'sections.svc-intro',
  pill: 'OVERVIEW',
  headingPrefix: 'What Is ',
  headingSerif: 'Talk2Site?',
  description:
    'Talk2Site is an AI-powered chatbot SaaS platform designed to automate customer engagement and lead capture on your website.\nInstead of static contact forms or slow email replies, Talk2Site greets visitors, understands their intent, answers product or service questions, and qualifies leads in real time across multiple languages.',
  image: {
    url: '/images/placeholder.png',
    alternativeText: 'What Is Talk2Site',
  },
};

const DEFAULT_TALK2SITE_CAPABILITIES: SvcCapabilitiesSection = {
  __component: 'sections.svc-capabilities',
  gridColumns: 'cols_3',
  pill: 'CAPABILITIES',
  headingPrefix: 'One AI Assistant. Multiple\n',
  headingSerif: 'Growth Workflows',
  description:
    'Everything your website needs to engage visitors, qualify leads, and automate support 24/7.',
  showCardCta: false,
  capabilityItems: [
    {
      icon: '💬',
      title: 'AI-Powered Conversations',
      description:
        'Delivers accurate, human-like responses in real time to handle visitor questions and guide users.',
    },
    {
      icon: '🎯',
      title: 'Lead Generation & Qualification',
      description:
        'Captures and qualifies prospective customers around the clock without manual intervention.',
    },
    {
      icon: '⚙',
      title: 'Custom Chatbot Workflows',
      description:
        'Tailors conversation journeys for customer support, sales, or onboarding.',
    },
    {
      icon: '🌐',
      title: 'Multi-Language Support',
      description:
        'Communicates across multiple languages to serve broader regional and global audiences.',
    },
    {
      icon: '🔗',
      title: 'CRM & Third-Party Integrations',
      description:
        'Connects with CRM systems, email tools, and business applications to sync leads and workflows.',
    },
    {
      icon: '📊',
      title: 'Analytics & Insights',
      description:
        'Tracks performance metrics, user behavior, and chatbot effectiveness via reporting dashboards.',
    },
  ],
};

const DEFAULT_TALK2SITE_PROCESS: SvcProcessSection = {
  __component: 'sections.svc-process',
  pill: 'PROCESS',
  headingPrefix: 'How Talk2Site ',
  headingSerif: 'Works',
  steps: [
    {
      number: '01',
      title: 'Connect Your\nWebsite',
      description:
        'Embed Talk2Site on your site and train it on your pages, FAQs, and product details.',
    },
    {
      number: '02',
      title: 'Engage\nVisitors 24/7',
      description:
        'The AI assistant greets visitors in real time, answers questions, and guides them.',
    },
    {
      number: '03',
      title: 'Qualify &\nCapture Leads',
      description:
        'Custom workflows collect contact details and qualify intent automatically.',
    },
    {
      number: '04',
      title: 'Sync &\nOptimize',
      description:
        'Leads sync to your CRM while analytics dashboards track conversions and performance.',
    },
  ],
};

const DEFAULT_TALK2SITE_APPROACH: SvcApproachGridSection = {
  __component: 'sections.svc-approach-grid',
  pill: 'WHY US',
  headingPrefix: 'Why Talk2Site\n',
  headingSerif: 'Stands Out',
  description:
    'Talk2Site boosts conversions and customer satisfaction with 24/7 responsiveness while lowering repetitive support workload and operational costs.',
  cards: [
    {
      icon: '⚡',
      title: '24/7 instant responsiveness',
    },
    {
      icon: '🎯',
      title: 'Higher lead conversion rates',
    },
    {
      icon: '📉',
      title: 'Lower repetitive support workload',
    },
  ],
};

const DEFAULT_TALK2SITE_LETS_TALK: SvcCtaSection = {
  __component: 'sections.svc-cta',
  pill: "LET'S TALK",
  headingPrefix: 'Ready to Automate Your ',
  headingSerif: 'Website Conversations?',
  description1:
    'Turn your website into a 24/7 AI sales and support engine with Talk2Site.',
  btn1Label: 'Connect Us ↗',
  btn1Href: '#footer-consultation',
  btn2Label: 'Get a free consultation ↗',
  btn2Href: '/contact',
};

export function Talk2siteScreen({
  data,
  page,
}: {
  data: LandingPayload;
  page?: PageItem | null;
}) {
  const sections = page?.sections ?? [];
  const heroSection =
    (sections.find((s) => s.__component === 'sections.hero') as HeroSection | undefined) ??
    DEFAULT_TALK2SITE_HERO;
  const introSections = sections.filter(
    (s) => s.__component === 'sections.svc-intro'
  ) as SvcIntroSection[];
  const intro1 = introSections[0] ?? DEFAULT_TALK2SITE_INTRO_1;
  const intro2 = introSections[1] ?? DEFAULT_TALK2SITE_INTRO_2;
  const capabilitiesSection =
    (sections.find(
      (s) =>
        s.__component === 'sections.svc-capabilities' ||
        s.__component === 'sections.capabilities'
    ) as CapabilitiesSectionType | SvcCapabilitiesSection | undefined) ??
    DEFAULT_TALK2SITE_CAPABILITIES;
  const processSection =
    (sections.find(
      (s) => s.__component === 'sections.svc-process'
    ) as SvcProcessSection | undefined) ?? DEFAULT_TALK2SITE_PROCESS;
  const approachSection =
    (sections.find(
      (s) => s.__component === 'sections.svc-approach-grid'
    ) as SvcApproachGridSection | undefined) ?? DEFAULT_TALK2SITE_APPROACH;
  const letsTalkSection =
    (sections.find(
      (s) => s.__component === 'sections.svc-cta'
    ) as SvcCtaSection | undefined) ?? DEFAULT_TALK2SITE_LETS_TALK;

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
        currentPath="/products/talk2site"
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

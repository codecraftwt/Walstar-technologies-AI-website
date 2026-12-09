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

const DEFAULT_CHAT_WALSTAR_HERO: HeroSection = {
  __component: 'sections.hero',
  variant: 'compact',
  chip: 'Chat WalstarGroup • WhatsApp Marketing & AI Automation SaaS',
  headlinePrefix: 'Turn WhatsApp Conversations',
  headlineSerif: 'Into Business Growth',
  headlineSuffix: 'With AI Automation',
  description: '',
  primaryCtaLabel: '',
  primaryCtaHref: '',
  secondaryCtaLabel: '',
  secondaryCtaHref: '',
};

const DEFAULT_CHAT_WALSTAR_INTRO_1: SvcIntroSection = {
  __component: 'sections.svc-intro',
  pill: 'TRUSTED BY 2,400+ TEAMS',
  headingPrefix: 'Smarter Conversations.\n',
  headingSerif: 'Stronger Relationships.',
  description:
    'Manage customer conversations, launch targeted WhatsApp campaigns, build AI-powered bot flows, and automate follow-ups from one unified workspace—trusted by 2,400+ teams messaging smarter every day.\nEverything businesses need for WhatsApp marketing, automated support, and CRM-connected engagement in one platform.',
  ctaLabel: 'Request Custom Setup ↗',
  ctaHref: '#footer-consultation',
  image: {
    url: '/images/placeholder.png',
    alternativeText: 'Chat WalstarGroup WhatsApp Team Inbox',
  },
};

const DEFAULT_CHAT_WALSTAR_INTRO_2: SvcIntroSection = {
  __component: 'sections.svc-intro',
  pill: 'AI BOT & FLOW BUILDER',
  headingPrefix: 'Build Smart Automated ',
  headingSerif: 'Chatbots Without Friction',
  description:
    'Visually design conversation flows and connect triggers between bots using interactive buttons and list row links, with Flowise AI support and scheduled bot timing restrictions.\nConfigure fallback responses and automatically enable AI bots for new contacts from incoming messages or imports.',
  image: {
    url: '/images/placeholder.png',
    alternativeText: 'Chat WalstarGroup Bot Flow Builder',
  },
};

const DEFAULT_CHAT_WALSTAR_CAPABILITIES: SvcCapabilitiesSection = {
  __component: 'sections.svc-capabilities',
  gridColumns: 'cols_4',
  pill: 'CAPABILITIES',
  headingPrefix: 'Features That Make WhatsApp\n',
  headingSerif: 'Automation Effortless',
  description:
    '8 core capabilities for WhatsApp marketing, shared team inbox, AI bots, and CRM-connected workflows.',
  showCardCta: false,
  capabilityItems: [
    {
      icon: '📣',
      title: 'Campaign Management',
      description:
        'Create targeted WhatsApp campaigns that feel personal, reaching the right audience segments with timely messages.',
    },
    {
      icon: '🤖',
      title: 'AI Bot & Flowise Integration',
      description:
        'Connect AI-powered chatbot capabilities (including Flowise AI) and visual bot flows to answer queries 24/7.',
    },
    {
      icon: '💬',
      title: 'Familiar WhatsApp Team Inbox',
      description:
        'Native-style shared chat interface where multiple agents collaborate with custom contact attributes.',
    },
    {
      icon: '📝',
      title: 'In-App Template Management',
      description:
        'Create and manage WhatsApp message templates directly inside the platform without bouncing between tools.',
    },
    {
      icon: '📱',
      title: 'Multiple Phone Numbers',
      description:
        'Manage multiple phone numbers under the same WhatsApp Business Account with embedded signup.',
    },
    {
      icon: '🔗',
      title: 'API & Webhook Access',
      description:
        'Connect external CRMs, ERPs, and business tools via APIs and webhooks to sync customer data and trigger actions.',
    },
    {
      icon: '👥',
      title: 'Custom Fields & Import/Export',
      description:
        'Store custom contact attributes for personalized outreach and easily import/export segmented contact lists.',
    },
    {
      icon: '💳',
      title: 'Subscription & Billing System',
      description:
        'Streamline recurring plans and automated subscription billing (with Stripe integration) and brand color systems.',
    },
  ],
};

const DEFAULT_CHAT_WALSTAR_PROCESS: SvcProcessSection = {
  __component: 'sections.svc-process',
  pill: 'HOW IT WORKS',
  headingPrefix: 'How Chat WalstarGroup ',
  headingSerif: 'Works',
  steps: [
    {
      number: '01',
      title: 'Embedded\nSignup',
      description:
        'Connect your WhatsApp Business Account and multiple phone numbers in minutes.',
    },
    {
      number: '02',
      title: 'Design AI\nBot Flows',
      description:
        'Build visual bot flows, set timing restrictions, and configure Flowise AI responses.',
    },
    {
      number: '03',
      title: 'Launch\nCampaigns',
      description:
        'Send targeted broadcasts using approved templates and custom contact fields.',
    },
    {
      number: '04',
      title: 'Collaborate &\nSync CRM',
      description:
        'Manage replies in the shared team inbox and sync data via APIs and webhooks.',
    },
  ],
};

const DEFAULT_CHAT_WALSTAR_APPROACH: SvcApproachGridSection = {
  __component: 'sections.svc-approach-grid',
  pill: 'WHY US',
  headingPrefix: 'Powering Better Customer\n',
  headingSerif: 'Conversations at Scale',
  description:
    'Trusted by 2,400+ teams messaging smarter every day on WhatsApp with instant reach, higher conversions, and 24/7 automated support.',
  cards: [
    {
      icon: '⚡',
      title: 'Instant, personal WhatsApp reach',
    },
    {
      icon: '🎯',
      title: 'Higher lead & sales conversions',
    },
    {
      icon: '🤖',
      title: '24/7 automated customer support',
    },
  ],
};

const DEFAULT_CHAT_WALSTAR_LETS_TALK: SvcCtaSection = {
  __component: 'sections.svc-cta',
  pill: "LET'S TALK",
  headingPrefix: 'Need Custom CRM Sync or ',
  headingSerif: 'Dedicated WhatsApp Setup?',
  description1:
    'Built by Walstar Technologies, Chat WalstarGroup can be launched directly as a SaaS workspace or customized with bespoke CRM integrations and tailored bot workflows.',
  btn1Label: 'Launch Chat WalstarGroup ↗',
  btn1Href: 'https://chat.walstargroup.com/',
  btn2Label: 'Talk to Walstar Technologies ↗',
  btn2Href: '/contact',
};

export function ChatWalstargroupScreen({
  data,
  page,
}: {
  data: LandingPayload;
  page?: PageItem | null;
}) {
  const sections = page?.sections ?? [];
  const heroSection =
    (sections.find((s) => s.__component === 'sections.hero') as HeroSection | undefined) ??
    DEFAULT_CHAT_WALSTAR_HERO;
  const introSections = sections.filter(
    (s) => s.__component === 'sections.svc-intro'
  ) as SvcIntroSection[];
  const intro1 = introSections[0] ?? DEFAULT_CHAT_WALSTAR_INTRO_1;
  const intro2 = introSections[1] ?? DEFAULT_CHAT_WALSTAR_INTRO_2;
  const capabilitiesSection =
    (sections.find(
      (s) =>
        s.__component === 'sections.svc-capabilities' ||
        s.__component === 'sections.capabilities'
    ) as CapabilitiesSectionType | SvcCapabilitiesSection | undefined) ??
    DEFAULT_CHAT_WALSTAR_CAPABILITIES;
  const processSection =
    (sections.find(
      (s) => s.__component === 'sections.svc-process'
    ) as SvcProcessSection | undefined) ?? DEFAULT_CHAT_WALSTAR_PROCESS;
  const approachSection =
    (sections.find(
      (s) => s.__component === 'sections.svc-approach-grid'
    ) as SvcApproachGridSection | undefined) ?? DEFAULT_CHAT_WALSTAR_APPROACH;
  const letsTalkSection =
    (sections.find(
      (s) => s.__component === 'sections.svc-cta'
    ) as SvcCtaSection | undefined) ?? DEFAULT_CHAT_WALSTAR_LETS_TALK;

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
        currentPath="/products/chat-walstargroup"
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

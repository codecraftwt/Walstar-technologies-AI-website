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
  chip: 'Chat Walstargroup',
  headlinePrefix: 'AI WhatsApp Automation &',
  headlineSerif: 'Business Messaging',
  headlineSuffix: 'SaaS',
  description: '',
  primaryCtaLabel: '',
  primaryCtaHref: '',
  secondaryCtaLabel: '',
  secondaryCtaHref: '',
};

const DEFAULT_CHAT_WALSTAR_INTRO_1: SvcIntroSection = {
  __component: 'sections.svc-intro',
  pill: 'ABOUT THE PLATFORM',
  headingPrefix: 'Turn WhatsApp Into Your\n',
  headingSerif: 'Highest-Converting Channel',
  description:
    'Chat Walstargroup is a WhatsApp marketing, automation, and business messaging platform that helps teams manage customer conversations, run targeted campaigns, and automate responses using AI tools.\nFrom instant AI replies to segmented bulk broadcasts and CRM sync, it scales your customer engagement without adding manual overhead.',
  ctaLabel: 'Discuss Your Software Project ↗',
  ctaHref: '#footer-consultation',
  image: {
    url: '/images/placeholder.png',
    alternativeText: 'Chat Walstargroup WhatsApp Automation Platform',
  },
};

const DEFAULT_CHAT_WALSTAR_INTRO_2: SvcIntroSection = {
  __component: 'sections.svc-intro',
  pill: 'OVERVIEW',
  headingPrefix: 'What Is ',
  headingSerif: 'Chat Walstargroup?',
  description:
    'Chat Walstargroup unifies AI chatbots, bulk campaign broadcasting, customer segmentation, and automated sales/support workflows on WhatsApp.\nEvery conversation, campaign metric, and customer profile syncs with your CRM so teams can deliver faster support and stronger sales conversions.',
  image: {
    url: '/images/placeholder.png',
    alternativeText: 'What Is Chat Walstargroup',
  },
};

const DEFAULT_CHAT_WALSTAR_CAPABILITIES: SvcCapabilitiesSection = {
  __component: 'sections.svc-capabilities',
  gridColumns: 'cols_3',
  pill: 'CAPABILITIES',
  headingPrefix: 'One WhatsApp Suite. Full\n',
  headingSerif: 'Engagement Automation',
  description:
    'Everything your sales, marketing, and support teams need to automate WhatsApp at scale.',
  showCardCta: false,
  capabilityItems: [
    {
      icon: '🤖',
      title: 'AI Chatbot Automation',
      description:
        'Automates replies and handles routine customer queries instantaneously 24/7.',
    },
    {
      icon: '📣',
      title: 'Bulk Messaging & Campaigns',
      description:
        'Runs targeted promotional or update campaigns at scale with high deliverability.',
    },
    {
      icon: '👥',
      title: 'Customer Segmentation',
      description:
        'Groups contacts by behavior or attributes for relevant, personalized outreach.',
    },
    {
      icon: '⚙',
      title: 'Workflow Automation',
      description:
        'Automates sales, support, and engagement sequences across customer touchpoints.',
    },
    {
      icon: '🔗',
      title: 'CRM Integration',
      description:
        'Syncs customer data and messaging history seamlessly with your CRM systems.',
    },
    {
      icon: '📊',
      title: 'Campaign Analytics',
      description:
        'Tracks message delivery, engagement, and campaign performance in real time.',
    },
  ],
};

const DEFAULT_CHAT_WALSTAR_PROCESS: SvcProcessSection = {
  __component: 'sections.svc-process',
  pill: 'PROCESS',
  headingPrefix: 'How Chat Walstargroup ',
  headingSerif: 'Works',
  steps: [
    {
      number: '01',
      title: 'Connect &\nSegment',
      description:
        'Link your WhatsApp Business account, sync CRM contacts, and segment your audience.',
    },
    {
      number: '02',
      title: 'Build AI\nWorkflows',
      description:
        'Configure AI chatbot replies and automated sales or support sequences.',
    },
    {
      number: '03',
      title: 'Launch\nCampaigns',
      description:
        'Send targeted bulk broadcasts and personalized updates to segmented lists.',
    },
    {
      number: '04',
      title: 'Track &\nConvert',
      description:
        'Monitor delivery, engagement, and conversion analytics from one dashboard.',
    },
  ],
};

const DEFAULT_CHAT_WALSTAR_APPROACH: SvcApproachGridSection = {
  __component: 'sections.svc-approach-grid',
  pill: 'WHY US',
  headingPrefix: 'Why Chat Walstargroup\n',
  headingSerif: 'Stands Out',
  description:
    'Chat Walstargroup turns WhatsApp conversations into a scalable channel for faster support, higher engagement, and stronger sales conversions.',
  cards: [
    {
      icon: '⚡',
      title: 'Instant AI-powered replies',
    },
    {
      icon: '🎯',
      title: 'Targeted segmented campaigns',
    },
    {
      icon: '🔗',
      title: 'Seamless CRM & analytics sync',
    },
  ],
};

const DEFAULT_CHAT_WALSTAR_LETS_TALK: SvcCtaSection = {
  __component: 'sections.svc-cta',
  pill: "LET'S TALK",
  headingPrefix: 'Ready to Scale Your ',
  headingSerif: 'WhatsApp Engagement?',
  description1:
    'Automate support, run targeted campaigns, and convert more leads with Chat Walstargroup.',
  btn1Label: 'Connect Us ↗',
  btn1Href: '#footer-consultation',
  btn2Label: 'Get a free consultation ↗',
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

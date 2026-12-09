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
  chip: 'Talk2Site • Autonomous AI Sales Agent',
  headlinePrefix: 'Turn Website Traffic Into',
  headlineSerif: 'Revenue',
  headlineSuffix: 'With an Autonomous AI Sales Agent',
  description: '',
  primaryCtaLabel: '',
  primaryCtaHref: '',
  secondaryCtaLabel: '',
  secondaryCtaHref: '',
};

const DEFAULT_TALK2SITE_INTRO_1: SvcIntroSection = {
  __component: 'sections.svc-intro',
  pill: 'BUILT FOR REVENUE, NOT JUST REPLIES',
  headingPrefix: 'Autonomous AI Sales Agent For\n',
  headingSerif: 'Websites & E-Commerce',
  description:
    'Talk2Site crawls your live website and product catalog, qualifies visitor intent across 5 behavioral stages, and books verified calendar demos 24/7—deployed with a single embed snippet.\nEngineered by Walstar Technologies with Dual-Tier Agentic RAG (< 1.0s response SLA) and 700+ webhook integrations, it turns passive traffic into qualified pipeline.',
  ctaLabel: 'Request Custom Enterprise Setup ↗',
  ctaHref: '#footer-consultation',
  image: {
    url: '/images/placeholder.png',
    alternativeText: 'Talk2Site AI Sales Assistant',
  },
};

const DEFAULT_TALK2SITE_INTRO_2: SvcIntroSection = {
  __component: 'sections.svc-intro',
  pill: 'CORE ARCHITECTURE',
  headingPrefix: 'What Makes Talk2Site ',
  headingSerif: 'Different?',
  description:
    'Unlike legacy rule-based bots, Talk2Site combines Live Catalog Intelligence (Shopify & WooCommerce product cards with pricing, stock badges, and 1-click checkout) with a 5-Stage Autonomous Qualification Funnel (0–10 Intent Score).\nTier-1 Fast-Path answers FAQs in < 800ms, while Tier-2 Agentic Engine orchestrates vector catalog search, Google Calendar slot booking, and CRM webhooks.',
  image: {
    url: '/images/placeholder.png',
    alternativeText: 'Talk2Site 5-Stage Qualification Funnel',
  },
};

const DEFAULT_TALK2SITE_CAPABILITIES: SvcCapabilitiesSection = {
  __component: 'sections.svc-capabilities',
  gridColumns: 'cols_3',
  pill: 'CAPABILITIES',
  headingPrefix: 'Everything You Need to\n',
  headingSerif: 'Automate Inbound Sales',
  description:
    '9 signature features built for sub-second retrieval, live catalog sync, and autonomous conversion.',
  showCardCta: false,
  capabilityItems: [
    {
      icon: '🛍',
      title: 'Shopify & WooCommerce Live Sync',
      description:
        'Real-time product recommendations, pricing sync, stock indicators, and 1-click checkout permalinks inside the chat window.',
    },
    {
      icon: '🔗',
      title: 'Universal Webhooks (700+ Apps)',
      description:
        'Signed HMAC-SHA256 event payloads dispatched instantly to Zapier, Make, HubSpot, Salesforce, Zoho, and custom REST endpoints.',
    },
    {
      icon: '⚡',
      title: 'Proactive Behavior Triggers',
      description:
        'Engage high-intent visitors automatically using exit-intent modals, scroll-depth triggers, time-on-page rules, and branded greeting bubbles.',
    },
    {
      icon: '📅',
      title: 'Verified Google Calendar Booking',
      description:
        'Displays real-time availability and schedules demos directly inside chat with instant calendar invites.',
    },
    {
      icon: '🧠',
      title: 'Smart Lead Enrichment & AI Summaries',
      description:
        'Generates concise conversation summaries, buyer intent scores, and next-step action items for your sales reps.',
    },
    {
      icon: '🔍',
      title: 'Website Intelligence & SEO Audits',
      description:
        'Monitors page crawl latency, flags broken links, and uncovers unanswered visitor questions to improve site content.',
    },
    {
      icon: '✉',
      title: 'Automated SMTP Email Workflows',
      description:
        'Sends instant lead notifications to your team and branded follow-up confirmations to prospects via your own SMTP server.',
    },
    {
      icon: '📊',
      title: 'GA4 Analytics Integration',
      description:
        'Connects Google Analytics 4 traffic and conversion events directly to chat interactions for clear ROI tracking.',
    },
    {
      icon: '🛡',
      title: 'Enterprise Data Isolation & Security',
      description:
        'Strict tenant isolation ensures responses are grounded exclusively in your approved URLs and documents—never public hallucinations.',
    },
  ],
};

const DEFAULT_TALK2SITE_PROCESS: SvcProcessSection = {
  __component: 'sections.svc-process',
  pill: 'HOW IT WORKS',
  headingPrefix: 'Go Live in ',
  headingSerif: 'Under 5 Minutes',
  steps: [
    {
      number: '01',
      title: 'Add Website\nURL & PDFs',
      description:
        'Paste your domain (React, Laravel, WordPress, Shopify, Webflow) and upload PDF brochures or pricing sheets.',
    },
    {
      number: '02',
      title: 'AI Trains &\nAuto-Re-Scrapes',
      description:
        'Talk2Site builds an isolated knowledge base and keeps it fresh automatically via scheduled re-scraping.',
    },
    {
      number: '03',
      title: 'Embed One\nSnippet',
      description:
        'Paste a single lightweight script tag into your site header—zero coding required.',
    },
    {
      number: '04',
      title: 'Qualify &\nBook 24/7',
      description:
        'Activate proactive greeting bubbles, 0–10 intent scoring, lead summaries, and Google Calendar bookings.',
    },
  ],
};

const DEFAULT_TALK2SITE_APPROACH: SvcApproachGridSection = {
  __component: 'sections.svc-approach-grid',
  pill: 'WHY US',
  headingPrefix: 'Trusted by 1,000+\n',
  headingSerif: 'Growing Businesses',
  description:
    'Delivers 3.2x higher CTR on live interactive product cards, +48% lead volume via 5-stage qualification, and < 1.0s response SLA powered by Dual-Tier Agentic RAG.',
  cards: [
    {
      icon: '🤖',
      title: 'AI-powered website chatbot',
    },
    {
      icon: '🎯',
      title: 'Lead generation and qualification',
    },
    {
      icon: '💬',
      title: 'Automated conversations',
    },
    {
      icon: '📅',
      title: 'Meeting booking',
    },
    {
      icon: '🕒',
      title: '24/7 availability',
    },
  ],
};

const DEFAULT_TALK2SITE_LETS_TALK: SvcCtaSection = {
  __component: 'sections.svc-cta',
  pill: "LET'S TALK",
  headingPrefix: 'Need Custom CRM Webhooks or ',
  headingSerif: 'Done-For-You AI Setup?',
  description1:
    'As the engineering team behind Talk2Site, Walstar Technologies helps enterprises design custom agentic workflows, bespoke ERP/CRM integrations, and high-converting storefront deployments.',
  btn1Label: 'Launch Free on Talk2Site.com ↗',
  btn1Href: 'https://talk2site.com',
  btn2Label: 'Book Enterprise Consultation ↗',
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

import { ClientOverviewSection } from '@/components/common/ClientOverviewSection';
import { HeroBlock } from '@/components/common/HeroBlock';
import { KeyCapabilitiesGrid } from '@/components/common/KeyCapabilitiesGrid';
import { LetsTalkSection } from '@/components/common/LetsTalkSection';
import { ProcessGridSection } from '@/components/common/ProcessGridSection';
import { ServiceIntroSection } from '@/components/common/ServiceIntroSection';
import { WalstarTopbar } from '@/components/common/WalstarBranding';
import { CapabilitiesBlock } from '@/components/home/CapabilitiesSection';
import { WalstarFooter } from '@/components/layout/WalstarFooter';
import type {
  HeroSection,
  LandingPayload,
  PageItem,
  SvcApproachGridSection,
  SvcCapabilitiesSection,
  SvcCtaSection,
  SvcIntroSection,
  SvcProcessSection,
} from '@/types/strapi';

const CS1_HERO: HeroSection = {
  __component: 'sections.hero',
  variant: 'compact',
  chip: 'CASE STUDY',
  headlinePrefix: 'Rapid Recovery Clinic\n',
  headlineSerif: 'Local Growth Campaign',
  headlineSuffix: '',
  description: '',
  primaryCtaLabel: '',
  primaryCtaHref: '',
  secondaryCtaLabel: '',
  secondaryCtaHref: '',
};

const CS1_INTRO: SvcIntroSection = {
  __component: 'sections.svc-intro',
  pill: 'CASE STUDY OVERVIEW',
  headingPrefix: 'Dominating Google Maps for a\n',
  headingSerif: 'Physiotherapy & Recovery\n',
  headingSuffix: 'Clinic in Australia',
  description:
    'Most businesses lose time and leads to the same problems: slow replies, repeated manual tasks, scattered data and processes that depend on one person. AI can fix much of this, but only when it is built around how your business actually runs.',
  ctaLabel: 'Visit the website ↗',
  ctaHref: '#footer-consultation',
  image: {
    url: '/images/placeholder.png',
    alternativeText: 'Rapid Recovery Clinic',
  },
};

const CS1_META = [
  { title: 'INDUSTRY', description: 'Medical — Physiotherapy & Recovery' },
  { title: 'REGION', description: 'Australia' },
  { title: 'SERVICES', description: 'SEO • Local SEO • GMB • Blog Writing' },
  { title: 'CLIENT SINCE', description: '3 Months' },
];

const CS1_CAPABILITIES: SvcCapabilitiesSection = {
  __component: 'sections.svc-capabilities',
  gridColumns: 'cols_2',
  pill: 'CHALLENGES',
  headingPrefix: 'The Problems Holding\nBack ',
  headingSerif: 'Local Visibility',
  showCardCta: false,
  capabilityItems: [
    {
      icon: 'briefcase',
      title: 'Business Challenges',
      description:
        '• Low visibility in Google Maps and local search results\n• High competition from established clinics in the area\n• Inconsistent local citations and directory listings\n• Limited organic traffic to key service pages',
    },
    {
      icon: 'settings',
      title: 'Technical Challenges',
      description:
        '• Unoptimized Google Business Profile categories and services\n• Missing local schema markup and location-specific signals\n• Weak internal linking between treatment pages\n• Slow mobile page speed affecting local rankings',
    },
  ],
};

const CS1_PROCESS: SvcProcessSection = {
  __component: 'sections.svc-process',
  pill: 'STRATEGY',
  headingPrefix: "Built Around Google's\nLocal ",
  headingSerif: 'Ranking Factors',
  steps: [
    {
      number: '01',
      title: 'Google Business Profile\nOptimization',
      description:
        'We learn about your business model, service offerings, project requirements, technology preferences, and expected development support.',
    },
    {
      number: '02',
      title: 'Local Keyword\nTargeting',
      description:
        'In-depth research into high-intent physiotherapy and recovery keywords across target suburbs.',
    },
    {
      number: '03',
      title: 'Citations & NAP\nConsistency',
      description:
        'Cleaned up and standardized Name, Address, and Phone listings across top Australian directories.',
    },
    {
      number: '04',
      title: 'On-Page SEO\nImprovements',
      description:
        'Optimized title tags, meta descriptions, headings, and local schema markup across service pages.',
    },
    {
      number: '05',
      title: 'Review\nStrategy',
      description:
        'Implemented a structured patient review workflow to steadily grow authentic 5-star Google reviews.',
    },
    {
      number: '06',
      title: 'Content & Blog\nWriting',
      description:
        'Published locally relevant recovery guides and treatment articles to capture informational search traffic.',
    },
  ],
};

const CS1_APPROACH: SvcApproachGridSection = {
  __component: 'sections.svc-approach-grid',
  pill: 'KEY CAPABILITIES',
  headingPrefix: 'What the Campaign ',
  headingSerif: 'Covers',
  description:
    "Rapid Recovery Clinic's SEO strategy focuses on strengthening local search visibility, improving rankings for treatment and pain-related searches, increasing qualified organic traffic, and building a stronger digital presence across its Healesville, Seville, and Ferntree Gully clinics.",
  cards: [
    { icon: '✓', title: 'Local SEO and organic traffic growth' },
    { icon: '✓', title: 'Location-based keyword visibility improvement' },
    { icon: '✓', title: 'Keyword research and search-intent optimization' },
    { icon: '✓', title: 'Technical SEO and on-page optimization' },
    { icon: '✓', title: 'Service and treatment page optimization' },
    { icon: '✓', title: 'Educational content and blog strategy' },
    { icon: '✓', title: 'Local landing page optimization' },
    { icon: '✓', title: 'Topical authority development' },
  ],
};

const CS1_CTA: SvcCtaSection = {
  __component: 'sections.svc-cta',
  pill: "LET'S TALK",
  headingPrefix: "Let's Build Your ",
  headingSerif: 'Digital Future',
  description1:
    'Ready to grow your local visibility and attract more customers? Let our SEO and growth team craft a tailored strategy.',
  btn1Label: 'Connect Us ↗',
  btn1Href: '#footer-consultation',
  btn2Label: 'Get a free consultation ↗',
  btn2Href: '/contact',
};

export function CaseStudies1Screen({
  data,
  page,
}: {
  data: LandingPayload;
  page?: PageItem | null;
}) {
  const sections = page?.sections ?? [];
  const heroSection =
    (sections.find((s) => s.__component === 'sections.hero') as HeroSection | undefined) ??
    CS1_HERO;
  const introSection =
    (sections.find((s) => s.__component === 'sections.svc-intro') as SvcIntroSection | undefined) ??
    CS1_INTRO;
  const capabilitiesSection =
    (sections.find(
      (s) => s.__component === 'sections.svc-capabilities'
    ) as SvcCapabilitiesSection | undefined) ?? CS1_CAPABILITIES;
  const processSection =
    (sections.find(
      (s) => s.__component === 'sections.svc-process'
    ) as SvcProcessSection | undefined) ?? CS1_PROCESS;
  const approachSection =
    (sections.find(
      (s) => s.__component === 'sections.svc-approach-grid'
    ) as SvcApproachGridSection | undefined) ?? CS1_APPROACH;
  const ctaSection =
    (sections.find((s) => s.__component === 'sections.svc-cta') as SvcCtaSection | undefined) ??
    CS1_CTA;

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
      />

      <ServiceIntroSection section={introSection} />

      <section className="w-full bg-[#f5f6f8] pb-10">
        <div className="section-container-80 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {(() => {
            const validMeta = (introSection.metaItems ?? []).filter(
              (m) => m.title?.trim() || m.description?.trim()
            );
            const metaToRender = validMeta.length > 0 ? validMeta : CS1_META;
            return metaToRender.map((item, idx) => (
              <div
                key={`${item.title}-${idx}`}
                className="rounded-xl border border-[#e3e8f2] bg-white px-5 py-4 shadow-[0_2px_10px_rgba(0,25,48,0.03)]"
              >
                <p className="text-xs font-semibold uppercase tracking-wider text-[#0073DE]">
                  {item.title}
                </p>
                <p className="mt-1 text-md font-medium text-[#001930]">
                  {item.description}
                </p>
              </div>
            ));
          })()}
        </div>
      </section>

      <ClientOverviewSection
        pill={introSection.clientOverviewPill || 'OVERVIEW'}
        headingPrefix={introSection.clientOverviewHeadingPrefix || 'Client '}
        headingSerif={introSection.clientOverviewHeadingSerif || 'Overview'}
        cards={
          introSection.clientOverviewCards?.length
            ? introSection.clientOverviewCards
            : [
                {
                  icon: 'heart',
                  title: 'Recovery & Wellness Care',
                  description:
                    'Rapid Recovery Clinic is a healthcare center offering physiotherapy, recovery treatments, and wellness services across multiple Australian locations.',
                },
                {
                  icon: 'globe',
                  title: 'Local SEO & Google Maps Visibility',
                  description:
                    'Bring important business processes into organized systems and reduce the complexity of managing multiple tools.',
                },
              ]
        }
      />

      <CapabilitiesBlock
        section={capabilitiesSection}
        fallbackServices={data.services}
        forceSection80Width
      />

      <ProcessGridSection section={processSection} columns={3} />

      <KeyCapabilitiesGrid section={approachSection} />

      <LetsTalkSection section={ctaSection} />

      <WalstarFooter
        footer={data.footer}
        siteSetting={data.siteSetting}
      />
    </div>
  );
}

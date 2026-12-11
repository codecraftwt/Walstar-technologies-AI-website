import { CaseStudyChallengesMatrix } from '@/components/case-studies/CaseStudyChallengesMatrix';
import { CaseStudyClientOverview } from '@/components/case-studies/CaseStudyClientOverview';
import { CaseStudyDeliverablesBento } from '@/components/case-studies/CaseStudyDeliverablesBento';
import { CaseStudyExecutionTimeline } from '@/components/case-studies/CaseStudyExecutionTimeline';
import { CaseStudyMetaBar } from '@/components/case-studies/CaseStudyMetaBar';
import { CaseStudyOverviewSplit } from '@/components/case-studies/CaseStudyOverviewSplit';
import { HeroBlock } from '@/components/common/HeroBlock';
import { LetsTalkSection } from '@/components/common/LetsTalkSection';
import { WalstarTopbar } from '@/components/common/WalstarBranding';
import { WalstarFooter } from '@/components/layout/WalstarFooter';
import type { HeroSection, LandingPayload, PageItem, SvcCtaSection } from '@/types/strapi';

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

const CS_CTA: SvcCtaSection = {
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

export function RapidRecoveryClinicScreen({
  data,
  page,
}: {
  data: LandingPayload;
  page?: PageItem | null;
}) {
  const strapiHero = page?.sections?.find(
    (s): s is HeroSection => s.__component === 'sections.hero'
  );
  const heroSection: HeroSection = {
    ...CS1_HERO,
    ...(strapiHero?.backgroundImage ? { backgroundImage: strapiHero.backgroundImage } : {}),
  };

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
        pageType="case-studies"
      />

      <CaseStudyOverviewSplit
        pill="OVERVIEW"
        headingPrefix="Dominating Google Maps for a\n"
        headingSerif="Physiotherapy & Recovery "
        headingSuffix="Clinic in Australia"
        description="Rapid Recovery Clinic needed stronger local search visibility to capture high-intent patients searching for physiotherapy, remedial massage, and pain recovery treatments across its Healesville, Seville, and Ferntree Gully clinics."
        ctaLabel="Discuss a Similar Project ↗"
        ctaHref="#footer-consultation"
      />

      <CaseStudyMetaBar
        items={[
          { title: 'INDUSTRY', description: 'Medical — Physiotherapy & Recovery' },
          { title: 'REGION', description: 'Australia (Healesville, Seville, Ferntree Gully)' },
          { title: 'SERVICES', description: 'SEO • Local SEO • GMB • Blog Writing' },
          { title: 'ENGAGEMENT', description: '3 Months' },
        ]}
      />

      <CaseStudyClientOverview
        pill="OVERVIEW"
        headingPrefix="Client "
        headingSerif="Overview"
        cards={[
          {
            tag: 'CLIENT',
            title: 'Recovery & Wellness Care',
            description:
              'Healthcare center offering physiotherapy, recovery treatments, and wellness services across multiple Australian suburbs.',
          },
          {
            tag: 'OBJECTIVE',
            title: 'Local SEO & Maps Visibility',
            description:
              'Strengthen local pack rankings, standardize citations, and build topical authority for treatment-specific searches.',
          },
        ]}
      />

      <CaseStudyChallengesMatrix
        pill="CHALLENGES"
        headingPrefix="The Problems Holding\nBack "
        headingSerif="Local Visibility"
        columns={[
          {
            badge: '01 • BUSINESS',
            title: 'Business Challenges',
            points: [
              'Low visibility in Google Maps and local search results',
              'High competition from established clinics in the area',
              'Inconsistent local citations and directory listings',
              'Limited organic traffic to key service pages',
            ],
          },
          {
            badge: '02 • TECHNICAL',
            title: 'Technical Challenges',
            points: [
              'Unoptimized Google Business Profile categories and services',
              'Missing local schema markup and location-specific signals',
              'Weak internal linking between treatment pages',
              'Slow mobile page speed affecting local rankings',
            ],
          },
        ]}
      />

      <CaseStudyExecutionTimeline
        pill="STRATEGY & EXECUTION"
        headingPrefix="Built Around Google's\nLocal "
        headingSerif="Ranking Factors"
        steps={[
          {
            number: '01',
            title: 'Google Business Profile\nOptimization',
            description:
              'Refined primary and secondary categories, service descriptions, and location attributes across all clinic profiles.',
          },
          {
            number: '02',
            title: 'Local Keyword\nTargeting',
            description:
              'In-depth research into high-intent physiotherapy and recovery keywords across target Australian suburbs.',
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
        ]}
      />

      <CaseStudyDeliverablesBento
        pill="KEY CAPABILITIES"
        headingPrefix="What the Campaign "
        headingSerif="Covers"
        description="Rapid Recovery Clinic's SEO strategy focuses on strengthening local search visibility, improving rankings for treatment and pain-related searches, increasing qualified organic traffic, and building a stronger digital presence across its Healesville, Seville, and Ferntree Gully clinics."
        items={[
          'Local SEO and organic traffic growth',
          'Location-based keyword visibility improvement',
          'Keyword research and search-intent optimization',
          'Technical SEO and on-page optimization',
          'Service and treatment page optimization',
          'Educational content and blog strategy',
          'Local landing page optimization',
          'Topical authority development',
        ]}
      />

      <LetsTalkSection section={CS_CTA} />

      <WalstarFooter footer={data.footer} siteSetting={data.siteSetting} />
    </div>
  );
}

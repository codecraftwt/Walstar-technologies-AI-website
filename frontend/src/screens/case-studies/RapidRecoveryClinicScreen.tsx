import { CaseStudyLayoutOne } from '@/components/case-studies/CaseStudyLayoutOne';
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
    <CaseStudyLayoutOne
      data={data}
      heroSection={heroSection}
      overviewPill="OVERVIEW"
      overviewHeadingPrefix="Dominating Google Maps for a\n"
      overviewHeadingSerif="Physiotherapy & Recovery "
      overviewHeadingSuffix="Clinic in Australia"
      overviewDescription="Rapid Recovery Clinic needed stronger local search visibility to capture high-intent patients searching for physiotherapy, remedial massage, and pain recovery treatments across its Healesville, Seville, and Ferntree Gully clinics."
      overviewCtaLabel="Discuss a Similar Project ↗"
      overviewCtaHref="#footer-consultation"
      metaItems={[
        { title: 'INDUSTRY', description: 'Medical — Physiotherapy & Recovery' },
        { title: 'REGION', description: 'Australia (Healesville, Seville, Ferntree Gully)' },
        { title: 'SERVICES', description: 'SEO • Local SEO • GMB • Blog Writing' },
        { title: 'ENGAGEMENT', description: '3 Months' },
      ]}
      clientOverviewPill="OVERVIEW"
      clientOverviewHeadingPrefix="Client "
      clientOverviewHeadingSerif="Overview"
      overviewCards={[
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
      challengesPill="CHALLENGES"
      challengesHeadingPrefix="The Problems Holding\nBack "
      challengesHeadingSerif="Local Visibility"
      challengesColumns={[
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
      solutionPill="STRATEGY & EXECUTION"
      solutionHeadingPrefix="Built Around Google's\nLocal "
      solutionHeadingSerif="Ranking Factors"
      solutionSteps={[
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
      deliverablesPill="KEY CAPABILITIES"
      deliverablesHeadingPrefix="What the Campaign "
      deliverablesHeadingSerif="Covers"
      deliverablesDescription="Rapid Recovery Clinic's SEO strategy focuses on strengthening local search visibility, improving rankings for treatment and pain-related searches, increasing qualified organic traffic, and building a stronger digital presence across its Healesville, Seville, and Ferntree Gully clinics."
      deliverablesItems={[
        'Local SEO and organic traffic growth',
        'Location-based keyword visibility improvement',
        'Keyword research and search-intent optimization',
        'Technical SEO and on-page optimization',
        'Service and treatment page optimization',
        'Educational content and blog strategy',
        'Local landing page optimization',
        'Topical authority development',
      ]}
      ctaSection={CS_CTA}
    />
  );
}

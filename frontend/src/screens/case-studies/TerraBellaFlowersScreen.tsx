import { CaseStudyEditorialLayout } from '@/components/case-studies/CaseStudyEditorialLayout';
import type { HeroSection, LandingPayload, PageItem, SvcCtaSection } from '@/types/strapi';

const CS_HERO: HeroSection = {
  __component: 'sections.hero',
  variant: 'compact',
  chip: 'CASE STUDY',
  headlinePrefix: 'Terra Bella Flowers\n',
  headlineSerif: 'Google Ads Strategy & Management',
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
    'Ready to scale your paid acquisition and achieve consistent ROAS? Let our team craft a tailored strategy.',
  btn1Label: 'Connect Us ↗',
  btn1Href: '#footer-consultation',
  btn2Label: 'Get a free consultation ↗',
  btn2Href: '/contact',
};

export function TerraBellaFlowersScreen({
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
    ...CS_HERO,
    ...(strapiHero?.backgroundImage ? { backgroundImage: strapiHero.backgroundImage } : {}),
  };

  return (
    <CaseStudyEditorialLayout
      data={data}
      heroSection={heroSection}
      meta={[
        { label: 'INDUSTRY', value: 'eCommerce — Floral & Gifting' },
        { label: 'REGION', value: 'Global' },
        { label: 'SERVICES', value: 'Google Ads Strategy & Management' },
        { label: 'CLIENT SINCE', value: '1 Year' },
      ]}
      sidebarTitle="TECHNOLOGIES & TOOLS"
      sidebarItems={['Google Ads', 'Google Analytics', 'Google Tag Manager']}
      overviewHeading="Turning a Floral Gifting Brand Into a Scalable, High-ROAS Growth Engine"
      overviewParagraphs={[
        'Terra Bella Flowers is an online floral brand offering premium flower arrangements for gifting occasions from birthdays and anniversaries to everyday celebrations.',
        'The business relies heavily on paid advertising to drive demand, especially during peak gifting seasons like Valentine’s Day, birthdays, and anniversaries making Google Ads performance a direct driver of revenue.',
      ]}
      overviewCallout="By restructuring campaigns around a full-funnel Google Ads architecture and weekly data-driven optimization, Terra Bella Flowers achieved consistent, scalable month-over-month growth."
      challengesHeading="Business & Technical Challenges"
      businessChallenges={[
        'Build a scalable ad funnel: Structured campaigns and ad groups that could grow with demand.',
        'Align ads with user intent: Matched messaging and offers to each stage of the buyer journey.',
        'Continuous testing: Ongoing experimentation across creatives and audience segments.',
        'Data-driven optimization: Weekly performance reviews guided every budget and bid decision.',
      ]}
      technicalChallenges={[
        'Inconsistent ROAS: Return on ad spend fluctuated sharply from week to week, making budget planning difficult.',
        'Rising Cost per Acquisition: CPA crept upward as competition for floral & gifting keywords intensified.',
        'No Structured Funnel: Campaigns targeted all users the same way, with no clear path from awareness to purchase.',
        'Limited Scalability: Without a repeatable structure, the account couldn’t scale spend without eroding efficiency.',
      ]}
      solutionHeading="Full-Funnel Google Ads & Analytics Execution"
      solutionSteps={[
        {
          number: '01',
          title: 'Awareness',
          description:
            'Built top-of-funnel campaigns to introduce Terra Bella Flowers to new floral gifting audiences.',
        },
        {
          number: '02',
          title: 'Consideration & Retargeting',
          description:
            'Re-engaged browsers and cart abandoners with tailored messaging across gifting occasions.',
        },
        {
          number: '03',
          title: 'High-Intent Conversions',
          description:
            'Captured ready-to-buy shoppers searching for premium flower arrangements and occasion gifting.',
        },
        {
          number: '04',
          title: 'Google Ads',
          description:
            'Creating and optimizing targeted Google Ads campaigns to drive qualified traffic, leads, and conversions.',
        },
        {
          number: '05',
          title: 'Google Analytics',
          description:
            'Tracking website performance, user behavior, traffic sources, and conversions using Google Analytics.',
        },
        {
          number: '06',
          title: 'Google Tag Manager',
          description:
            'Managing tracking tags, events, and conversion scripts efficiently through Google Tag Manager without frequent code changes.',
        },
      ]}
      results={[
        {
          value: '$224',
          label: 'AD Spend',
          description:
            'A highly optimized campaign structure allowed the brand to generate meaningful sales.',
        },
        {
          value: '5,378.80%',
          label: 'Actual ROAS',
          description:
            'The campaigns produced an outstanding return on advertising investment, demonstrating the impact of stronger targeting.',
        },
        {
          value: '71',
          label: 'Purchases / Sales',
          description:
            'The strategy successfully converted high-intent shoppers into paying customers, generating consistent purchase activity.',
        },
        {
          value: '$12K',
          label: 'Conversion Value',
          description:
            'Optimized campaigns generated approximately $12,000 in attributed conversion value, turning a small advertising investment.',
        },
      ]}
      capabilitiesHeading="A Scalable, High-ROAS Growth Engine"
      capabilitiesSummary="Terra Bella Flowers transitioned from fluctuating weekly ad performance to a repeatable, full-funnel Google Ads engine that scales efficiently through peak gifting seasons."
      capabilitiesList={[
        'Significant increase in purchase volume & sales',
        'Improved conversion value, last 6 months vs. previous',
        'Higher ROAS driven by structured funnel targeting',
        'Reduced cost per acquisition (CPA)',
        'More consistent, scalable performance month over month',
      ]}
      ctaSection={CS_CTA}
    />
  );
}

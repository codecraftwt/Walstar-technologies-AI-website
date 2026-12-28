import { AiIntroSection } from '@/components/ai';
import { BenefitsSection } from '@/components/common/BenefitsSection';
import { HeroBlock } from '@/components/common/HeroBlock';
import { ProcessGridSection } from '@/components/common/ProcessGridSection';
import {
  WalstarCompactHeader,
  WalstarTopbar,
} from '@/components/common/WalstarBranding';
import { CareerApplicationSection } from '@/components/career/CareerApplicationSection';
import { CapabilitiesBlock } from '@/components/home/CapabilitiesSection';
import { FaqSection } from '@/components/home/FaqSection';
import { WalstarFooter } from '@/components/layout/WalstarFooter';
import { DEFAULT_LANDING_DATA } from '@/lib/default-landing';
import type { LandingPayload, PageSection } from '@/types/strapi';

export const DEFAULT_CAREER_PAYLOAD: LandingPayload = {
  ...DEFAULT_LANDING_DATA,
  page: {
    ...DEFAULT_LANDING_DATA.page,
    title: 'Career',
    slug: 'career',
    isHomepage: false,
    pageType: 'standard',
    sections: [
      {
        id: 1,
        __component: 'sections.hero',
        variant: 'compact',
        eyebrow: 'CAREERS',
        headline: 'Build Your Career At',
        highlightText: 'Walstar Technologies',
        subheadline: '',
        backgroundImage: (DEFAULT_LANDING_DATA.page.sections?.[0] as any)?.backgroundImage,
        primaryCtaLabel: 'View open roles',
        primaryCtaHref: '#open-roles',
      },
      {
        id: 2,
        __component: 'sections.svc-intro',
        pill: 'CREATE. INNOVATE. GROW',
        headingPrefix: 'Your Ideas Matter ',
        headingSerif: 'Your Work Creates Impact',
        description:
          'Join a team where your ideas matter, your growth is prioritized, and your work creates real impact.',
        primaryCtaLabel: 'View open roles',
        primaryCtaHref: '#open-roles',
        secondaryCtaLabel: 'Send Your Resume',
        secondaryCtaHref: '#lets-connect',
      },
      {
        id: 3,
        __component: 'sections.svc-benefits',
        pill: 'WHY WALSTAR?',
        headingPrefix: 'We Believe Great Products Come ',
        headingSerif: 'From Empowered People',
        benefitItems: [
          {
            id: 1,
            title: 'Flexible Work Environment',
            description:
              'Work in a way that suits you: flexible hours and remote-friendly culture.',
          },
          {
            id: 2,
            isDark: true,
            title: 'Growth-Driven Mindset',
            description:
              'We invest in your learning through challenges, mentorship, and growth.',
          },
          {
            id: 3,
            title: 'Meaningful Work',
            description:
              'Build impactful products across industries, from startups to global clients.',
          },
          {
            id: 4,
            title: 'People-First Culture',
            description:
              'Collaborate with a supportive team that values ideas, creativity, and ownership.',
          },
          {
            id: 5,
            title: 'Perks & Benefits',
            description:
              'Paid time off, performance bonuses, and a culture that values balance.',
          },
        ],
      },
      {
        id: 4,
        __component: 'sections.svc-process',
        layoutVariant: 'split_grid',
        pill: 'YOUR GROWTH JOURNEY STARTS HERE',
        headingPrefix: 'Your Career Is Not Just A Job\n',
        headingSerif: "It's A Journey",
        description: "You'll get opportunities to:",
        steps: [
          { id: 1, stepNumber: '01', title: 'Work on real-world, high-impact projects' },
          { id: 2, stepNumber: '02', title: 'Learn modern technologies and tools' },
          { id: 3, stepNumber: '03', title: 'Collaborate with experienced professionals' },
          { id: 4, stepNumber: '04', title: 'Grow into leadership roles' },
        ],
      },
      {
        id: 5,
        __component: 'sections.svc-capabilities',
        pill: 'CURRENT OPPORTUNITIES',
        headingPrefix: "We're Always Looking For\n",
        headingSerif: 'Passionate Individuals',
        gridColumns: 'cols_3',
        showOverlapBanner: false,
        capabilityItems: [
          { id: 1, title: 'Web Development', description: 'Location: Kolhapur · Full-time', ctaLabel: 'Apply now', ctaHref: '#lets-connect' },
          { id: 2, title: 'UI/UX Design', description: 'Location: Kolhapur · Full-time', ctaLabel: 'Apply now', ctaHref: '#lets-connect' },
          { id: 3, title: 'Digital Marketing', description: 'Location: Kolhapur · Full-time', ctaLabel: 'Apply now', ctaHref: '#lets-connect' },
          { id: 4, title: 'Full Stack Development', description: 'Location: Kolhapur · Full-time', ctaLabel: 'Apply now', ctaHref: '#lets-connect' },
          { id: 5, title: 'QA & Testing', description: 'Location: Kolhapur · Full-time', ctaLabel: 'Apply now', ctaHref: '#lets-connect' },
          { id: 6, title: "Don't See Your Role?", description: 'We still want to hear from you.', ctaLabel: 'Share your resume', ctaHref: '#lets-connect' },
        ],
      },
      {
        id: 6,
        __component: 'sections.faq-section',
        pill: 'FAQS',
        headingPrefix: 'Frequently Asked ',
        headingSerif: 'Questions',
        faqs: [
          {
            id: 1,
            question: 'How is the interview process conducted?',
            answer:
              'Simple and transparent, focused on your skills, thinking, and problem-solving approach.',
          },
          {
            id: 2,
            question: 'What are the working days?',
            answer:
              'We follow a 5-day workweek (Monday to Friday) with flexible working hours.',
          },
          {
            id: 3,
            question: 'Do you offer only full-time roles?',
            answer:
              'While most of our openings are full-time, we also offer internships and project-based opportunities.',
          },
          {
            id: 4,
            question: 'Is remote work allowed?',
            answer:
              'Yes, we support hybrid and remote-friendly arrangements depending on the role and team requirements.',
          },
        ],
      },
      {
        id: 7,
        __component: 'sections.contact-section',
        pill: 'CONTACT',
        headingPrefix: "Let's ",
        headingSerif: 'Connect',
        description:
          'Have questions or ready to apply? Share your details and our talent team will get in touch with you.',
        submitLabel: 'Submit Application',
      },
      {
        id: 8,
        __component: 'sections.cta-band',
        pill: 'JOIN US',
        heading: 'Join Walstar. Build the Future.',
        description:
          'Explore our open positions and take the next step in your career.',
        ctaLabel: 'Apply Now',
        ctaHref: '#lets-connect',
      },
    ] as unknown as PageSection[],
  },
};

function renderCareerSection(
  section: PageSection,
  idx: number,
  isFirstHero: boolean,
  data: LandingPayload,
  currentPath: string
) {
  switch (section.__component) {
    case 'sections.hero':
      return (
        <HeroBlock
          key={`hero-${idx}`}
          section={section}
          navbar={data.navbar ?? data.page.navbar}
          services={data.services}
          products={data.products}
          siteSetting={data.siteSetting}
          currentPath={currentPath}
          includeNavbar={isFirstHero}
          pageType="about"
        />
      );
    case 'sections.svc-intro':
      return (
        <AiIntroSection
          key={`svc-intro-${idx}`}
          section={section}
          ctaHref={(section as any).ctaHref || '#open-roles'}
          secondaryCtaLabel={(section as any).secondaryCtaLabel || 'Send Your Resume'}
          secondaryCtaHref={(section as any).secondaryCtaHref || '#lets-connect'}
        />
      );
    case 'sections.why-choose':
    case 'sections.svc-benefits':
      return <BenefitsSection key={`benefits-${idx}`} section={section as any} />;
    case 'sections.svc-process':
      return (
        <ProcessGridSection
          key={`process-grid-${idx}`}
          section={{ ...(section as any), layoutVariant: (section as any).layoutVariant || 'split_grid' }}
          defaults={{
            pill: 'YOUR GROWTH JOURNEY STARTS HERE',
            headingPrefix: 'Your Career Is Not Just A Job\n',
            headingSerif: "It's A Journey",
            steps: (DEFAULT_CAREER_PAYLOAD.page.sections?.[3] as any)?.steps,
          }}
        />
      );
    case 'sections.svc-capabilities':
    case 'sections.capabilities':
      return (
        <div key={`capabilities-${idx}`} id="open-roles">
          <CapabilitiesBlock
            section={{ ...(section as any), showCardCta: true }}
            forceSection80Width
          />
        </div>
      );
    case 'sections.faq-section':
      return (
        <div
          key={`faq-section-${idx}`}
          className="[&>section]:!w-full [&>section]:!max-w-none [&>section]:!bg-[#F3F4F6] [&>section]:!px-0"
        >
          <FaqSection section={section} />
        </div>
      );
    case 'sections.contact-section': {
      const capSection = (data.page.sections ?? []).find(
        (s) =>
          s.__component === 'sections.svc-capabilities' ||
          s.__component === 'sections.capabilities'
      ) as any;
      const capItems: any[] =
        capSection?.capabilityItems ?? capSection?.cards ?? [];
      const openPositions = capItems
        .map((it) => it?.title?.trim())
        .filter((t): t is string => Boolean(t) && !t.toLowerCase().includes("don't see"));

      return (
        <div key={`contact-section-${idx}`} id="lets-connect">
          <CareerApplicationSection
            section={section}
            openPositions={openPositions}
          />
        </div>
      );
    }
    default:
      return null;
  }
}

export function CareerScreen({
  data,
  source,
  currentPath = '/career',
}: {
  data: LandingPayload;
  source: 'strapi' | 'fallback';
  currentPath?: string;
}) {
  const sections = data.page.sections ?? [];
  const hasHeroFirst = sections[0]?.__component === 'sections.hero';
  const lastSection = sections[sections.length - 1];
  const trailingCta =
    lastSection?.__component === 'sections.cta-band' ? lastSection : null;
  const middleSections = trailingCta ? sections.slice(0, -1) : sections;

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#F3F4F6] text-[#001930]">
      <WalstarTopbar siteSetting={data.siteSetting} />
      {!hasHeroFirst ? (
        <WalstarCompactHeader
          navbar={data.navbar ?? data.page.navbar}
          services={data.services}
          products={data.products}
          siteSetting={data.siteSetting}
          title={data.page.title}
          summary={data.page.summary}
          currentPath={currentPath}
        />
      ) : null}

      {middleSections.map((section, idx) =>
        renderCareerSection(section, idx, idx === 0 && hasHeroFirst, data, currentPath)
      )}

      <WalstarFooter
        footer={data.footer ?? data.page.footer}
        siteSetting={data.siteSetting}
        source={source}
        trailingCta={trailingCta}
      />
    </div>
  );
}

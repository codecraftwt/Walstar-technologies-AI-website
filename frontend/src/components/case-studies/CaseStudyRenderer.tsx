import { CaseStudyEditorialLayout } from '@/components/case-studies/CaseStudyEditorialLayout';
import {
  CaseStudyLayoutOne,
  type LayoutOneResultItem as CaseStudyResultItem,
} from '@/components/case-studies/CaseStudyLayoutOne';
import { getStrapiMediaUrl } from '@/lib/strapi';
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

export interface CaseStudyDefaults {
  hero: HeroSection;
  intro: SvcIntroSection;
  platformIntro?: SvcIntroSection;
  meta: { title: string; description: string }[];
  capabilities: SvcCapabilitiesSection;
  outcomes?: SvcCapabilitiesSection;
  process?: SvcProcessSection;
  resultsSection?: SvcApproachGridSection;
  approach: SvcApproachGridSection;
  results?: CaseStudyResultItem[];
  platformCta?: SvcCtaSection;
  cta: SvcCtaSection;
}

function parseBulletLines(raw?: string | null): string[] {
  if (!raw) return [];
  return raw
    .split('\n')
    .map((line) => line.replace(/^[•\-✓]\s*/, '').trim())
    .filter(Boolean);
}

export function CaseStudyRenderer({
  data,
  page,
  defaultLayout = 'layout_1',
  defaults,
}: {
  data: LandingPayload;
  page?: PageItem | null;
  defaultLayout?: 'layout_1' | 'layout_2';
  defaults: CaseStudyDefaults;
}) {
  const activeLayout = page?.caseStudyLayout ?? defaultLayout;
  const sections = page?.sections ?? [];

  const heroSection =
    (sections.find((s) => s.__component === 'sections.hero') as HeroSection | undefined) ??
    defaults.hero;
  const introSections = sections.filter(
    (s) => s.__component === 'sections.svc-intro'
  ) as SvcIntroSection[];
  const introSection = introSections[0] ?? defaults.intro;
  const platformIntro = introSections[1] ?? defaults.platformIntro;

  const capSections = sections.filter(
    (s) => s.__component === 'sections.svc-capabilities'
  ) as SvcCapabilitiesSection[];
  const capabilitiesSection =
    capSections.find((s) => s.pill?.toUpperCase().includes('CHALLENGE')) ??
    (capSections.length > 1 ? capSections[0] : undefined) ??
    defaults.capabilities;
  const outcomesSection =
    capSections.find((s) => s !== capabilitiesSection && !s.pill?.toUpperCase().includes('CHALLENGE')) ??
    (capSections.length === 1 && !capSections[0].pill?.toUpperCase().includes('CHALLENGE')
      ? capSections[0]
      : undefined) ??
    defaults.outcomes;

  const processSection =
    (sections.find(
      (s) => s.__component === 'sections.svc-process'
    ) as SvcProcessSection | undefined) ?? defaults.process;

  const approachSections = sections.filter(
    (s) => s.__component === 'sections.svc-approach-grid'
  ) as SvcApproachGridSection[];
  const resultsFromApproach = approachSections.find((s) =>
    s.pill?.toUpperCase().includes('RESULT')
  );
  const resultsSection = resultsFromApproach ?? defaults.resultsSection;
  const approachSection =
    approachSections.find((s) => s !== resultsFromApproach) ?? defaults.approach;

  const ctaSections = sections.filter(
    (s) => s.__component === 'sections.svc-cta'
  ) as SvcCtaSection[];
  const platformCta = ctaSections.length >= 2 ? ctaSections[0] : defaults.platformCta;
  const ctaSection =
    (ctaSections.length >= 2 ? ctaSections[1] : ctaSections[0]) ?? defaults.cta;

  const validMeta = (introSection.metaItems ?? []).filter(
    (m) => m.title?.trim() || m.description?.trim()
  );
  const metaItems = validMeta.length > 0 ? validMeta : defaults.meta;

  const rawOverviewCards =
    introSection.clientOverviewCards && introSection.clientOverviewCards.length > 0
      ? introSection.clientOverviewCards
          .filter((c) => Boolean(c.description?.trim()))
          .map((c, idx) => ({
            tag: idx === 0 ? 'CLIENT' : 'OBJECTIVE',
            title: c.title || '',
            description: c.description?.trim() || '',
          }))
      : introSection.description?.trim()
        ? [
            {
              tag: 'CLIENT',
              title: heroSection.headlinePrefix?.trim() || 'Client Overview',
              description: introSection.description.trim(),
            },
          ]
        : [];
  const overviewCards = rawOverviewCards;

  const capItems = capabilitiesSection.capabilityItems ?? [];
  const businessPoints = parseBulletLines(capItems[0]?.description);
  const technicalPoints = parseBulletLines(capItems[1]?.description);

  const outcomeItems = outcomesSection?.capabilityItems ?? [];
  const isHighlightsGrid = outcomeItems.length > 2;
  const businessOutcomePoints = isHighlightsGrid ? [] : parseBulletLines(outcomeItems[0]?.description);
  const technicalOutcomePoints = isHighlightsGrid ? [] : parseBulletLines(outcomeItems[1]?.description);
  const highlightItems = isHighlightsGrid
    ? outcomeItems.map((item) => ({
        title: item.title || '',
        description: item.description || '',
      }))
    : [];

  const mappedResults: CaseStudyResultItem[] =
    resultsSection?.cards && resultsSection.cards.length > 0
      ? resultsSection.cards.map((c, idx) => ({
          value: `0${idx + 1}`,
          label: c.title || '',
          description: c.description || '',
        }))
      : (defaults.results ?? []);

  const steps = (processSection?.steps ?? []).map((s, idx) => ({
    number: s.number || `0${idx + 1}`,
    title: s.title || '',
    description: s.description || '',
  }));

  const deliverableItems = (approachSection.cards ?? []).map((c) => c.title || '').filter(Boolean);

  if (activeLayout === 'layout_2') {
    return (
      <CaseStudyEditorialLayout
        data={data}
        heroSection={heroSection}
        meta={metaItems.map((m) => ({
          label: m.title || '',
          value: m.description || '',
        }))}
        sidebarTitle="KEY DELIVERABLES"
        sidebarItems={deliverableItems.slice(0, 4)}
        overviewHeading={`${introSection.headingPrefix || ''}${introSection.headingSerif || ''}${introSection.headingSuffix || ''}`.replace(
          /\n/g,
          ' '
        )}
        overviewImage={{
          url: getStrapiMediaUrl(introSection.image?.url) || '/images/placeholder.png',
          alternativeText:
            introSection.image?.alternativeText ||
            heroSection.headlinePrefix?.trim() ||
            'Case Study Overview',
        }}
        overviewParagraphs={[introSection.description || '']}
        overviewCallout={overviewCards[0]?.description || introSection.description || ''}
        challengesHeading={`${capabilitiesSection.headingPrefix || ''}${capabilitiesSection.headingSerif || ''}`.replace(
          /\n/g,
          ' '
        )}
        businessChallenges={businessPoints}
        technicalChallenges={technicalPoints}
        solutionHeading={`${processSection?.headingPrefix || ''}${processSection?.headingSerif || ''}`.replace(
          /\n/g,
          ' '
        )}
        solutionSteps={steps.map((s) => ({
          number: s.number,
          title: s.title.replace(/\n/g, ' '),
          description: s.description,
        }))}
        results={mappedResults}
        outcomesHeading={
          outcomesSection
            ? `${outcomesSection.headingPrefix || ''}${outcomesSection.headingSerif || ''}`.replace(
                /\n/g,
                ' '
              )
            : undefined
        }
        businessOutcomes={businessOutcomePoints}
        technicalOutcomes={technicalOutcomePoints}
        highlightsSection={
          isHighlightsGrid
            ? {
                pill: outcomesSection?.pill || 'KEY WEBSITE HIGHLIGHTS',
                heading: `${outcomesSection?.headingPrefix || ''}${outcomesSection?.headingSerif || ''}`.replace(
                  /\n/g,
                  ' '
                ),
                items: highlightItems,
              }
            : undefined
        }
        capabilitiesHeading={`${approachSection.headingPrefix || ''}${approachSection.headingSerif || ''}`.replace(
          /\n/g,
          ' '
        )}
        capabilitiesSummary={approachSection.description || ''}
        capabilitiesList={deliverableItems}
        platformSection={
          platformIntro
            ? {
                pill: platformIntro.pill || 'ABOUT THE PLATFORM',
                heading: `${platformIntro.headingPrefix || ''}${platformIntro.headingSerif || ''}`.replace(
                  /\n/g,
                  ' '
                ),
                description: platformIntro.description || '',
                cards: (platformIntro.clientOverviewCards ?? []).map((c) => ({
                  title: c.title || '',
                  description: c.description || '',
                })),
              }
            : undefined
        }
        platformCta={platformCta}
        ctaSection={ctaSection}
      />
    );
  }

  return (
    <CaseStudyLayoutOne
      data={data}
      heroSection={heroSection}
      overviewPill={introSection.pill || 'OVERVIEW'}
      overviewHeadingPrefix={introSection.headingPrefix || ''}
      overviewHeadingSerif={introSection.headingSerif || ''}
      overviewHeadingSuffix={introSection.headingSuffix || ''}
      overviewDescription={introSection.description || ''}
      overviewCtaLabel={introSection.ctaLabel || 'Discuss a Similar Project ↗'}
      overviewCtaHref={introSection.ctaHref || '#footer-consultation'}
      metaItems={metaItems.map((m) => ({
        title: m.title || '',
        description: m.description || '',
      }))}
      clientOverviewPill={introSection.clientOverviewPill || 'OVERVIEW'}
      clientOverviewHeadingPrefix={introSection.clientOverviewHeadingPrefix || 'Client '}
      clientOverviewHeadingSerif={introSection.clientOverviewHeadingSerif || 'Overview'}
      overviewCards={overviewCards}
      challengesPill={capabilitiesSection.pill || 'CHALLENGES'}
      challengesHeadingPrefix={capabilitiesSection.headingPrefix || 'The Problems Holding\nBack '}
      challengesHeadingSerif={capabilitiesSection.headingSerif || 'Growth'}
      challengesColumns={[
        {
          badge: '01 • BUSINESS',
          title: capItems[0]?.title || 'Business Challenges',
          points: businessPoints,
        },
        {
          badge: '02 • TECHNICAL',
          title: capItems[1]?.title || 'Technical Challenges',
          points: technicalPoints,
        },
      ]}
      solutionPill={processSection?.pill || 'STRATEGY'}
      solutionHeadingPrefix={processSection?.headingPrefix || 'Built Around '}
      solutionHeadingSerif={processSection?.headingSerif || 'Measurable Results'}
      solutionSteps={steps}
      resultsPill={resultsSection?.pill || 'RESULTS'}
      resultsHeadingPrefix={resultsSection?.headingPrefix || 'Measurable Impact &\n'}
      resultsHeadingSerif={resultsSection?.headingSerif || 'Performance'}
      results={mappedResults}
      outcomesPill={outcomesSection?.pill || 'PROJECT OUTCOMES'}
      outcomesHeadingPrefix={outcomesSection?.headingPrefix || 'Business Impact & '}
      outcomesHeadingSerif={outcomesSection?.headingSerif || 'Technical Outcomes'}
      outcomesColumns={
        businessOutcomePoints.length > 0 || technicalOutcomePoints.length > 0
          ? [
              {
                badge: '01 • BUSINESS IMPACT',
                title: outcomeItems[0]?.title || 'Business Impact',
                points: businessOutcomePoints,
              },
              {
                badge: '02 • TECHNICAL OUTCOMES',
                title: outcomeItems[1]?.title || 'Technical Outcomes',
                points: technicalOutcomePoints,
              },
            ]
          : []
      }
      highlightsSection={
        isHighlightsGrid
          ? {
              pill: outcomesSection?.pill || 'KEY WEBSITE HIGHLIGHTS',
              headingPrefix: outcomesSection?.headingPrefix || '',
              headingSerif: outcomesSection?.headingSerif || '',
              items: highlightItems,
            }
          : undefined
      }
      deliverablesPill={approachSection.pill || 'KEY CAPABILITIES'}
      deliverablesHeadingPrefix={approachSection.headingPrefix || 'What the Project '}
      deliverablesHeadingSerif={approachSection.headingSerif || 'Delivers'}
      deliverablesDescription={approachSection.description || ''}
      deliverablesItems={deliverableItems}
      platformSection={
        platformIntro
          ? {
              pill: platformIntro.pill || 'ABOUT THE PLATFORM',
              headingPrefix: platformIntro.headingPrefix || '',
              headingSerif: platformIntro.headingSerif || '',
              description: platformIntro.description || '',
              cards: (platformIntro.clientOverviewCards ?? []).map((c) => ({
                title: c.title || '',
                description: c.description || '',
              })),
            }
          : undefined
      }
      platformCta={platformCta}
      ctaSection={ctaSection}
    />
  );
}

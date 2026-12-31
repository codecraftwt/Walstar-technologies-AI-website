import { CaseStudyEditorialLayout } from '@/components/case-studies/CaseStudyEditorialLayout';
import {
  CaseStudyLayoutOne,
  type LayoutOneResultItem as CaseStudyResultItem,
} from '@/components/case-studies/CaseStudyLayoutOne';
import { getStrapiMediaUrl } from '@/lib/strapi';
import type {
  CsCapabilitiesSection,
  CsChallengesSection,
  CsOutcomesSection,
  CsOverviewSection,
  CsPlatformSection,
  CsResultsSection,
  CsSolutionSection,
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
  approach?: SvcApproachGridSection;
  results?: CaseStudyResultItem[];
  platformCta?: SvcCtaSection;
  cta: SvcCtaSection;
}

function parseBulletLines(raw?: string | null): string[] {
  if (!raw) return [];
  const trimmed = raw.trim();
  if (!trimmed) return [];

  if (trimmed.includes('\n\n')) {
    return trimmed
      .split(/\n\s*\n/)
      .map((block) =>
        block
          .split('\n')
          .map((line) => line.replace(/^[•\-✓]\s*/, '').trim())
          .filter(Boolean)
          .join('\n')
      )
      .filter(Boolean);
  }

  return trimmed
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
  const csOverview = sections.find(
    (s) => s.__component === 'sections.cs-overview'
  ) as CsOverviewSection | undefined;
  const csChallenges = sections.find(
    (s) => s.__component === 'sections.cs-challenges'
  ) as CsChallengesSection | undefined;
  const csSolution = sections.find(
    (s) => s.__component === 'sections.cs-solution'
  ) as CsSolutionSection | undefined;
  const csResults = sections.find(
    (s) => s.__component === 'sections.cs-results'
  ) as CsResultsSection | undefined;
  const csOutcomes = sections.find(
    (s) => s.__component === 'sections.cs-outcomes'
  ) as CsOutcomesSection | undefined;
  const csCapabilities = sections.find(
    (s) => s.__component === 'sections.cs-capabilities'
  ) as CsCapabilitiesSection | undefined;
  const csPlatform = sections.find(
    (s) => s.__component === 'sections.cs-platform'
  ) as CsPlatformSection | undefined;

  const introSections = sections.filter(
    (s) => s.__component === 'sections.svc-intro'
  ) as SvcIntroSection[];
  const introSection = introSections[0] ?? defaults.intro;
  const platformIntro: SvcIntroSection | undefined = csPlatform
    ? {
        __component: 'sections.svc-intro',
        pill: csPlatform.pill,
        headingPrefix: csPlatform.headingPrefix,
        headingSerif: csPlatform.headingSerif,
        description: csPlatform.description,
        clientOverviewCards: (csPlatform.cards ?? []).map((c) => ({
          title: c.title || '',
          description: c.description || '',
        })),
      }
    : (introSections[1] ?? defaults.platformIntro);

  const capSections = sections.filter(
    (s) => s.__component === 'sections.svc-capabilities'
  ) as SvcCapabilitiesSection[];
  const hasStrapiSections = sections.length > 0;
  const capabilitiesSection =
    capSections.find((s) => s.pill?.toUpperCase().includes('CHALLENGE')) ??
    (capSections.length > 1 ? capSections[0] : undefined) ??
    (!hasStrapiSections ? defaults.capabilities : undefined);
  const outcomesSection =
    capSections.find((s) => s !== capabilitiesSection && !s.pill?.toUpperCase().includes('CHALLENGE')) ??
    (capSections.length === 1 && !capSections[0].pill?.toUpperCase().includes('CHALLENGE')
      ? capSections[0]
      : undefined) ??
    (!hasStrapiSections ? defaults.outcomes : undefined);

  const processSection =
    (sections.find(
      (s) => s.__component === 'sections.svc-process'
    ) as SvcProcessSection | undefined) ?? (!hasStrapiSections ? defaults.process : undefined);

  const approachSections = sections.filter(
    (s) => s.__component === 'sections.svc-approach-grid'
  ) as SvcApproachGridSection[];
  const resultsFromApproach = approachSections.find((s) =>
    s.pill?.toUpperCase().includes('RESULT')
  );
  const resultsSection = resultsFromApproach ?? (!hasStrapiSections ? defaults.resultsSection : undefined);
  const approachSection =
    approachSections.find((s) => s !== resultsFromApproach) ?? (!hasStrapiSections ? defaults.approach : undefined);

  const ctaSections = sections.filter(
    (s) => s.__component === 'sections.svc-cta'
  ) as SvcCtaSection[];
  const platformCta: SvcCtaSection | undefined =
    csPlatform && (csPlatform.ctaHeadingPrefix || csPlatform.ctaLabel)
      ? {
          __component: 'sections.svc-cta',
          pill: csPlatform.pill,
          headingPrefix: csPlatform.ctaHeadingPrefix,
          headingSerif: csPlatform.ctaHeadingSerif,
          description1: csPlatform.ctaDescription,
          btn1Label: csPlatform.ctaLabel,
          btn1Href: csPlatform.ctaHref,
        }
      : ctaSections.length >= 2
        ? ctaSections[0]
        : defaults.platformCta;
  const ctaSection =
    (ctaSections.length >= 2 ? ctaSections[1] : ctaSections[0]) ?? defaults.cta;

  const csMeta = (csOverview?.metaItems ?? [])
    .filter((m) => m.label?.trim() || m.value?.trim())
    .map((m) => ({ title: m.label || '', description: m.value || '' }));
  const validMeta = (introSection.metaItems ?? []).filter(
    (m) => m.title?.trim() || m.description?.trim()
  );
  const metaItems = csMeta.length > 0 ? csMeta : validMeta.length > 0 ? validMeta : defaults.meta;

  const activeIntroSource = csOverview ?? introSection;
  const rawOverviewCards =
    activeIntroSource.clientOverviewCards && activeIntroSource.clientOverviewCards.length > 0
      ? activeIntroSource.clientOverviewCards
          .filter((c) => Boolean(c.description?.trim()))
          .map((c, idx) => ({
            tag: idx === 0 ? 'CLIENT' : 'OBJECTIVE',
            title: c.title || '',
            description: c.description?.trim() || '',
          }))
      : activeIntroSource.description?.trim()
        ? [
            {
              tag: 'CLIENT',
              title: heroSection.headlinePrefix?.trim() || 'Client Overview',
              description: activeIntroSource.description.trim(),
            },
          ]
        : [];
  const overviewCards = rawOverviewCards;

  const formatRepeatableItems = (
    items?: { title?: string | null; description?: string | null }[] | string | null
  ): string[] => {
    if (typeof items === 'string') {
      return parseBulletLines(items);
    }
    if (!Array.isArray(items)) {
      return [];
    }
    return items
      .map((item) => {
        const t = (item.title || '').trim();
        const d = (item.description || '').trim();
        if (!t && !d) return '';
        return d ? `${t}\n${d}` : t;
      })
      .filter(Boolean);
  };

  const capItems = capabilitiesSection?.capabilityItems ?? [];
  const businessPoints = csChallenges
    ? formatRepeatableItems(csChallenges.businessChallenges)
    : parseBulletLines(capItems[0]?.description);
  const technicalPoints = csChallenges
    ? formatRepeatableItems(csChallenges.technicalChallenges)
    : parseBulletLines(capItems[1]?.description);

  const outcomeItems = outcomesSection?.capabilityItems ?? [];
  const csCapItems = csCapabilities?.items ?? [];
  const csCapHasDescriptions = csCapItems.some((i) => Boolean(i.description?.trim()));
  const isHighlightsGrid =
    (csCapabilities && csCapHasDescriptions) || (!csCapabilities && outcomeItems.length > 2);

  const businessOutcomePoints = csOutcomes
    ? formatRepeatableItems(csOutcomes.businessImpact)
    : isHighlightsGrid
      ? []
      : parseBulletLines(outcomeItems[0]?.description);
  const technicalOutcomePoints = csOutcomes
    ? formatRepeatableItems(csOutcomes.technicalOutcomes)
    : isHighlightsGrid
      ? []
      : parseBulletLines(outcomeItems[1]?.description);

  const highlightItems =
    csCapabilities && csCapHasDescriptions
      ? csCapItems.map((item) => ({
          title: item.title || '',
          description: item.description || '',
        }))
      : isHighlightsGrid
        ? outcomeItems.map((item) => ({
            title: item.title || '',
            description: item.description || '',
          }))
        : [];

  const mappedResults: CaseStudyResultItem[] =
    csResults?.items && csResults.items.length > 0
      ? csResults.items.map((item, idx) => ({
          value: item.value?.trim() || `0${idx + 1}`,
          label: item.label || '',
          description: item.description || '',
        }))
      : resultsSection?.cards && resultsSection.cards.length > 0
        ? resultsSection.cards.map((c, idx) => {
            const rawIcon = (c.icon || '').trim();
            const rawTitle = (c.title || '').trim();
            const isMetricIcon = /^[$+]?\d[\d,.]*(?:%|k|K|m|M|\+)?$/.test(rawIcon);
            const trailingNum = rawTitle.match(/^(.+?)\s+([$+]?\d[\d,.]*(?:%|k|K|m|M|\+)?)$/);

            const value = isMetricIcon
              ? rawIcon
              : trailingNum
                ? trailingNum[2]
                : `0${idx + 1}`;
            const label = trailingNum && !isMetricIcon ? trailingNum[1] : rawTitle;

            return {
              value,
              label,
              description: c.description || '',
            };
          })
        : !hasStrapiSections
          ? (defaults.results ?? [])
          : [];

  const steps = (csSolution?.steps ?? processSection?.steps ?? []).map((s, idx) => ({
    number: s.number || `0${idx + 1}`,
    title: s.title || '',
    description: s.description || '',
  }));

  const deliverableItems =
    csCapabilities && !csCapHasDescriptions
      ? csCapItems.map((c) => c.title || '').filter(Boolean)
      : (approachSection?.cards ?? []).map((c) => c.title || '').filter(Boolean);

  const stepDeliverables = steps
    .map((s) => s.title.replace(/\n/g, ' ').trim())
    .filter(Boolean);
  const metaDeliverables = metaItems
    .filter((m) => /service|platform|project/i.test(m.title || ''))
    .flatMap((m) =>
      (m.description || '')
        .split(/[•,|&]/)
        .map((part) => part.trim())
        .filter((part) => part.length > 2)
    );
  const highlightDeliverables = highlightItems.map((h) => h.title.trim()).filter(Boolean);

  const distinctSidebarItems = (
    stepDeliverables.length > 0
      ? stepDeliverables
      : metaDeliverables.length > 0
        ? metaDeliverables
        : highlightDeliverables
  ).slice(0, 4);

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
        sidebarItems={distinctSidebarItems}
        overviewHeading={[
          activeIntroSource.headingPrefix,
          activeIntroSource.headingSerif,
          activeIntroSource.headingSuffix,
        ]
          .map((part) => part?.trim())
          .filter(Boolean)
          .join(' ')
          .replace(/\n/g, ' ')}
        overviewImage={{
          url:
            getStrapiMediaUrl(activeIntroSource.image?.url) ||
            getStrapiMediaUrl(
              data.caseStudies?.find((cs) => cs.slug === page?.slug)?.coverImage?.url
            ) ||
            '/images/placeholder.png',
          alternativeText:
            activeIntroSource.image?.alternativeText ||
            heroSection.headlinePrefix?.trim() ||
            'Case Study Overview',
        }}
        overviewParagraphs={(activeIntroSource.description || '')
          .split('\n')
          .map((p) => p.trim())
          .filter(Boolean)}
        overviewCallout={overviewCards[0]?.description || introSection.description || ''}
        overviewCards={overviewCards.map((c) => ({
          title: c.title,
          description: c.description,
        }))}
        challengesHeading={`${(csChallenges ?? capabilitiesSection)?.headingPrefix || ''}${(csChallenges ?? capabilitiesSection)?.headingSerif || ''}`.replace(
          /\n/g,
          ' '
        )}
        businessChallenges={businessPoints}
        technicalChallenges={technicalPoints}
        solutionHeading={`${(csSolution ?? processSection)?.headingPrefix || ''}${(csSolution ?? processSection)?.headingSerif || ''}`.replace(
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
          csOutcomes
            ? `${csOutcomes.headingPrefix || ''}${csOutcomes.headingSerif || ''}`.replace(/\n/g, ' ')
            : outcomesSection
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
                pill: (csCapabilities ?? outcomesSection)?.pill || 'KEY WEBSITE HIGHLIGHTS',
                heading: `${(csCapabilities ?? outcomesSection)?.headingPrefix || ''}${(csCapabilities ?? outcomesSection)?.headingSerif || ''}`.replace(
                  /\n/g,
                  ' '
                ),
                items: highlightItems,
              }
            : undefined
        }
        capabilitiesHeading={`${(csCapabilities ?? approachSection)?.headingPrefix || ''}${(csCapabilities ?? approachSection)?.headingSerif || ''}`.replace(
          /\n/g,
          ' '
        )}
        capabilitiesSummary={(csCapabilities ?? approachSection)?.description || ''}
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
      overviewPill={activeIntroSource.pill || 'OVERVIEW'}
      overviewHeadingPrefix={activeIntroSource.headingPrefix || ''}
      overviewHeadingSerif={activeIntroSource.headingSerif || ''}
      overviewHeadingSuffix={activeIntroSource.headingSuffix || ''}
      overviewDescription={activeIntroSource.description || ''}
      overviewCtaLabel={activeIntroSource.ctaLabel || 'Discuss a Similar Project ↗'}
      overviewCtaHref={activeIntroSource.ctaHref || '#footer-consultation'}
      metaItems={metaItems.map((m) => ({
        title: m.title || '',
        description: m.description || '',
      }))}
      clientOverviewPill={introSection.clientOverviewPill || 'OVERVIEW'}
      clientOverviewHeadingPrefix={introSection.clientOverviewHeadingPrefix || 'Client '}
      clientOverviewHeadingSerif={introSection.clientOverviewHeadingSerif || 'Overview'}
      overviewCards={overviewCards}
      challengesPill={(csChallenges ?? capabilitiesSection)?.pill || 'CHALLENGES'}
      challengesHeadingPrefix={(csChallenges ?? capabilitiesSection)?.headingPrefix || 'The Problems Holding\nBack '}
      challengesHeadingSerif={(csChallenges ?? capabilitiesSection)?.headingSerif || 'Growth'}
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
      solutionPill={(csSolution ?? processSection)?.pill || 'STRATEGY'}
      solutionHeadingPrefix={(csSolution ?? processSection)?.headingPrefix || 'Built Around '}
      solutionHeadingSerif={(csSolution ?? processSection)?.headingSerif || 'Measurable Results'}
      solutionSteps={steps}
      resultsPill={(csResults ?? resultsSection)?.pill || 'RESULTS'}
      resultsHeadingPrefix={(csResults ?? resultsSection)?.headingPrefix || 'Measurable Impact &\n'}
      resultsHeadingSerif={(csResults ?? resultsSection)?.headingSerif || 'Performance'}
      results={mappedResults}
      outcomesPill={(csOutcomes ?? outcomesSection)?.pill || 'PROJECT OUTCOMES'}
      outcomesHeadingPrefix={(csOutcomes ?? outcomesSection)?.headingPrefix || 'Business Impact & '}
      outcomesHeadingSerif={(csOutcomes ?? outcomesSection)?.headingSerif || 'Technical Outcomes'}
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
      deliverablesPill={(csCapabilities ?? approachSection)?.pill || 'KEY CAPABILITIES'}
      deliverablesHeadingPrefix={(csCapabilities ?? approachSection)?.headingPrefix || 'What the Project '}
      deliverablesHeadingSerif={(csCapabilities ?? approachSection)?.headingSerif || 'Delivers'}
      deliverablesDescription={(csCapabilities ?? approachSection)?.description || ''}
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

import Link from 'next/link';
import { HeroBlock } from '@/components/common/HeroBlock';
import { LetsTalkSection } from '@/components/common/LetsTalkSection';
import { cleanPill, renderHeadingParts } from '@/components/common/SectionPrimitives';
import { WalstarTopbar } from '@/components/common/WalstarBranding';
import { WalstarFooter } from '@/components/layout/WalstarFooter';
import { renderNamedSvgIcon } from '@/components/services/ServiceIcons';
import type { HeroSection, LandingPayload, SvcCtaSection } from '@/types/strapi';

export interface LayoutOneMetaItem {
  title: string;
  description: string;
}

export interface LayoutOneOverviewCard {
  tag?: string;
  title?: string;
  description: string;
}

export interface LayoutOneMatrixColumn {
  badge: string;
  title: string;
  points: string[];
}

export interface LayoutOneExecutionStep {
  number: string;
  title: string;
  description: string;
}

export interface LayoutOneResultItem {
  value: string;
  label: string;
  description: string;
}

export interface CaseStudyLayoutOneProps {
  data: LandingPayload;
  heroSection: HeroSection;
  overviewPill?: string;
  overviewHeadingPrefix?: string;
  overviewHeadingSerif?: string;
  overviewHeadingSuffix?: string;
  overviewDescription?: string;
  overviewCtaLabel?: string;
  overviewCtaHref?: string;
  metaItems: LayoutOneMetaItem[];
  clientOverviewPill?: string;
  clientOverviewHeadingPrefix?: string;
  clientOverviewHeadingSerif?: string;
  overviewCards: LayoutOneOverviewCard[];
  challengesPill?: string;
  challengesHeadingPrefix?: string;
  challengesHeadingSerif?: string;
  challengesColumns: LayoutOneMatrixColumn[];
  solutionPill?: string;
  solutionHeadingPrefix?: string;
  solutionHeadingSerif?: string;
  solutionSteps: LayoutOneExecutionStep[];
  resultsPill?: string;
  resultsHeadingPrefix?: string;
  resultsHeadingSerif?: string;
  results?: LayoutOneResultItem[];
  outcomesPill?: string;
  outcomesHeadingPrefix?: string;
  outcomesHeadingSerif?: string;
  outcomesColumns?: LayoutOneMatrixColumn[];
  highlightsSection?: {
    pill?: string;
    headingPrefix?: string;
    headingSerif?: string;
    items: { title: string; description: string }[];
  };
  deliverablesPill?: string;
  deliverablesHeadingPrefix?: string;
  deliverablesHeadingSerif?: string;
  deliverablesDescription?: string;
  deliverablesItems: string[];
  platformSection?: {
    pill?: string;
    headingPrefix?: string;
    headingSerif?: string;
    description?: string;
    cards?: LayoutOneOverviewCard[];
  };
  platformCta?: SvcCtaSection;
  ctaSection: SvcCtaSection;
}

function renderChallengePoint(text: string) {
  const nlIdx = text.indexOf('\n');
  if (nlIdx > 0) {
    const heading = text.slice(0, nlIdx).trim();
    const desc = text.slice(nlIdx + 1).trim();
    return (
      <span>
        <strong className="block font-semibold text-[#0b1d36]">{heading}</strong>
        {desc ? <span className="mt-0.5 block text-[#4c5468]">{desc}</span> : null}
      </span>
    );
  }
  const colonMatch = text.match(/^([^:]{2,60}):\s+(.+)$/);
  if (colonMatch) {
    return (
      <span>
        <strong className="font-semibold text-[#0b1d36]">{colonMatch[1]}: </strong>
        <span>{colonMatch[2]}</span>
      </span>
    );
  }
  return <span>{text}</span>;
}

export function CaseStudyLayoutOne({
  data,
  heroSection,
  overviewPill = 'OVERVIEW',
  overviewHeadingPrefix = '',
  overviewHeadingSerif = '',
  overviewHeadingSuffix = '',
  overviewDescription = '',
  overviewCtaLabel = 'Discuss a Similar Project ↗',
  overviewCtaHref = '#footer-consultation',
  metaItems,
  clientOverviewPill = 'OVERVIEW',
  clientOverviewHeadingPrefix = 'Client ',
  clientOverviewHeadingSerif = 'Overview',
  overviewCards,
  challengesPill = 'CHALLENGES',
  challengesHeadingPrefix = 'The Problems Holding\nBack ',
  challengesHeadingSerif = 'Growth',
  challengesColumns,
  solutionPill = 'STRATEGY',
  solutionHeadingPrefix = 'Built Around ',
  solutionHeadingSerif = 'Measurable Results',
  solutionSteps,
  resultsPill = 'RESULTS',
  resultsHeadingPrefix = 'Measurable Impact &\n',
  resultsHeadingSerif = 'Performance',
  results = [],
  outcomesPill = 'PROJECT OUTCOMES',
  outcomesHeadingPrefix = 'Business Impact & ',
  outcomesHeadingSerif = 'Technical Outcomes',
  outcomesColumns = [],
  highlightsSection,
  deliverablesPill = 'KEY CAPABILITIES',
  deliverablesHeadingPrefix = 'What the Project ',
  deliverablesHeadingSerif = 'Delivers',
  deliverablesDescription = '',
  deliverablesItems,
  platformSection,
  platformCta,
  ctaSection,
}: CaseStudyLayoutOneProps) {
  const overviewGridCols =
    overviewCards.length === 1
      ? 'grid-cols-1 max-w-3xl mx-auto'
      : overviewCards.length === 2
        ? 'grid-cols-1 md:grid-cols-2'
        : overviewCards.length === 4
          ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4'
          : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3';

  const metaGridCols =
    metaItems.length === 1
      ? 'grid-cols-1 max-w-md mx-auto'
      : metaItems.length === 2
        ? 'grid-cols-1 sm:grid-cols-2 sm:divide-x sm:divide-y-0'
        : metaItems.length === 3
          ? 'grid-cols-1 sm:grid-cols-3 sm:divide-x sm:divide-y-0'
          : 'grid-cols-1 sm:grid-cols-2 sm:divide-x sm:divide-y-0 lg:grid-cols-4';

  const resultsGridCols =
    results.length === 1
      ? 'grid-cols-1 max-w-md mx-auto'
      : results.length === 2
        ? 'grid-cols-1 sm:grid-cols-2 max-w-3xl mx-auto'
        : results.length === 3
          ? 'grid-cols-1 sm:grid-cols-3'
          : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4';

  return (
    <div className="min-h-screen bg-[#F3F4F6] text-[#11142d]">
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

      {/* Overview Split (Centered) */}
      <section className="w-full bg-white py-14 sm:py-20">
        <div className="section-container-80">
          <div className="mx-auto max-w-4xl text-center">
            <span className="section-pill">{cleanPill(overviewPill)}</span>
            <h2 className="section-heading mt-3 text-center">
              {renderHeadingParts(overviewHeadingPrefix, overviewHeadingSerif, overviewHeadingSuffix)}
            </h2>
            {overviewDescription ? (
              <p className="mx-auto mt-4 max-w-3xl text-[15px] leading-relaxed text-[#4c5468] sm:text-base">
                {overviewDescription}
              </p>
            ) : null}
            {overviewCtaLabel ? (
              <div className="mt-7">
                <Link
                  href={overviewCtaHref}
                  className="inline-flex items-center gap-2 rounded-full bg-[#E96D01] px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-[#001930]"
                >
                  {overviewCtaLabel}
                </Link>
              </div>
            ) : null}
          </div>
        </div>
      </section>

      {/* Meta Bar */}
      {metaItems.length > 0 ? (
        <section className="w-full bg-white pb-14">
          <div className="section-container-80">
            <div
              className={`grid divide-y divide-[#dce4f0] rounded-2xl border border-[#dce4f0] bg-[#f8fafd] ${metaGridCols}`}
            >
              {metaItems.map((m, idx) => (
                <div key={`${m.title}-${idx}`} className="px-6 py-5">
                  <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#41A3FF]">
                    {m.title}
                  </p>
                  <p className="mt-1.5 text-sm font-semibold text-[#0b1d36]">{m.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {/* Client Overview */}
      {overviewCards.length > 0 ? (
        <section className="w-full bg-[#F3F4F6] py-14 sm:py-20">
          <div className="section-container-80">
            <header className="mb-12 flex flex-col items-center text-center">
              <span className="section-pill">{cleanPill(clientOverviewPill)}</span>
              <h2 className="section-heading mt-3 text-center">
                {renderHeadingParts(clientOverviewHeadingPrefix, clientOverviewHeadingSerif)}
              </h2>
            </header>

            <div className={`grid gap-6 ${overviewGridCols}`}>
              {overviewCards.map((card, idx) => (
                <div
                  key={`${card.description.slice(0, 20)}-${idx}`}
                  className="group relative flex flex-col justify-between overflow-hidden rounded-[24px] border border-[#dce4f0] bg-white p-8 text-[#0b1d36] shadow-[0_10px_30px_rgba(0,25,48,0.05)] transition-all duration-300 hover:-translate-y-1.5 hover:border-[#41A3FF]/40 hover:shadow-[0_20px_44px_rgba(0,25,48,0.1)] sm:p-9"
                >
                  <div
                    className="pointer-events-none absolute -right-12 -top-12 h-36 w-36 rounded-full bg-[#41A3FF]/[0.06] blur-2xl transition-colors duration-300 group-hover:bg-[#41A3FF]/[0.12]"
                    aria-hidden="true"
                  />
                  <span
                    className="pointer-events-none absolute -bottom-5 right-4 select-none font-['Georgia',serif] lining-nums tabular-nums text-[148px] font-bold leading-none text-[#41A3FF]/0 transition-all duration-500 group-hover:-translate-y-2 group-hover:text-[#41A3FF]/[0.18]"
                    aria-hidden="true"
                  >
                    0{idx + 1}
                  </span>

                  <div className="relative z-10 flex items-center justify-between border-b border-[#e8edf5] pb-5">
                    <div
                      className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#edf6ff] text-[#41A3FF] transition-colors duration-300 group-hover:bg-[#41A3FF] group-hover:text-white [&>svg]:h-5 [&>svg]:w-5"
                      aria-hidden="true"
                    >
                      {renderNamedSvgIcon(undefined, idx, card.title || card.description)}
                    </div>

                    <span className="font-['Georgia',serif] lining-nums tabular-nums text-2xl font-semibold tracking-tight text-[#cbd5e1] transition-colors duration-300 group-hover:text-[#E96D01]">
                      0{idx + 1}
                    </span>
                  </div>

                  <p className="relative z-10 mt-6 text-[15px] leading-[1.75] text-[#3d4659] sm:text-base">
                    {card.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {/* Challenges Matrix (12-col asymmetric split) */}
      {challengesColumns.some((c) => c.points.length > 0) ? (
        <section className="w-full bg-white py-14 sm:py-20">
        <div className="section-container-80 grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <span className="section-pill">{cleanPill(challengesPill)}</span>
            <h2 className="section-heading mt-3">
              {renderHeadingParts(challengesHeadingPrefix, challengesHeadingSerif)}
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:col-span-8">
            {challengesColumns.map((col, idx) => (
              <div
                key={`${col.title}-${idx}`}
                className={`border-l-2 pl-6 ${
                  idx === 0 ? 'border-[#E96D01]' : 'border-[#41A3FF]'
                }`}
              >
                <span
                  className={`inline-flex items-center text-[11px] font-bold uppercase tracking-[0.14em] ${
                    idx === 0 ? 'text-[#E96D01]' : 'text-[#41A3FF]'
                  }`}
                >
                  {col.badge}
                </span>
                <h3 className="mt-2 text-xl font-semibold text-[#0b1d36]">{col.title}</h3>
                <ul className="mt-4 space-y-3 text-sm leading-relaxed text-[#4c5468]">
                  {col.points.map((point, pIdx) => (
                    <li key={pIdx} className="flex items-start gap-2.5">
                      <span
                        className={`mt-2 h-1.5 w-1.5 shrink-0 rounded-full ${
                          idx === 0 ? 'bg-[#E96D01]' : 'bg-[#41A3FF]'
                        }`}
                      />
                        <span>
                          {renderChallengePoint(point)}
                        </span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
        </section>
      ) : null}

      {/* Strategy & Execution (Glassmorphism) */}
      {solutionSteps.length > 0 ? (
        <section className="relative w-full overflow-hidden bg-[#001930] py-14 text-white sm:py-20">
        <div
          className="pointer-events-none absolute -top-24 left-1/4 h-96 w-96 rounded-full bg-[#41A3FF]/15 blur-[120px]"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -bottom-24 right-1/4 h-96 w-96 rounded-full bg-[#E96D01]/10 blur-[120px]"
          aria-hidden="true"
        />

        <div className="section-container-80 relative z-10">
          <header className="mb-10 max-w-2xl">
            <span className="inline-flex items-center rounded-full border border-white/15 bg-white/10 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.15em] text-[#7cc4ff] backdrop-blur-md">
              {cleanPill(solutionPill)}
            </span>
            <h2 className="mt-4 font-[var(--font-body)] text-3xl font-semibold leading-tight text-white sm:text-4xl">
              {renderHeadingParts(solutionHeadingPrefix, solutionHeadingSerif)}
            </h2>
          </header>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {solutionSteps.map((step, idx) => (
              <div
                key={`${step.number}-${idx}`}
                className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/15 bg-white/[0.06] p-6 shadow-[0_8px_32px_rgba(0,0,0,0.28),inset_0_1px_0_rgba(255,255,255,0.14)] backdrop-blur-xl transition-all duration-300 hover:-translate-y-1.5 hover:border-[#7cc4ff]/45 hover:bg-white/[0.11] hover:shadow-[0_20px_48px_rgba(65,163,255,0.18),inset_0_1px_0_rgba(255,255,255,0.25)]"
              >
                <span
                  className="absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-gradient-to-r from-[#41A3FF] to-[#E96D01] transition-transform duration-300 group-hover:scale-x-100"
                  aria-hidden="true"
                />
                <div>
                  <div className="flex items-center gap-3">
                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#41A3FF]/90 font-['Georgia',serif] lining-nums tabular-nums text-base font-semibold text-white shadow-[0_4px_14px_rgba(65,163,255,0.35)] transition-all duration-300 group-hover:scale-105 group-hover:bg-[#E96D01] group-hover:shadow-[0_0_20px_rgba(233,109,1,0.45)]">
                      {step.number}
                    </span>
                    <span
                      className="h-px flex-1 bg-gradient-to-r from-white/25 to-transparent transition-colors duration-300 group-hover:from-[#7cc4ff]/60"
                      aria-hidden="true"
                    />
                  </div>

                  <h3 className="mt-5 text-lg font-semibold leading-snug text-white transition-colors duration-300 group-hover:text-[#7cc4ff]">
                    {step.title.replace(/\n/g, ' ')}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-white/75 transition-colors duration-300 group-hover:text-white/90">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
        </section>
      ) : null}

      {/* Results Grid */}
      {results.length > 0 ? (
        <section className="w-full bg-[#F3F4F6] py-14 sm:py-20">
          <div className="section-container-80">
            <header className="mb-10 flex flex-col items-center text-center">
              <span className="section-pill">{cleanPill(resultsPill)}</span>
              <h2 className="section-heading mt-3 text-center">
                {renderHeadingParts(resultsHeadingPrefix, resultsHeadingSerif)}
              </h2>
            </header>

            <div className={`grid gap-5 ${resultsGridCols}`}>
              {results.map((r, idx) => (
                <div
                  key={`${r.label}-${idx}`}
                  className="group relative overflow-hidden rounded-2xl border border-[#dce4f0] bg-white p-6 shadow-[0_8px_24px_rgba(0,25,48,0.04)] transition-all duration-300 hover:-translate-y-1 hover:border-[#41A3FF]/45 hover:shadow-[0_16px_36px_rgba(0,25,48,0.08)]"
                >
                  <span
                    className="absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-gradient-to-r from-[#41A3FF] to-[#E96D01] transition-transform duration-300 group-hover:scale-x-100"
                    aria-hidden="true"
                  />
                  <p className="font-['Georgia',serif] lining-nums tabular-nums text-3xl font-semibold tracking-tight text-[#41A3FF] sm:text-4xl">
                    {r.value}
                  </p>
                  <p className="mt-2 text-xs font-bold uppercase tracking-[0.14em] text-[#0b1d36]">
                    {r.label}
                  </p>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#5d6478]">{r.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {/* Project Outcomes */}
      {outcomesColumns.length > 0 ? (
        <section className="w-full bg-white py-14 sm:py-20">
          <div className="section-container-80">
            <header className="mb-10 flex flex-col items-center text-center">
              <span className="section-pill">{cleanPill(outcomesPill)}</span>
              <h2 className="section-heading mt-3 text-center">
                {renderHeadingParts(outcomesHeadingPrefix, outcomesHeadingSerif)}
              </h2>
            </header>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {outcomesColumns.map((col, idx) => {
                const isBusiness = idx === 0;
                const accentHex = isBusiness ? '#E96D01' : '#41A3FF';
                const cardBg = isBusiness
                  ? 'bg-gradient-to-br from-[#fff9f5] via-white to-white hover:border-[#E96D01]/45'
                  : 'bg-gradient-to-br from-[#f4f9ff] via-white to-white hover:border-[#41A3FF]/45';
                const pillStyle = isBusiness
                  ? 'bg-[#fff1e6] text-[#E96D01]'
                  : 'bg-[#edf6ff] text-[#41A3FF]';
                const checkStyle = isBusiness
                  ? 'bg-[#E96D01]/12 text-[#E96D01] group-hover:bg-[#E96D01] group-hover:text-white'
                  : 'bg-[#41A3FF]/12 text-[#41A3FF] group-hover:bg-[#41A3FF] group-hover:text-white';

                const metaGridCols =
    metaItems.length === 1
      ? 'grid-cols-1 max-w-md mx-auto'
      : metaItems.length === 2
        ? 'grid-cols-1 sm:grid-cols-2 sm:divide-x sm:divide-y-0'
        : metaItems.length === 3
          ? 'grid-cols-1 sm:grid-cols-3 sm:divide-x sm:divide-y-0'
          : 'grid-cols-1 sm:grid-cols-2 sm:divide-x sm:divide-y-0 lg:grid-cols-4';

  const resultsGridCols =
    results.length === 1
      ? 'grid-cols-1 max-w-md mx-auto'
      : results.length === 2
        ? 'grid-cols-1 sm:grid-cols-2 max-w-3xl mx-auto'
        : results.length === 3
          ? 'grid-cols-1 sm:grid-cols-3'
          : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4';

  return (
                  <div
                    key={`${col.title}-${idx}`}
                    className={`group relative overflow-hidden rounded-3xl border border-[#dce4f0] p-7 shadow-[0_10px_28px_rgba(0,25,48,0.04)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_rgba(0,25,48,0.08)] sm:p-8 ${cardBg}`}
                  >
                    <span
                      className="absolute inset-x-0 top-0 h-1"
                      style={{ backgroundColor: accentHex }}
                      aria-hidden="true"
                    />
                    <span
                      className={`inline-flex items-center rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-[0.14em] ${pillStyle}`}
                    >
                      {col.badge}
                    </span>
                    <h3 className="mt-4 font-[var(--font-body)] text-xl font-semibold text-[#0b1d36] sm:text-2xl">
                      {col.title}
                    </h3>
                    <ul className="mt-5 space-y-3">
                      {col.points.map((point, pIdx) => (
                        <li
                          key={pIdx}
                          className="flex items-start gap-3 text-sm leading-relaxed text-[#3d4659]"
                        >
                          <span
                            className={`mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[11px] font-bold transition-colors duration-300 ${checkStyle}`}
                            aria-hidden="true"
                          >
                            ✓
                          </span>
                            <span>
                          {renderChallengePoint(point)}
                        </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      ) : null}

      {/* Key Website Highlights (when > 2 items) */}
      {highlightsSection && highlightsSection.items.length > 0 ? (
        <section className="w-full bg-white py-14 sm:py-20">
          <div className="section-container-80">
            <header className="mb-10 flex flex-col items-center text-center">
              <span className="section-pill">
                {cleanPill(highlightsSection.pill || 'KEY WEBSITE HIGHLIGHTS')}
              </span>
              <h2 className="section-heading mt-3 text-center">
                {renderHeadingParts(
                  highlightsSection.headingPrefix || '',
                  highlightsSection.headingSerif || ''
                )}
              </h2>
            </header>

            <div className={`grid gap-5 ${resultsGridCols}`}>
              {highlightsSection.items.map((item, idx) => (
                <div
                  key={`${item.title}-${idx}`}
                  className="group rounded-2xl border border-[#dce4f0] bg-[#f8fafd] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#41A3FF]/45 hover:bg-white hover:shadow-[0_16px_36px_rgba(0,25,48,0.08)]"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#edf6ff] text-[#41A3FF] transition-colors duration-300 group-hover:bg-[#41A3FF] group-hover:text-white [&>svg]:h-5 [&>svg]:w-5">
                    {renderNamedSvgIcon(undefined, idx, item.title)}
                  </div>
                  <h3 className="mt-4 text-base font-semibold text-[#0b1d36]">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#5d6478]">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {/* Key Capabilities (12-col asymmetric split) */}
      {deliverablesItems.length > 0 ? (
        <section className="w-full bg-[#F3F4F6] py-14 sm:py-20">
          <div className="section-container-80 grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <span className="section-pill">{cleanPill(deliverablesPill)}</span>
              <h2 className="section-heading mt-3">
                {renderHeadingParts(deliverablesHeadingPrefix, deliverablesHeadingSerif)}
              </h2>
              {deliverablesDescription ? (
                <p className="mt-4 text-sm leading-relaxed text-[#5d6478] sm:text-base">
                  {deliverablesDescription}
                </p>
              ) : null}
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-8">
              {deliverablesItems.map((item, idx) => (
                <div
                  key={idx}
                  className="flex items-center gap-4 rounded-2xl border border-[#dce4f0] bg-white p-5 shadow-[0_2px_10px_rgba(0,25,48,0.03)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#41A3FF]/40 hover:shadow-[0_12px_28px_rgba(0,25,48,0.07)]"
                >
                  <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#edf6ff] text-xs font-bold text-[#41A3FF]">
                    ✓
                  </span>
                  <span className="text-sm font-medium text-[#0b1d36]">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {/* About the Platform (when provided) */}
      {platformSection ? (
        <section className="w-full bg-white py-14 sm:py-20">
          <div className="section-container-80">
            <header className="mx-auto mb-12 max-w-3xl text-center">
              <span className="section-pill">{cleanPill(platformSection.pill || 'ABOUT THE PLATFORM')}</span>
              <h2 className="section-heading mt-3 text-center">
                {renderHeadingParts(
                  platformSection.headingPrefix || '',
                  platformSection.headingSerif || ''
                )}
              </h2>
              {platformSection.description ? (
                <p className="mt-4 text-[15px] leading-relaxed text-[#4c5468] sm:text-base">
                  {platformSection.description}
                </p>
              ) : null}
            </header>

            {platformSection.cards && platformSection.cards.length > 0 ? (
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {platformSection.cards.map((card, idx) => (
                  <div
                    key={`${card.title || 'plat'}-${idx}`}
                    className="group rounded-2xl border border-[#dce4f0] bg-[#f8fafd] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#41A3FF]/45 hover:bg-white hover:shadow-[0_16px_36px_rgba(0,25,48,0.08)]"
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#edf6ff] text-[#41A3FF] transition-colors duration-300 group-hover:bg-[#41A3FF] group-hover:text-white [&>svg]:h-5 [&>svg]:w-5">
                      {renderNamedSvgIcon(undefined, idx, card.title || card.description)}
                    </div>
                    {card.title ? (
                      <h3 className="mt-4 text-base font-semibold text-[#0b1d36]">{card.title}</h3>
                    ) : null}
                    <p className="mt-2 text-sm leading-relaxed text-[#5d6478]">{card.description}</p>
                  </div>
                ))}
              </div>
            ) : null}
          </div>
        </section>
      ) : null}

      {/* Platform CTA (when provided) */}
      {platformCta ? <LetsTalkSection section={platformCta} /> : null}

      <LetsTalkSection section={ctaSection} />

      <WalstarFooter footer={data.footer} siteSetting={data.siteSetting} />
    </div>
  );
}

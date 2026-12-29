'use client';

import { useEffect, useState } from 'react';
import { HeroBlock } from '@/components/common/HeroBlock';
import { LetsTalkSection } from '@/components/common/LetsTalkSection';
import { RelatedCaseStudiesSection } from '@/components/case-studies/RelatedCaseStudiesSection';
import { WalstarTopbar } from '@/components/common/WalstarBranding';
import { usePathname } from 'next/navigation';
import { ConsultationPopupModal } from '@/components/contact/ConsultationPopupModal';
import { WalstarFooter } from '@/components/layout/WalstarFooter';
import type { HeroSection, LandingPayload, SvcCtaSection } from '@/types/strapi';

export interface EditorialMetaItem {
  label: string;
  value: string;
}

export interface EditorialSolutionStep {
  number: string;
  title: string;
  description: string;
}

export interface EditorialResultItem {
  value: string;
  label: string;
  description: string;
}

export interface CaseStudyEditorialProps {
  data: LandingPayload;
  heroSection: HeroSection;
  meta: EditorialMetaItem[];
  sidebarTitle?: string;
  sidebarItems: string[];
  overviewHeading: string;
  overviewImage?: { url: string; alternativeText?: string };
  overviewParagraphs: string[];
  overviewCallout: string;
  overviewCards?: { title?: string; description: string }[];
  challengesHeading: string;
  businessChallenges: string[];
  technicalChallenges: string[];
  solutionHeading: string;
  solutionSteps: EditorialSolutionStep[];
  results?: EditorialResultItem[];
  outcomesHeading?: string;
  businessOutcomes?: string[];
  technicalOutcomes?: string[];
  highlightsSection?: {
    pill?: string;
    heading?: string;
    items: { title: string; description: string }[];
  };
  capabilitiesHeading: string;
  capabilitiesSummary: string;
  capabilitiesList: string[];
  platformSection?: {
    pill?: string;
    heading?: string;
    description?: string;
    cards?: { title?: string; description: string }[];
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

export function CaseStudyEditorialLayout({
  data,
  heroSection,
  meta,
  sidebarTitle = 'PROJECT SCOPE',
  sidebarItems,
  overviewHeading,
  overviewImage,
  overviewParagraphs,
  overviewCallout,
  overviewCards,
  challengesHeading,
  businessChallenges,
  technicalChallenges,
  solutionHeading,
  solutionSteps,
  results = [],
  outcomesHeading = 'Business Impact & Technical Outcomes',
  businessOutcomes = [],
  technicalOutcomes = [],
  highlightsSection,
  capabilitiesHeading,
  capabilitiesSummary,
  capabilitiesList,
  platformSection,
  platformCta,
  ctaSection,
}: CaseStudyEditorialProps) {
  const [activeSection, setActiveSection] = useState<string>('overview');
  const [consultOpen, setConsultOpen] = useState(false);
  const pathname = usePathname();

  const hasChallenges = businessChallenges.length > 0 || technicalChallenges.length > 0;
  const hasSolution = solutionSteps.length > 0;
  const hasResults = results.length > 0;
  const hasOutcomes = businessOutcomes.length > 0 || technicalOutcomes.length > 0;
  const hasHighlights = Boolean(highlightsSection && highlightsSection.items.length > 0);
  const hasCapabilities = capabilitiesList.length > 0 || capabilitiesSummary.trim().length > 0;
  const hasPlatform = Boolean(platformSection);

  const toTitleCase = (str: string) =>
    str
      .toLowerCase()
      .replace(/\b\w/g, (ch) => ch.toUpperCase());

  const indexItems = [
    { id: 'overview', label: 'Client Overview' },
    ...(hasChallenges ? [{ id: 'challenges', label: 'Business & Technical Challenges' }] : []),
    ...(hasSolution ? [{ id: 'solution', label: 'Solution & Technologies' }] : []),
    ...(hasResults ? [{ id: 'results', label: 'Results' }] : []),
    ...(hasOutcomes ? [{ id: 'outcomes', label: 'Project Outcomes' }] : []),
    ...(hasHighlights
      ? [{ id: 'highlights', label: toTitleCase(highlightsSection?.pill || 'Key Highlights') }]
      : []),
    ...(hasCapabilities ? [{ id: 'capabilities', label: 'Key Capabilities & Outcomes' }] : []),
    ...(hasPlatform
      ? [{ id: 'platform', label: toTitleCase(platformSection?.pill || 'About the Platform') }]
      : []),
  ];

  useEffect(() => {
    const elements = indexItems
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((entry) => entry.isIntersecting);
        if (visible?.target?.id) {
          setActiveSection(visible.target.id);
        }
      },
      { rootMargin: '-20% 0px -65% 0px', threshold: 0 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [hasChallenges, hasSolution, hasResults, hasOutcomes, hasHighlights, hasCapabilities]);

  const indexLinkClass = (id: string) =>
    `block transition-colors ${
      activeSection === id
        ? 'font-semibold text-[#E96D01]'
        : 'text-[#3d4659] hover:text-[#41A3FF]'
    }`;

  return (
    <div className="min-h-screen bg-[#F3F4F6] text-[#0b1d36]">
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

      <section className="w-full bg-[#F3F4F6] pt-10">
        <div className="section-container-80 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {meta.map((m, idx) => (
            <div
              key={idx}
              className="rounded-xl border border-[#cbd5e1] bg-white px-5 py-4 shadow-[0_2px_10px_rgba(0,25,48,0.03)]"
            >
              <p className="text-[14px] font-semibold uppercase tracking-wider text-[#41A3FF]">
                {m.label}
              </p>
              <p className="mt-1 text-[13px] font-medium text-[#0b1d36]">{m.value}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 2-Column Editorial Body */}
      <section className="w-full bg-[#F3F4F6] pt-10 pb-6">
        <div className="section-container-80 grid grid-cols-1 gap-8 md:grid-cols-12 lg:gap-10">
          {/* Left Sticky Sidebar */}
          <aside className="space-y-10 md:sticky md:top-24 md:col-span-4 md:self-start lg:col-span-3">
            <div className="rounded-2xl border border-[#cbd5e1] bg-[#f8fafd] p-5">
              <p className="text-[15px] font-bold uppercase tracking-[0.16em] text-[#41A3FF]">
                CASE STUDY INDEX
              </p>
              <ul className="mt-3 space-y-2.5 text-[14px] font-medium">
                {indexItems.map((item, idx) => (
                  <li key={item.id}>
                    <a href={`#${item.id}`} className={indexLinkClass(item.id)}>
                      {idx + 1}. {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {sidebarItems.length > 0 ? (
              <div className="rounded-2xl border border-[#cbd5e1] bg-white p-5 shadow-[0_4px_16px_rgba(0,25,48,0.03)]">
                <p className="text-[15px] font-bold uppercase tracking-[0.16em] text-[#5d6478]">
                  {sidebarTitle}
                </p>
                <ul className="mt-3 space-y-2 text-[14px] text-[#3d4659]">
                  {sidebarItems.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#E96D01]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
          </aside>

          {/* Right Main Content */}
          <div className="space-y-10 md:col-span-8 lg:col-span-9">
            {/* Overview */}
            <div id="overview">
              <span className="section-pill">CLIENT OVERVIEW</span>
              <h2 className="mt-3 font-['Urbanist',sans-serif] text-2xl font-semibold text-[#0b1d36] sm:text-3xl">
                {overviewHeading}
              </h2>
              <div className="group mt-6 [perspective:1200px]">
                <div className="overflow-hidden rounded-2xl border border-[#cbd5e1] bg-[#f8fafd] shadow-[0_12px_30px_rgba(0,25,48,0.08)] transition-all duration-500 ease-out group-hover:shadow-[0_24px_48px_rgba(0,25,48,0.16)] group-hover:[transform:rotateX(2deg)_rotateY(-2deg)_scale(1.015)]">
                  <img
                    src={overviewImage?.url || '/images/placeholder.png'}
                    alt={overviewImage?.alternativeText || overviewHeading}
                    className="h-[220px] w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105 sm:h-[280px] lg:h-[350px]"
                  />
                </div>
              </div>
              <div className="mt-4 space-y-3 text-[15px] leading-7 text-[#4c5468]">
                {overviewParagraphs.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>
              {(() => {
                const cardsToShow =
                  overviewCards && overviewCards.length > 0
                    ? overviewCards
                    : overviewCallout
                      ? [{ description: overviewCallout }]
                      : [];
                if (cardsToShow.length === 0) return null;
                return (
                  <div className="mt-6 space-y-3">
                    {cardsToShow.map((card, idx) => (
                      <div
                        key={idx}
                        className="w-full rounded-r-2xl border-l-3 border-[#41A3FF] bg-[#DDEFFF]/70 p-5 text-sm leading-relaxed text-[#3d4659] transition-colors duration-200 hover:bg-[#DDEFFF] hover:border-[#E96D01]"
                      >
                        <p>{card.description}</p>
                      </div>
                    ))}
                  </div>
                );
              })()}
            </div>

            {/* Challenges */}
            {businessChallenges.length > 0 || technicalChallenges.length > 0 ? (
              <div id="challenges" className="border-t border-[#cbd5e1] pt-10">
              <span className="section-pill">CHALLENGES</span>
              <h2 className="mt-3 font-['Urbanist',sans-serif] text-2xl font-semibold text-[#0b1d36] sm:text-3xl">
                {challengesHeading}
              </h2>

              <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
                <div className="group rounded-2xl border border-[#cbd5e1] bg-white p-6 shadow-[0_2px_10px_rgba(0,25,48,0.03)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#E96D01]/40 hover:shadow-[0_14px_30px_rgba(0,25,48,0.07)]">
                  <h3 className="border-b border-[#cbd5e1] pb-2.5 text-sm font-semibold text-[#0b1d36] transition-colors duration-300 group-hover:text-[#E96D01]">
                    Business Challenges
                  </h3>
                  <ul className="mt-4 space-y-3 text-sm text-[#4c5468]">
                    {businessChallenges.map((c, idx) => (
                      <li key={idx} className="flex items-start gap-2.5">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#E96D01]" />
                        {renderChallengePoint(c)}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="group rounded-2xl border border-[#cbd5e1] bg-white p-6 shadow-[0_2px_10px_rgba(0,25,48,0.03)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#41A3FF]/40 hover:shadow-[0_14px_30px_rgba(0,25,48,0.07)]">
                  <h3 className="border-b border-[#cbd5e1] pb-2.5 text-sm font-semibold text-[#0b1d36] transition-colors duration-300 group-hover:text-[#41A3FF]">
                    Technical Challenges
                  </h3>
                  <ul className="mt-4 space-y-3 text-sm text-[#4c5468]">
                    {technicalChallenges.map((c, idx) => (
                      <li key={idx} className="flex items-start gap-2.5">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#41A3FF]" />
                        {renderChallengePoint(c)}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              </div>
            ) : null}

            {/* Solution */}
            {solutionSteps.length > 0 ? (
              <div id="solution" className="border-t border-[#cbd5e1] pt-10">
              <span className="section-pill">SOLUTION &amp; TECHNOLOGIES</span>
              <h2 className="mt-3 font-['Urbanist',sans-serif] text-2xl font-semibold text-[#0b1d36] sm:text-3xl">
                {solutionHeading}
              </h2>

              <div className="mt-6 space-y-3">
                {solutionSteps.map((step, idx) => (
                  <div
                    key={idx}
                    className="group grid grid-cols-1 gap-3 rounded-2xl border border-[#cbd5e1] bg-white p-5 shadow-[0_2px_10px_rgba(0,25,48,0.03)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#41A3FF]/40 hover:shadow-[0_14px_30px_rgba(0,25,48,0.07)] sm:grid-cols-12 sm:items-center"
                  >
                    <div className="flex items-center gap-3 sm:col-span-5">
                      <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#edf6ff] text-xs font-bold text-[#41A3FF] transition-colors duration-300 group-hover:bg-[#41A3FF] group-hover:text-white">
                        {step.number}
                      </span>
                      <h3 className="text-sm font-semibold text-[#0b1d36] transition-colors duration-300 group-hover:text-[#41A3FF]">
                        {step.title}
                      </h3>
                    </div>
                    <p className="text-sm leading-relaxed text-[#5d6478] sm:col-span-7">
                      {step.description}
                    </p>
                  </div>
                ))}
              </div>
              </div>
            ) : null}

            {/* Results (when provided) */}
            {results.length > 0 ? (
              <div id="results" className="border-t border-[#cbd5e1] pt-10">
                <span className="section-pill">RESULTS</span>
                <h2 className="mt-3 font-['Urbanist',sans-serif] text-2xl font-semibold text-[#0b1d36] sm:text-3xl">
                  Measurable Impact &amp; Performance
                </h2>

                <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {results.map((r, idx) => (
                    <div
                      key={`${r.label}-${idx}`}
                      className="group relative overflow-hidden rounded-2xl border border-[#dce4f0] bg-[#f8fafd] p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#41A3FF]/40 hover:bg-white hover:shadow-[0_14px_30px_rgba(0,25,48,0.07)]"
                    >
                      <span
                        className="absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-gradient-to-r from-[#41A3FF] to-[#E96D01] transition-transform duration-300 group-hover:scale-x-100"
                        aria-hidden="true"
                      />
                      <p className="font-['Georgia',serif] lining-nums tabular-nums text-3xl font-semibold tracking-tight text-[#41A3FF] sm:text-4xl">
                        {r.value}
                      </p>
                      <p className="mt-1.5 text-xs font-bold uppercase tracking-[0.14em] text-[#0b1d36]">
                        {r.label}
                      </p>
                      <p className="mt-2.5 text-sm leading-relaxed text-[#5d6478]">
                        {r.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            ) : null}

            {/* Project Outcomes (when provided) */}
            {businessOutcomes.length > 0 || technicalOutcomes.length > 0 ? (
              <div id="outcomes" className="border-t border-[#cbd5e1] pt-10">
                <span className="section-pill">PROJECT OUTCOMES</span>
                <h2 className="mt-3 font-['Urbanist',sans-serif] text-2xl font-semibold text-[#0b1d36] sm:text-3xl">
                  {outcomesHeading}
                </h2>

                <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
                  <div className="group rounded-2xl border border-[#cbd5e1] bg-white p-6 shadow-[0_2px_10px_rgba(0,25,48,0.03)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#E96D01]/40 hover:shadow-[0_14px_30px_rgba(0,25,48,0.07)]">
                    <h3 className="border-b border-[#cbd5e1] pb-2.5 text-sm font-semibold text-[#0b1d36] transition-colors duration-300 group-hover:text-[#E96D01]">
                      Business Impact
                    </h3>
                    <ul className="mt-4 space-y-3 text-sm text-[#4c5468]">
                      {businessOutcomes.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-2.5">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#E96D01]" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="group rounded-2xl border border-[#cbd5e1] bg-white p-6 shadow-[0_2px_10px_rgba(0,25,48,0.03)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#41A3FF]/40 hover:shadow-[0_14px_30px_rgba(0,25,48,0.07)]">
                    <h3 className="border-b border-[#cbd5e1] pb-2.5 text-sm font-semibold text-[#0b1d36] transition-colors duration-300 group-hover:text-[#41A3FF]">
                      Technical Outcomes
                    </h3>
                    <ul className="mt-4 space-y-3 text-sm text-[#4c5468]">
                      {technicalOutcomes.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-2.5">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#41A3FF]" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ) : null}

            {/* Key Website Highlights (when provided) */}
            {highlightsSection && highlightsSection.items.length > 0 ? (
              <div id="highlights" className="border-t border-[#cbd5e1] pt-10">
                <span className="section-pill">
                  {highlightsSection.pill || 'KEY WEBSITE HIGHLIGHTS'}
                </span>
                {highlightsSection.heading ? (
                  <h2 className="mt-3 font-['Urbanist',sans-serif] text-2xl font-semibold text-[#0b1d36] sm:text-3xl">
                    {highlightsSection.heading}
                  </h2>
                ) : null}

                <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {highlightsSection.items.map((item, idx) => (
                    <div
                      key={`${item.title}-${idx}`}
                      className="rounded-2xl border border-[#cbd5e1] bg-white p-5 shadow-[0_2px_10px_rgba(0,25,48,0.03)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#41A3FF]/40 hover:shadow-[0_14px_30px_rgba(0,25,48,0.07)]"
                    >
                      <h3 className="text-sm font-semibold text-[#0b1d36]">{item.title}</h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#5d6478]">
                        {item.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            ) : null}

            {/* Key Capabilities */}
            {capabilitiesList.length > 0 || capabilitiesSummary.trim().length > 0 ? (
              <div id="capabilities" className="border-t border-[#cbd5e1] pt-10">
                <span className="section-pill">KEY CAPABILITIES</span>
                {capabilitiesHeading ? (
                  <h2 className="mt-3 font-['Urbanist',sans-serif] text-2xl font-semibold text-[#0b1d36] sm:text-3xl">
                    {capabilitiesHeading}
                  </h2>
                ) : null}

                {capabilitiesSummary.trim().length > 0 ? (
                  <div className="mt-6 rounded-2xl bg-[#edf6ff] p-6 sm:p-8">
                    <p className="text-sm leading-relaxed text-[#3d4659] sm:text-[15px]">
                      {capabilitiesSummary}
                    </p>
                  </div>
                ) : null}

                {capabilitiesList.length > 0 ? (
                  <div className="mt-6 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                    {capabilitiesList.map((cap, idx) => (
                      <div
                        key={idx}
                        className="flex items-center gap-3 rounded-xl border border-[#cbd5e1] bg-white px-4 py-3 text-sm font-medium text-[#0b1d36]"
                      >
                        <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#edf6ff] text-xs font-bold text-[#41A3FF]">
                          ✓
                        </span>
                        <span>{cap}</span>
                      </div>
                    ))}
                  </div>
                ) : null}
              </div>
            ) : null}
            {/* About the Platform (inside scrollable column) */}
            {platformSection ? (
              <div id="platform" className="border-t border-[#cbd5e1] pt-10">
                <span className="section-pill">{platformSection.pill || 'ABOUT THE PLATFORM'}</span>
                {platformSection.heading ? (
                  <h2 className="mt-3 font-['Urbanist',sans-serif] text-2xl font-semibold text-[#0b1d36] sm:text-3xl">
                    {platformSection.heading}
                  </h2>
                ) : null}
                {platformSection.description ? (
                  <p className="mt-3 font-['Poppins',system-ui,sans-serif] text-[15px] font-normal leading-[28px] text-[#4c5468]">
                    {platformSection.description}
                  </p>
                ) : null}
                {platformSection.cards && platformSection.cards.length > 0 ? (
                  <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                    {platformSection.cards.map((card, idx) => (
                      <div
                        key={`${card.title || 'plat'}-${idx}`}
                        className="rounded-2xl border border-[#cbd5e1] bg-white p-5 shadow-[0_2px_10px_rgba(0,25,48,0.03)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#41A3FF]/40 hover:shadow-[0_12px_28px_rgba(0,25,48,0.07)]"
                      >
                        {card.title ? (
                          <h3 className="text-sm font-semibold text-[#0b1d36]">{card.title}</h3>
                        ) : null}
                        <p className="mt-2 text-xs leading-relaxed text-[#5d6478]">
                          {card.description}
                        </p>
                      </div>
                    ))}
                  </div>
                ) : null}
              </div>
            ) : null}
          </div>
        </div>
      </section>

      <RelatedCaseStudiesSection caseStudies={data.caseStudies} />

      <LetsTalkSection
        section={{
          ...(platformCta ?? ctaSection),
          btn1Label: 'Get free consultation',
          btn1Href: '/contact',
          btn2Label: undefined,
          btn2Href: undefined,
        }}
        onBtn1Click={() => setConsultOpen(true)}
      />

      <WalstarFooter
        footer={data.footer}
        siteSetting={data.siteSetting}
        onCtaClick={() => setConsultOpen(true)}
      />
      <ConsultationPopupModal
        isOpen={consultOpen}
        onClose={() => setConsultOpen(false)}
        source={`case-study-${(pathname || '').replace(/^\/+|\/+$/g, '').split('/').pop() || 'detail'}`}
      />
    </div>
  );
}

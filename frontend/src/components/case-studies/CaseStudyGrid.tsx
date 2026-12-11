'use client';

import Link from 'next/link';
import { useEffect, useMemo, useRef, useState } from 'react';

import { renderHeadingParts } from '@/components/common/SectionPrimitives';
import { getStrapiMediaUrl } from '@/lib/strapi';
import type { CaseStudyItem } from '@/types/strapi';

export interface CaseStudyGridEntry {
  slug: string;
  title: string;
  category: string;
  imageUrl?: string;
}

/** Filter tabs shown in the reference design. Any extra category found in the data is appended automatically. */
export const DEFAULT_CASE_STUDY_FILTERS = [
  'Framer',
  'Mobile App Development',
  'SEO & Marketing',
  'Shopify',
  'UX/UI',
  'Webflow',
  'WordPress',
];

/** Fallback data (21 case studies) used when Strapi returns nothing. */
export const DEFAULT_CASE_STUDY_GRID_ITEMS: CaseStudyGridEntry[] = [
  { slug: 'rapid-recovery-clinic', title: 'Rapid Recovery Clinic', category: 'SEO & Marketing' },
  { slug: 'steadfast-golf', title: 'Steadfast Golf', category: 'SEO & Marketing' },
  { slug: 'terra-bella-flowers', title: 'Terra Bella Flowers', category: 'SEO & Marketing' },
  { slug: 'mirai-clinical-organic-growth', title: 'Mirai Clinical Organic Growth', category: 'SEO & Marketing' },
  { slug: 'jockey-australia-e-commerce-website-revamp-mothers-day-campaign', title: 'Jockey', category: 'Shopify' },
  { slug: 'building-a-high-conversion-patient-financing-website-for-ophthalmology', title: 'Patient Capital', category: 'WordPress' },
  { slug: 'fred-ai-ai-strategy-automation-website', title: 'Fred.Ai', category: 'Framer' },
  { slug: 'building-a-high-converting-shopify-store-for-a-fast-growing-wellness-brand', title: 'AlcoEaze', category: 'Shopify' },
  { slug: 'elevating-a-premium-activewear-brand-through-modern-e-commerce-experiences', title: 'NAMA', category: 'Shopify' },
  { slug: 'building-a-luxury-shopify-experience-for-a-global-fashion-brand', title: 'Ever by X', category: 'Shopify' },
  { slug: 'building-a-premium-e-commerce-experience-for-a-modern-wellness-brand', title: 'AGE Defy', category: 'Shopify' },
  { slug: 'building-a-premium-brand-presence-for-a-global-creative-agency', title: 'Macwell', category: 'WordPress' },
  { slug: 'itinerary-insiders-travel-planning-itinerary-website', title: 'Itinerary Insiders', category: 'UX/UI' },
  { slug: 'onhand-solution-business-digitalization-website', title: 'Onhand Solution', category: 'Webflow' },
  { slug: 'building-a-modern-e-commerce-experience-for-modular-storage-solutions', title: 'Ezyrack', category: 'Shopify' },
  { slug: 'siro-strategic-growth-advisory-website', title: 'SIRO', category: 'Framer' },
  { slug: 'ai-fitness-coaching-platform-transforming-personal-training-with-smart-technology', title: 'AI Fitness Coaching Platform', category: 'Mobile App Development' },
  { slug: 'fast-website-delivery-building-online-presence-for-family-business', title: 'Konduskar Kia', category: 'WordPress' },
  { slug: 'top-tutors-connect', title: 'Top Tutors For Us', category: 'UX/UI' },
  { slug: 'ecostravel-blog-website', title: 'EcosTravel', category: 'WordPress' },
  { slug: 'roverdent', title: 'RoverDent', category: 'Webflow' },
];

const ALL = 'All';

const normalize = (value: string) => value.trim().toLowerCase();

/** A category may be a single label ("SHOPIFY") or bullet-separated ("SEO • Local SEO"). */
const matchesFilter = (category: string, filter: string) => {
  if (filter === ALL) return true;
  const f = normalize(filter);
  return category
    .split(/[•,|]/)
    .map(normalize)
    .some((part) => part === f);
};

/** Windowed page list, e.g. [1, '…', 4, 5, 6, '…', 12]. For ≤ 7 pages every page is shown. */
function buildPageList(current: number, total: number): (number | '…')[] {
  if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1);
  const pages = new Set<number>([1, total, current - 1, current, current + 1]);
  const sorted = [...pages].filter((p) => p >= 1 && p <= total).sort((a, b) => a - b);
  const out: (number | '…')[] = [];
  sorted.forEach((p, i) => {
    if (i > 0 && p - sorted[i - 1] > 1) out.push('…');
    out.push(p);
  });
  return out;
}

function ArrowRight({ className = '' }: { className?: string }) {
  return (
    <svg
      className={className}
      width="28"
      height="28"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M4 12h16M14 6l6 6-6 6" />
    </svg>
  );
}

export function CaseStudyGrid({
  caseStudies,
  strapiImages,
  pill = 'CASE STUDY',
  headingPrefix = 'Turning Ideas Into ',
  headingSerif = 'Impact',
  filters = DEFAULT_CASE_STUDY_FILTERS,
  pageSize = 9,
}: {
  caseStudies?: CaseStudyItem[];
  strapiImages?: Record<string, string>;
  pill?: string;
  headingPrefix?: string;
  headingSerif?: string;
  filters?: string[];
  /** Cards per page. 9 = 3 columns × 3 rows as in the reference. */
  pageSize?: number;
}) {
  const items: CaseStudyGridEntry[] = useMemo(
    () =>
      caseStudies && caseStudies.length > 0
        ? caseStudies.map((cs) => ({
            slug: cs.slug,
            title: cs.title,
            category: cs.category || '',
            imageUrl: getStrapiMediaUrl(cs.coverImage?.url) || undefined,
          }))
        : DEFAULT_CASE_STUDY_GRID_ITEMS,
    [caseStudies],
  );

  // Reference tabs + any category present in the data that isn't already a tab.
  const tabs = useMemo(() => {
    const seen = new Set(filters.map(normalize));
    const extra: string[] = [];
    items.forEach((item) => {
      item.category
        .split(/[•,|]/)
        .map((c) => c.trim())
        .filter(Boolean)
        .forEach((c) => {
          if (!seen.has(normalize(c))) {
            seen.add(normalize(c));
            extra.push(c);
          }
        });
    });
    return [ALL, ...filters, ...extra];
  }, [filters, items]);

  const [activeTab, setActiveTab] = useState<string>(ALL);
  const [page, setPage] = useState(1);
  const gridTopRef = useRef<HTMLDivElement>(null);
  const isFirstRender = useRef(true);

  const filtered = useMemo(
    () => items.filter((item) => matchesFilter(item.category, activeTab)),
    [items, activeTab],
  );

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const currentPage = Math.min(page, totalPages);
  const visible = filtered.slice((currentPage - 1) * pageSize, currentPage * pageSize);
  const pageList = buildPageList(currentPage, totalPages);

  // Bring the grid back into view when the page changes (skip the initial mount).
  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    gridTopRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, [currentPage, activeTab]);

  const selectTab = (tab: string) => {
    setActiveTab(tab);
    setPage(1);
  };

  return (
    <section className="w-full bg-white py-10 sm:py-16">
      <div className="section-container-80">
        <header className="mb-8 flex flex-col items-center text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-[#f5f6f8] px-5 py-2.5 text-[13px] font-medium uppercase tracking-[0.12em] text-[#0b1d36] shadow-[0_2px_8px_rgba(0,25,48,0.06)]">
            <span className="h-2 w-2 rounded-full bg-[#0a66d6]" aria-hidden="true" />
            {pill}
          </span>
          <h2 className="section-heading mt-3 text-center">
            {renderHeadingParts(headingPrefix, headingSerif)}
          </h2>
        </header>

        {/* Filter tabs */}
        <div
          role="tablist"
          aria-label="Filter case studies by category"
          className="mb-8 flex flex-wrap items-center justify-center gap-3 lg:justify-between"
        >
          {tabs.map((tab) => {
            const active = tab === activeTab;
            return (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => selectTab(tab)}
                className={`rounded-full border px-5 py-2.5 font-['Poppins',sans-serif] text-[14px] font-medium uppercase leading-none transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0073DE] sm:px-7 sm:py-3.5 ${
                  active
                    ? 'border-[#143B5F] bg-[#143B5F] text-[#9ECCF7]'
                    : 'border-[#0073DE] bg-transparent text-[#0073DE] hover:bg-[#143B5F] hover:text-[#9ECCF7]'
                }`}
              >
                {tab}
              </button>
            );
          })}
        </div>

        {/* Grid */}
        <div ref={gridTopRef} className="scroll-mt-24">
          {visible.length > 0 ? (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {visible.map((item, idx) => (
                <Link
                  key={`${item.slug}-${idx}`}
                  href={`/case-studies/${item.slug}`}
                  className="group flex flex-col rounded-[18px] bg-white p-5 shadow-[0_4px_20px_rgba(0,25,48,0.08)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_14px_32px_rgba(0,25,48,0.16)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0a66d6] motion-reduce:transform-none"
                >
                  <div className="relative aspect-[2/1] w-full overflow-hidden rounded-[16px] bg-[#edf6ff]">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={strapiImages?.[item.slug] || item.imageUrl || '/images/placeholder.png'}
                      alt={item.title}
                      loading="lazy"
                      className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105 motion-reduce:transform-none"
                    />
                  </div>

                  <div className="mt-6 flex items-end justify-between gap-4 px-1 pb-1">
                    <div className="min-w-0">
                      {item.category ? (
                        <p className="mb-1.5 text-[14px] font-normal uppercase leading-tight text-[#0a66d6]">
                          {item.category}
                        </p>
                      ) : null}
                      <h3 className="m-0 font-[var(--font-body)] text-sm font-medium leading-[1.25] text-[#0b1d36] sm:text-xl">
                        {item.title}
                      </h3>
                    </div>
                    <ArrowRight className="mb-1 shrink-0 text-[#e96d00] transition-transform duration-300 ease-out group-hover:-rotate-45 group-hover:translate-x-0.5 motion-reduce:transform-none" />
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <p className="py-16 text-center text-[16px] text-[#5d6478]">
              No case studies in this category yet. Pick another category to keep browsing.
            </p>
          )}
        </div>

        {/* Pagination */}
        {totalPages > 1 ? (
          <nav aria-label="Case study pages" className="mt-12 flex items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => setPage(Math.max(1, currentPage - 1))}
              disabled={currentPage === 1}
              aria-label="Previous page"
              className={`grid h-10 w-10 place-items-center rounded-full transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e96d00] ${
                currentPage === 1
                  ? 'cursor-not-allowed bg-[#d9d9d9] text-[#6b7280] opacity-70'
                  : 'bg-[#e96d00] text-white hover:bg-[#d15f00]'
              }`}
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M15 19l-7-7 7-7" />
              </svg>
            </button>

            <span className="text-[15px] font-medium tabular-nums text-[#6b7280]">
              <span className="text-[#0b1d36]">{currentPage}</span>/{totalPages}
            </span>

            <button
              type="button"
              onClick={() => setPage(Math.min(totalPages, currentPage + 1))}
              disabled={currentPage === totalPages}
              aria-label="Next page"
              className={`grid h-10 w-10 place-items-center rounded-full transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e96d00] ${
                currentPage === totalPages
                  ? 'cursor-not-allowed bg-[#d9d9d9] text-[#6b7280] opacity-70'
                  : 'bg-[#e96d00] text-white hover:bg-[#d15f00]'
              }`}
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </nav>
        ) : null}
      </div>
    </section>
  );
}
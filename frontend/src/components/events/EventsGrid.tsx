'use client';

import { useMemo, useState } from 'react';
import { WalstarButton } from '@/components/common/WalstarButton';
import { toEventGridEntries } from './events-data';

export type EventCategory = 'Past Events' | 'Upcoming Events';

export interface EventGridEntry {
  slug: string;
  href: string;
  title: string;
  category: EventCategory;
  description?: string;
  date?: string;
  time?: string;
  imageUrl?: string;
}

export const DEFAULT_EVENT_FILTERS: EventCategory[] = [
  'Past Events',
  'Upcoming Events',
];

export const DEFAULT_EVENT_GRID_ITEMS: EventGridEntry[] = toEventGridEntries();

const ALL = 'All';

const normalize = (value: string) => value.trim().toLowerCase();

export function EventsGrid({
  events = DEFAULT_EVENT_GRID_ITEMS,
  filters = DEFAULT_EVENT_FILTERS,
  pageSize = 9,
}: {
  events?: EventGridEntry[];
  filters?: string[];
  pageSize?: number;
}) {
  const tabs = useMemo(() => {
    const seen = new Set(filters.map(normalize));
    const extra: string[] = [];
    events.forEach((item) => {
      const clean = item.category.trim();
      if (clean && !seen.has(normalize(clean))) {
        seen.add(normalize(clean));
        extra.push(clean);
      }
    });
    return [ALL, ...filters, ...extra];
  }, [events, filters]);

  const [activeTab, setActiveTab] = useState<string>(ALL);
  const [page, setPage] = useState(1);

  const filtered = useMemo(
    () =>
      activeTab === ALL
        ? events
        : events.filter((e) => normalize(e.category) === normalize(activeTab)),
    [events, activeTab]
  );

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const currentPage = Math.min(page, totalPages);
  const visible = filtered.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  );

  const selectTab = (tab: string) => {
    setActiveTab(tab);
    setPage(1);
  };

  return (
    <section className="w-full bg-[#F3F4F6] py-6 sm:py-10">
      <div className="section-container-80">
        {/* Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter events by category"
          className="mb-14 flex flex-wrap items-center justify-center gap-3"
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
                className={`rounded-full border px-6 py-2.5 font-['Poppins',sans-serif] text-[14px] font-normal uppercase leading-none tracking-normal transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0073DE] ${
                  active
                    ? 'border-[#143B5F] bg-[#143B5F] text-white'
                    : 'border-[#0073DE] bg-[#F3F4F6] text-[#0073DE] hover:bg-[#143B5F] hover:text-white'
                }`}
              >
                {tab}
              </button>
            );
          })}
        </div>

        {/* Events Grid */}
        {visible.length === 0 ? (
          <div className="rounded-2xl border border-[#E5E7EB] bg-[#F9FAFB] px-6 py-12 text-center text-sm text-[#6B7280]">
            No events found in this category.
          </div>
        ) : (
          <div
            className={`grid grid-cols-1 gap-6 ${
              visible.length === 1
                ? 'mx-auto max-w-md'
                : visible.length === 2
                  ? 'mx-auto max-w-4xl sm:grid-cols-2'
                  : 'sm:grid-cols-2 lg:grid-cols-3'
            }`}
          >
            {visible.map((item) => (
              <article
                key={item.slug}
                className="flex min-h-[460px] flex-col rounded-2xl border border-[#E5E7EB] bg-white p-4 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
              >
                <div className="aspect-[16/10] w-full overflow-hidden rounded-xl bg-[#F3F4F6]">
                  <img
                    src={item.imageUrl || '/images/contact-hero-building.jpg'}
                    alt={item.title}
                    className="h-full w-full object-contain"
                  />
                </div>

                {(item.date || item.time) && (
                  <div className="mt-4 flex flex-wrap items-center gap-2">
                    {item.date ? (
                      <span className="rounded-full bg-[#E5EFF8] px-3 py-1 text-xs font-medium text-[#1E3A5F]">
                        {item.date}
                      </span>
                    ) : null}
                    {item.time ? (
                      <span className="rounded-full bg-[#E5EFF8] px-3 py-1 text-xs font-medium text-[#1E3A5F]">
                        {item.time}
                      </span>
                    ) : null}
                  </div>
                )}

                <h3 className="mt-3 text-base font-bold leading-snug text-[#111827]">
                  {item.title}
                </h3>

                {item.description ? (
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-[#4B5563]">
                    {item.description}
                  </p>
                ) : (
                  <div className="flex-1" />
                )}

                <div className="my-4 border-t border-[#DBEAFE]" />

                <div>
                  <WalstarButton href={item.href} variant="blue">
                    Explore More
                  </WalstarButton>
                </div>
              </article>
            ))}
          </div>
        )}

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="mt-10 flex items-center justify-center gap-2">
            {Array.from({ length: totalPages }, (_, idx) => idx + 1).map((num) => (
              <button
                key={num}
                type="button"
                onClick={() => setPage(num)}
                className={`h-9 w-9 rounded-md text-sm font-medium transition ${
                  num === currentPage
                    ? 'bg-[#0A76E8] text-white'
                    : 'bg-[#F3F4F6] text-[#374151] hover:bg-[#E5E7EB]'
                }`}
              >
                {num}
              </button>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

'use client';

import Link from 'next/link';
import { useMemo, useState } from 'react';

import { renderHeadingParts } from '@/components/common/SectionPrimitives';

export interface BlogGridEntry {
  slug: string;
  href: string;
  title: string;
  category: string;
  excerpt?: string;
  readTime?: string;
  publishedAt?: string;
  imageUrl?: string;
}

export const DEFAULT_BLOG_FILTERS = [
  'Mobile App Development',
  'Web Design',
  'Digital Strategy',
];

export const DEFAULT_BLOG_GRID_ITEMS: BlogGridEntry[] = [
  {
    slug: 'mobile-app-development-services-transforming-ideas-into-powerful-digital-solutions',
    href: '/mobile-app-development-services-transforming-ideas-into-powerful-digital-solutions',
    title:
      'Mobile App Development Services: Transforming Ideas Into Powerful Digital Solutions',
    category: 'Mobile App Development',
    excerpt:
      'How modern mobile applications help brands connect directly with users, increase accessibility, and create long-term growth opportunities.',
    readTime: '8 min read',
    publishedAt: 'December 2026',
    imageUrl:
      'https://walstartechnologies.com/wp-content/uploads/2026/03/digital-marketing-1.png',
  },
  {
    slug: 'why-home-builders-architects-need-professional-web-design-2',
    href: '/why-home-builders-architects-need-professional-web-design-2',
    title: 'Why Home Builders & Architects Need Professional Web Design',
    category: 'Web Design',
    excerpt:
      'Explore the real challenges faced by construction professionals and how purpose-built web design helps them stand out and scale digitally.',
    readTime: '7 min read',
    publishedAt: 'December 2026',
    imageUrl:
      'https://walstartechnologies.com/wp-content/uploads/2026/03/digital-marketing-1.png',
  },
  {
    slug: 'digital-transformation-for-growing-businesses',
    href: '/contact',
    title: 'How Purpose-Built Digital Platforms Accelerate Business Growth',
    category: 'Digital Strategy',
    excerpt:
      'Discover how combining fast web engineering, clear UX, and AI-powered lead qualification turns visitors into long-term clients.',
    readTime: '5 min read',
    publishedAt: 'December 2026',
    imageUrl: '/images/contact-hero-building.jpg',
  },
];

const ALL = 'All';

const normalize = (value: string) => value.trim().toLowerCase();

export function BlogsGrid({
  blogs = DEFAULT_BLOG_GRID_ITEMS,
  pill = 'BLOGS',
  headingPrefix = 'Insights & ',
  headingSerif = 'Articles',
  filters = DEFAULT_BLOG_FILTERS,
  pageSize = 9,
}: {
  blogs?: BlogGridEntry[];
  pill?: string;
  headingPrefix?: string;
  headingSerif?: string;
  filters?: string[];
  pageSize?: number;
}) {
  const tabs = useMemo(() => {
    const seen = new Set(filters.map(normalize));
    const extra: string[] = [];
    blogs.forEach((item) => {
      const clean = item.category.trim();
      if (clean && !seen.has(normalize(clean))) {
        seen.add(normalize(clean));
        extra.push(clean);
      }
    });
    return [ALL, ...filters, ...extra];
  }, [blogs, filters]);

  const [activeTab, setActiveTab] = useState<string>(ALL);
  const [page, setPage] = useState(1);

  const filtered = useMemo(
    () =>
      activeTab === ALL
        ? blogs
        : blogs.filter((b) => normalize(b.category) === normalize(activeTab)),
    [blogs, activeTab]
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
        <header className="mb-8 flex flex-col items-center text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2 text-[12px] font-medium uppercase tracking-[0.12em] text-[#0b1d36] shadow-[0_2px_8px_rgba(0,25,48,0.06)]">
            <span
              className="h-2 w-2 rounded-full bg-[#0a66d6]"
              aria-hidden="true"
            />
            {pill}
          </span>
          <h2 className="section-heading mt-3 text-center">
            {renderHeadingParts(headingPrefix, headingSerif)}
          </h2>
        </header>

        {/* Filter tabs */}
        <div
          role="tablist"
          aria-label="Filter blogs by category"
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

        {/* Grid */}
        {visible.length > 0 ? (
          <div className="grid grid-cols-1 gap-x-5 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
            {visible.map((item, idx) => (
              <Link
                key={`${item.slug}-${idx}`}
                href={item.href}
                className="group flex flex-col focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0a66d6]"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[10px] bg-[#edf6ff]">
                  {item.category ? (
                    <span className="absolute left-4 top-5 z-10 rounded-full bg-[#5BB0FF] px-4 py-1.5 text-[12px] font-medium uppercase leading-none text-white">
                      {item.category}
                    </span>
                  ) : null}
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={item.imageUrl || '/images/placeholder.png'}
                    alt={item.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105 motion-reduce:transform-none"
                  />
                </div>

                <div className="mt-4 flex items-center gap-2 text-xs text-[#64748b]">
                  {item.publishedAt ? <span>{item.publishedAt}</span> : null}
                  {item.publishedAt && item.readTime ? (
                    <span aria-hidden="true">·</span>
                  ) : null}
                  {item.readTime ? <span>{item.readTime}</span> : null}
                </div>

                <h3 className="m-0 mt-2 font-[var(--font-body)] text-[20px] font-medium leading-snug text-[#0b1d36] transition-colors duration-200 group-hover:text-[#0073DE]">
                  {item.title}
                </h3>

                {item.excerpt ? (
                  <p className="mt-2 line-clamp-2 text-[14px] leading-relaxed text-[#5d6478]">
                    {item.excerpt}
                  </p>
                ) : null}
              </Link>
            ))}
          </div>
        ) : (
          <p className="py-16 text-center text-[16px] text-[#5d6478]">
            No articles in this category yet.
          </p>
        )}
      </div>
    </section>
  );
}

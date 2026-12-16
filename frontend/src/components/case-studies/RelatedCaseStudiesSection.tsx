'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

import { getStrapiMediaUrl } from '@/lib/strapi';
import type { CaseStudyItem } from '@/types/strapi';

import { DEFAULT_CASE_STUDY_GRID_ITEMS } from './CaseStudyGrid';

export function RelatedCaseStudiesSection({
  currentSlug,
  currentCategory,
  caseStudies,
}: {
  currentSlug?: string;
  currentCategory?: string;
  caseStudies?: CaseStudyItem[];
}) {
  const strapiImageBySlug = new Map<string, string>();
  for (const cs of caseStudies ?? []) {
    const url = getStrapiMediaUrl(cs.coverImage?.url);
    if (cs.slug && url) strapiImageBySlug.set(cs.slug, url);
  }
  const pathname = usePathname();
  const slugFromPath = pathname?.split('/').filter(Boolean).pop() || '';
  const activeSlug = currentSlug || slugFromPath;

  const currentItem = DEFAULT_CASE_STUDY_GRID_ITEMS.find((item) => item.slug === activeSlug);
  const targetCategory = (currentCategory || currentItem?.category || '').trim();
  const targetKey = targetCategory.toLowerCase();

  const others = DEFAULT_CASE_STUDY_GRID_ITEMS.filter((item) => item.slug !== activeSlug);
  const sameCategory = targetKey
    ? others.filter((item) => item.category.trim().toLowerCase() === targetKey)
    : [];

  const related = [
    ...sameCategory,
    ...others.filter((item) => !sameCategory.includes(item)),
  ].slice(0, 3);

  const [open, setOpen] = useState(0);

  if (related.length === 0) return null;

  return (
    <section className="border-t border-[#e2e8f0] bg-[#f4f7fb] py-12 lg:py-14">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <h2 className="font-['Georgia',serif] text-2xl font-normal text-[#0b1d36] sm:text-3xl">
            Related case studies
          </h2>
          <Link
            href="/case-studies"
            className="self-start text-sm font-medium text-[#0073DE] underline decoration-[#0073DE]/30 underline-offset-4 transition-colors hover:decoration-[#0073DE] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0073DE] sm:self-auto"
          >
            View all case studies
          </Link>
        </div>

        <div
          className="mt-7 flex flex-col gap-3 lg:h-[19rem] lg:flex-row"
          onMouseLeave={() => setOpen(0)}
        >
          {related.map((item, i) => {
            const isOpen = open === i;
            return (
              <Link
                key={item.slug}
                href={`/case-studies/${item.slug}`}
                onMouseEnter={() => setOpen(i)}
                onFocus={() => setOpen(i)}
                aria-label={`${item.title}, read case study`}
                style={{ ['--grow' as string]: isOpen ? 2.6 : 1 }}
                className="group relative isolate flex min-h-[14rem] min-w-0 flex-col justify-end overflow-hidden rounded-xl bg-[#143B5F] outline-none transition-[flex-grow] duration-500 ease-out focus-visible:ring-2 focus-visible:ring-[#0073DE] focus-visible:ring-offset-2 focus-visible:ring-offset-[#f4f7fb] motion-reduce:transition-none lg:min-h-0 lg:basis-0 lg:[flex-grow:var(--grow)]"
              >
                <img
                  src={
                    strapiImageBySlug.get(item.slug) ||
                    item.imageUrl ||
                    '/images/placeholder.png'
                  }
                  alt=""
                  loading="lazy"
                  className={`absolute inset-0 -z-20 h-full w-full object-cover transition-opacity duration-500 motion-reduce:transition-none ${
                    isOpen ? 'lg:opacity-100' : 'lg:opacity-70'
                  }`}
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 -z-10 bg-gradient-to-t from-[#071324]/95 via-[#071324]/70 to-[#071324]/25"
                />

                {/* collapsed: vertical title (desktop) */}
                <div
                  aria-hidden="true"
                  className={`absolute inset-0 hidden items-end p-5 transition-opacity duration-300 lg:flex ${
                    isOpen ? 'pointer-events-none opacity-0' : 'opacity-100 delay-150'
                  }`}
                >
                  <span
                    className="max-h-[14rem] overflow-hidden text-ellipsis whitespace-nowrap font-['Georgia',serif] text-base text-white/90"
                    style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}
                  >
                    {item.title}
                  </span>
                </div>

                {/* open: details (always visible on mobile) */}
                <div
                  className={`relative flex flex-col gap-2 p-5 transition-opacity duration-300 motion-reduce:transition-none lg:min-w-[19rem] ${
                    isOpen ? 'opacity-100 lg:delay-200' : 'lg:pointer-events-none lg:opacity-0'
                  }`}
                >
                  <p className="text-xs text-white/70">
                    {item.category}
                    {item.industry ? ` · ${item.industry}` : ''}
                  </p>
                  <h3 className="max-w-[26ch] font-['Georgia',serif] text-xl font-normal leading-snug text-white">
                    {item.title}
                  </h3>
                  <span className="mt-1 text-sm font-medium text-white underline decoration-white/40 underline-offset-4 transition-colors group-hover:decoration-white">
                    Read case study
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
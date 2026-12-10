import Image from 'next/image';
import { cleanPill, renderHeadingParts } from '@/components/common/SectionPrimitives';
import { WalstarButton } from '@/components/common/WalstarButton';

export interface CaseStudyHighlightMetric {
  value: string;
  label: string;
}

export interface CaseStudyMetaItem {
  label: string; // e.g. "Industry", "Region", "Services", "Engagement"
  value: string; // e.g. "SEO • Local SEO • GMB • Blog Writing"
}

const metaCols: Record<number, string> = {
  1: 'grid-cols-1',
  2: 'grid-cols-1 sm:grid-cols-2',
  3: 'grid-cols-1 sm:grid-cols-3',
  4: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4',
};

function getHost(url?: string) {
  if (!url) return '';
  try {
    return new URL(url).hostname.replace(/^www\./, '');
  } catch {
    return url;
  }
}

function ArrowUpRight() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
      <path
        d="M4 10l6-6M5 4h5v5"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
      <path
        d="M2.5 6.2l2.2 2.2 4.8-4.9"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function CaseStudyOverviewSplit({
  pill = 'CASE STUDY',
  headingPrefix,
  headingSerif,
  headingSuffix = '',
  subtitle,
  description,
  category,
  ctaLabel = 'Discuss a Similar Project',
  ctaHref = '#footer-consultation',
  websiteUrl,
  websiteLabel = 'Visit Live Site',
  backHref = '/case-studies',
  backLabel = 'All Case Studies',
  imageUrl,
  imageAlt = '',
  meta = [],
  metrics = [],
  highlights = [],
}: {
  pill?: string;
  headingPrefix: string;
  headingSerif: string;
  headingSuffix?: string;
  /** Short tagline shown under the heading, e.g. "Local Growth Campaign" */
  subtitle?: string;
  description: string;
  /** e.g. "SEO & Marketing", "Shopify", "WordPress" */
  category?: string;
  ctaLabel?: string;
  ctaHref?: string;
  /** Client / product live URL */
  websiteUrl?: string;
  websiteLabel?: string;
  backHref?: string;
  backLabel?: string;
  /** Optional preview shown in a browser frame below the intro */
  imageUrl?: string;
  imageAlt?: string;
  meta?: CaseStudyMetaItem[];
  metrics?: CaseStudyHighlightMetric[];
  /** Short key points / pillars, e.g. "Verified & Transparent Services" */
  highlights?: string[];
}) {
  const shownMeta = meta.slice(0, 4);
  const shownMetrics = metrics.slice(0, 4);
  const shownHighlights = highlights.slice(0, 4);
  const host = getHost(websiteUrl);

  return (
    <section className="relative w-full overflow-hidden bg-[#f5f6f8] pb-16 pt-10 sm:pb-24 sm:pt-14">
      {/* Decorative background */}
      <div
        className="pointer-events-none absolute left-1/2 top-0 h-[420px] w-[820px] -translate-x-1/2 rounded-full bg-[#41A3FF]/10 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 opacity-40 [background-image:radial-gradient(#cfd9ea_1px,transparent_1px)] [background-size:24px_24px] [mask-image:radial-gradient(ellipse_at_top,black,transparent_65%)]"
        aria-hidden="true"
      />

      <div className="section-container-80 relative">
        
        {/* Centered intro */}
        <div className="mx-auto mt-8 max-w-4xl text-center">
          <div className="flex flex-wrap items-center justify-center gap-2.5">
            <span className="section-pill">{cleanPill(pill)}</span>
            {category ? (
              <span className="rounded-full border border-[#41A3FF]/20 bg-[#41A3FF]/5 px-3 py-1 text-xs font-semibold text-[#41A3FF]">
                {category}
              </span>
            ) : null}
          </div>

          <h1 className="section-heading mt-5">
            {renderHeadingParts(headingPrefix, headingSerif, headingSuffix)}
          </h1>

          {subtitle ? (
            <p className="mx-auto mt-4 max-w-2xl text-lg font-semibold leading-snug text-[#0b1d36] sm:text-xl">
              {subtitle}
            </p>
          ) : null}

          <p className="mx-auto mt-5 max-w-3xl text-[15px] leading-7 text-[#4c5468] sm:text-lg sm:leading-8">
            {description}
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-4">
            <WalstarButton variant="orange" href={ctaHref}>
              {ctaLabel}
            </WalstarButton>
            {websiteUrl ? (
              <a
                href={websiteUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-1.5 text-sm font-semibold text-[#0b1d36] transition-colors hover:text-[#41A3FF]"
              >
                {websiteLabel}
                <span className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5">
                  <ArrowUpRight />
                </span>
              </a>
            ) : null}
          </div>
        </div>

        {/* Project stats (Industry / Region / Services / Engagement) */}
        {shownMeta.length > 0 ? (
          <div className={`mt-12 grid gap-4 sm:mt-16 ${metaCols[shownMeta.length]}`}>
            {shownMeta.map((item, idx) => (
              <div
                key={`${item.label}-${idx}`}
                className="rounded-xl border border-[#e3e8f2] bg-white px-5 py-4 shadow-[0_2px_10px_rgba(0,25,48,0.03)]"
              >
                <p className="text-xs font-semibold uppercase tracking-wider text-[#41A3FF]">
                  {item.label}
                </p>
                <p className="mt-1 text-base font-medium text-[#001930]">{item.value}</p>
              </div>
            ))}
          </div>
        ) : null}

        {/* Metrics */}
        {shownMetrics.length > 0 ? (
          <dl className="mt-10 flex flex-wrap items-start justify-center gap-x-0 gap-y-8 sm:mt-12">
            {shownMetrics.map((m, idx) => (
              <div
                key={`${m.label}-${idx}`}
                className="min-w-[160px] flex-1 basis-1/2 px-6 text-center sm:basis-0 sm:border-l sm:border-[#dce4f0] sm:first:border-l-0"
              >
                <dd className="font-['Georgia',serif] lining-nums tabular-nums text-4xl font-semibold leading-none tracking-tight text-[#41A3FF] sm:text-5xl">
                  {m.value}
                </dd>
                <dt className="mt-3 text-sm font-medium text-[#5d6478]">{m.label}</dt>
              </div>
            ))}
          </dl>
        ) : null}

        {/* Highlights */}
        {shownHighlights.length > 0 ? (
          <ul className="mt-10 flex flex-wrap justify-center gap-3">
            {shownHighlights.map((h) => (
              <li
                key={h}
                className="inline-flex items-center gap-2.5 rounded-full border border-[#dce4f0] bg-white py-2 pl-2.5 pr-5 text-sm font-medium text-[#0b1d36] shadow-sm"
              >
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#41A3FF]/10 text-[#41A3FF]">
                  <CheckIcon />
                </span>
                {h}
              </li>
            ))}
          </ul>
        ) : null}

        {/* Optional browser-frame preview */}
        {imageUrl ? (
          <div className="mx-auto mt-10 max-w-2xl overflow-hidden rounded-2xl border border-[#dce4f0] bg-white shadow-[0_24px_54px_rgba(0,25,48,0.1)] sm:mt-12">
            <div className="flex items-center gap-3 border-b border-[#e3e8f2] bg-[#f9fbfe] px-4 py-3">
              <div className="flex gap-1.5" aria-hidden="true">
                <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
              </div>
              {host ? (
                <div className="mx-auto max-w-xs flex-1 truncate rounded-md border border-[#e3e8f2] bg-white px-3 py-1 text-center text-xs text-[#8a93a8]">
                  {host}
                </div>
              ) : null}
              <div className="hidden w-12 sm:block" aria-hidden="true" />
            </div>
            <div className="relative aspect-[16/8] w-full bg-[#0b1d36]">
              <Image
                src={imageUrl}
                alt={imageAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 1024px"
                className="object-cover object-top"
              />
            </div>
          </div>
        ) : null}
      </div>
    </section>
  );
}
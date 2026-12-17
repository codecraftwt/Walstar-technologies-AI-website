'use client';

import { useEffect, useState } from 'react';
import { WalstarHeaderNav } from '@/components/common/WalstarBranding';
import type { NavbarData, ProductItem, ServiceItem, SiteSetting } from '@/types/strapi';

export interface IndustryHeroProps {
  siteSetting: SiteSetting | null;
  navbar?: NavbarData | null;
  services?: ServiceItem[];
  products?: ProductItem[];
  currentPath: string;
  badge: string;
  title: string;
  description: string;
  backgroundImage: string;
  primaryCtaLabel: string;
  primaryCtaHref: string;
  secondaryCtaLabel?: string;
  secondaryCtaHref?: string;
  highlights?: string[];
}

export function IndustryHero({
  siteSetting,
  navbar,
  services,
  products,
  currentPath,
  badge,
  title,
  description,
  backgroundImage,
  primaryCtaLabel,
  primaryCtaHref,
  secondaryCtaLabel,
  secondaryCtaHref,
  highlights = [],
}: IndustryHeroProps) {
  // Only used to give the fixed navbar a solid background once the page scrolls
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      {siteSetting && (
        <div
          className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
            scrolled ? 'bg-[var(--color-navy)]/95 shadow-lg backdrop-blur' : 'bg-transparent'
          }`}
        >
          <WalstarHeaderNav
            navbar={navbar}
            siteSetting={siteSetting}
            currentPath={currentPath}
            services={services}
            products={products}
          />
        </div>
      )}

      <section className="sticky top-0 z-0 flex min-h-[85vh] w-full items-center overflow-hidden bg-[var(--color-navy)] text-white">
        {/* Static background image (no parallax / zoom) */}
        <div aria-hidden className="pointer-events-none absolute inset-0">
          <img
            src={backgroundImage}
            alt=""
            className="h-full w-full object-cover object-center"
          />
        </div>

        {/* Dark gradient overlay */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'linear-gradient(105deg, rgba(0, 26, 51, 0.92) 0%, rgba(0, 26, 51, 0.72) 52%, rgba(0, 26, 51, 0.38) 100%)',
          }}
        />

        {/* Content */}
        <div className="relative z-10 mx-auto w-[90%] max-w-[1120px] pt-24 pb-14 md:pt-28 md:pb-16">
          <div className="max-w-[680px]">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-white backdrop-blur-sm">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-orange)]" />
              {badge}
            </span>

            <h1 className="mt-4 font-[var(--font-heading)] text-[clamp(2rem,4vw,3.25rem)] font-bold leading-[1.1] tracking-[-0.02em] text-white">
              {title}
            </h1>

            <p className="mt-4 max-w-[54ch] text-[clamp(0.9rem,1.05vw,1.05rem)] leading-[1.6] text-white/85">
              {description}
            </p>

            {highlights.length > 0 && (
              <div className="mt-5 flex flex-wrap gap-2">
                {highlights.map((item) => (
                  <span
                    key={item}
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[0.78rem] font-medium text-white backdrop-blur-sm"
                  >
                    <span className="font-bold text-[var(--color-orange)]">
                      <svg className="h-3 w-3" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    </span>
                    {item}
                  </span>
                ))}
              </div>
            )}

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href={primaryCtaHref}
                className="inline-flex items-center justify-center rounded-full bg-[var(--color-orange)] px-6 py-3 text-[13px] font-semibold text-white shadow-lg transition hover:-translate-y-0.5 hover:bg-[var(--color-orange-hover)]"
              >
                {primaryCtaLabel}
              </a>

              {secondaryCtaLabel && secondaryCtaHref && (
                <a
                  href={secondaryCtaHref}
                  className="inline-flex items-center justify-center rounded-full border border-white/30 bg-white/10 px-6 py-3 text-[13px] font-semibold text-white backdrop-blur-sm transition hover:border-white hover:bg-white/20"
                >
                  {secondaryCtaLabel}
                </a>
              )}
            </div>
          </div>
        </div>

        {/* Bottom scroll indicator */}
        <a
          href="#about"
          aria-label="Scroll to explore"
          className="absolute bottom-5 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-1.5 text-[10px] font-medium uppercase tracking-[0.2em] text-white/75 transition hover:text-white"
        >
          <span>Scroll</span>
          <span className="h-6 w-[1px] bg-gradient-to-b from-white to-transparent" />
        </a>
      </section>
    </>
  );
}
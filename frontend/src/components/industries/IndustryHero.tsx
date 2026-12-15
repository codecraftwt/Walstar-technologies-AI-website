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
  const [smoothY, setSmoothY] = useState(0);

  useEffect(() => {
    let targetY = window.scrollY;
    let currentY = targetY;
    let rafId = 0;

    const onScroll = () => {
      targetY = window.scrollY;
    };

    const tick = () => {
      currentY += (targetY - currentY) * 0.1;
      if (Math.abs(targetY - currentY) > 0.1) {
        setSmoothY(currentY);
      } else if (currentY !== targetY) {
        currentY = targetY;
        setSmoothY(currentY);
      }
      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    rafId = requestAnimationFrame(tick);
    return () => {
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(rafId);
    };
  }, []);

  const progress = Math.min(smoothY / 600, 1);
  const parallaxOffset = smoothY * 0.28;
  const bgScale = 1.04 + progress * 0.12;
  const contentTranslateY = smoothY * 0.14;
  const contentRotateX = progress * 6;
  const contentOpacity = Math.max(0, 1 - progress * 0.85);

  return (
    <>
      {siteSetting && (
        <div className="absolute inset-x-0 top-0 z-50">
          <WalstarHeaderNav
            navbar={navbar}
            siteSetting={siteSetting}
            currentPath={currentPath}
            services={services}
            products={products}
          />
        </div>
      )}

      <section
        className="sticky top-0 z-0 flex min-h-screen w-full items-center overflow-hidden bg-[var(--color-navy)] text-white"
        style={{ perspective: '1200px' }}
      >
        {/* Full-bleed background image with smooth 3D scroll parallax & zoom */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 will-change-transform"
          style={{
            transform: `translate3d(0, ${parallaxOffset}px, 0) scale(${bgScale})`,
          }}
        >
          <img
            src={backgroundImage}
            alt=""
            className="h-full w-full object-cover object-center"
          />
        </div>

        {/* Classy editorial dark gradient overlay */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'linear-gradient(105deg, rgba(0, 26, 51, 0.92) 0%, rgba(0, 26, 51, 0.72) 52%, rgba(0, 26, 51, 0.38) 100%)',
          }}
        />

        {/* Content with smooth 3D depth on scroll */}
        <div
          className="relative z-10 mx-auto w-[90%] max-w-[1440px] pt-28 pb-20 will-change-transform md:pt-32 md:pb-28"
          style={{
            transform: `translate3d(0, ${contentTranslateY}px, 0) rotateX(${contentRotateX}deg)`,
            opacity: contentOpacity,
            transformStyle: 'preserve-3d',
          }}
        >
          <div className="max-w-[780px]">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-white backdrop-blur-sm">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-orange)]" />
              {badge}
            </span>

            <h1 className="mt-5 font-[var(--font-heading)] text-[clamp(2.5rem,5.2vw,4.6rem)] font-bold leading-[1.06] tracking-[-0.025em] text-white">
              {title}
            </h1>

            <p className="mt-6 max-w-[54ch] text-[clamp(1rem,1.25vw,1.2rem)] leading-[1.65] text-white/85">
              {description}
            </p>

            {highlights.length > 0 && (
              <div className="mt-7 flex flex-wrap gap-2.5">
                {highlights.map((item) => (
                  <span
                    key={item}
                    className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-[0.85rem] font-medium text-white backdrop-blur-sm"
                  >
                    <span className="font-bold text-[var(--color-orange)]">
                      <svg className="h-3.5 w-3.5" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    </span>
                    {item}
                  </span>
                ))}
              </div>
            )}

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <a
                href={primaryCtaHref}
                className="inline-flex items-center justify-center rounded-full bg-[var(--color-orange)] px-8 py-4 text-[0.95rem] font-semibold text-white shadow-lg transition hover:-translate-y-0.5 hover:bg-[var(--color-orange-hover)]"
              >
                {primaryCtaLabel}
              </a>

              {secondaryCtaLabel && secondaryCtaHref && (
                <a
                  href={secondaryCtaHref}
                  className="inline-flex items-center justify-center rounded-full border border-white/30 bg-white/10 px-8 py-4 text-[0.95rem] font-semibold text-white backdrop-blur-sm transition hover:border-white hover:bg-white/20"
                >
                  {secondaryCtaLabel}
                </a>
              )}
            </div>
          </div>
        </div>

        {/* Lodisna-inspired bottom scroll indicator */}
        <a
          href="#about"
          aria-label="Scroll to explore"
          className="absolute bottom-8 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2 text-xs font-medium uppercase tracking-[0.2em] text-white/75 transition hover:text-white"
        >
          <span>Scroll</span>
          <span className="h-8 w-[1px] bg-gradient-to-b from-white to-transparent" />
        </a>
      </section>
    </>
  );
}

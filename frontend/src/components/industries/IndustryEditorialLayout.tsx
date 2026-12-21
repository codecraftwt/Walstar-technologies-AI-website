'use client';

import { useEffect, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import Link from 'next/link';
import { HeroBlock } from '@/components/common/HeroBlock';
import { WalstarTopbar } from '@/components/common/WalstarBranding';
import { WalstarFooter } from '@/components/layout/WalstarFooter';
import type {
  FooterData,
  HeroSection,
  NavbarData,
  ProductItem,
  ServiceItem,
  SiteSetting,
} from '@/types/strapi';

/* =====================================================================
 * TYPES
 * ===================================================================== */

export type IndustryIconName = 'layout' | 'bag' | 'shield' | 'boxes';

export interface IndustryScreenContent {
  currentPath: string;
  hero: {
    chip: string;
    headlinePrefix: string;
    headlineSerif: string;
    headlineSuffix: string;
    description: string;
    primaryCtaLabel: string;
    secondaryCtaLabel: string;
    backgroundImageUrl: string;
    backgroundImageAlt: string;
  };
  heroPoints: string[];
  stats: { index: string; value: string; unit: string; label: string }[];
  capabilities: {
    pill: string;
    headingPrefix: string;
    headingAccent: string;
    intro: string;
    items: { index: string; title: string; desc: string; icon: IndustryIconName }[];
  };
  challenges: {
    pill: string;
    headingPrefix: string;
    headingAccent: string;
    intro: string;
    items: { num: string; tag: string; problem: string; solution: string }[];
  };
  portfolio: {
    pill: string;
    headingPrefix: string;
    headingAccent: string;
    intro: string;
    items: {
      index: string;
      title: string;
      subtitle: string;
      platform: string;
      image: string;
    }[];
  };
  workflow: {
    pill: string;
    headingPrefix: string;
    headingAccent: string;
    intro: string;
    steps: { step: string; phase: string; title: string; desc: string }[];
  };
  packages: {
    pill: string;
    headingPrefix: string;
    headingAccent: string;
    intro: string;
    items: {
      tier: string;
      name: string;
      price: string;
      unit: string;
      sub: string;
      popular: boolean;
      cta: string;
      features: { label: string; included: boolean }[];
    }[];
  };
  faqs: {
    pill: string;
    headingPrefix: string;
    headingAccent: string;
    intro: string;
    sidebarTitle: string;
    sidebarDesc: string;
    sidebarCta: string;
    items: { q: string; a: string }[];
  };
  cta: {
    pill: string;
    headingPrefix: string;
    headingAccent: string;
    description: string;
    primaryLabel: string;
    secondaryLabel: string;
  };
}

/* =====================================================================
 * ICONS
 * ===================================================================== */

function ArrowIcon({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path
        d="M4.167 10h11.666m0 0-5-5m5 5-5 5"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ArrowUpRightIcon({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path
        d="M6 14 14 6m0 0H7.5M14 6v6.5"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function CheckIcon({ className = 'w-3.5 h-3.5' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d="m3.5 8.5 3 3 6-6.5"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function CrossIcon({ className = 'w-3.5 h-3.5' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d="m4.5 4.5 7 7m0-7-7 7"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
    </svg>
  );
}

function CapabilityIcon({ name }: { name: IndustryIconName }) {
  const cls = 'h-5 w-5';
  switch (name) {
    case 'layout':
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect x="3" y="4" width="18" height="16" rx="2.5" stroke="currentColor" strokeWidth="1.75" />
          <path d="M3 9.5h18M9 9.5V20" stroke="currentColor" strokeWidth="1.75" />
        </svg>
      );
    case 'bag':
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M6 8h12l1 12H5L6 8Z"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinejoin="round"
          />
          <path
            d="M9 8V6a3 3 0 0 1 6 0v2"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
          />
        </svg>
      );
    case 'shield':
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M12 3 4.5 6.2v5.4c0 4.6 3.2 8.7 7.5 9.9 4.3-1.2 7.5-5.3 7.5-9.9V6.2L12 3Z"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinejoin="round"
          />
          <path
            d="m9 12 2 2 4-4"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'boxes':
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect x="3.5" y="3.5" width="7" height="7" rx="1.5" stroke="currentColor" strokeWidth="1.75" />
          <rect x="13.5" y="3.5" width="7" height="7" rx="1.5" stroke="currentColor" strokeWidth="1.75" />
          <rect x="3.5" y="13.5" width="7" height="7" rx="1.5" stroke="currentColor" strokeWidth="1.75" />
          <path d="M13.5 17h7M17 13.5v7" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
        </svg>
      );
  }
}

/* =====================================================================
 * REUSABLE BUILDING BLOCKS
 * ===================================================================== */

function cx(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(' ');
}

const WRAP = 'section-container-80';

function Pill({ children, dark = false }: { children: ReactNode; dark?: boolean }) {
  return (
    <span
      className={cx(
        'section-pill',
        dark && '!border-white/20 !bg-white/10 !text-white/90'
      )}
    >
      {children}
    </span>
  );
}

function Accent({ children, dark = false }: { children: ReactNode; dark?: boolean }) {
  return (
    <em
      className={cx(
        'font-[family-name:var(--font-accent)] font-normal italic',
        dark ? 'text-[#7cc0ff]' : 'text-[var(--color-brand-blue)]'
      )}
    >
      {children}
    </em>
  );
}

function SectionHeading({
  pill,
  title,
  intro,
  center = false,
  dark = false,
}: {
  pill: string;
  title: ReactNode;
  intro?: string;
  center?: boolean;
  dark?: boolean;
}) {
  return (
    <div className={cx(center ? 'mx-auto max-w-[680px] text-center' : 'max-w-[680px]')}>
      <Pill dark={dark}>{pill}</Pill>
      <h2 className={cx('section-heading mt-4', dark && '!text-white')}>{title}</h2>
      {intro && (
        <p
          className={cx(
            'section-description mt-4',
            center && 'mx-auto max-w-[56ch]',
            dark && '!text-[var(--color-text-on-dark)]'
          )}
        >
          {intro}
        </p>
      )}
    </div>
  );
}

/* =====================================================================
 * LAYOUT COMPONENT
 * ===================================================================== */

export function IndustryEditorialLayout({
  content,
  siteSetting,
  navbar,
  services,
  products,
  footer,
  heroSection,
}: {
  content: IndustryScreenContent;
  siteSetting: SiteSetting | null;
  navbar?: NavbarData | null;
  services?: ServiceItem[] | null;
  products?: ProductItem[] | null;
  footer?: FooterData | null;
  heroSection?: HeroSection | null;
}) {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [portfolioProgress, setPortfolioProgress] = useState(0);
  const [portfolioTranslate, setPortfolioTranslate] = useState(0);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [activeStep, setActiveStep] = useState<number>(0);

  const portfolioSectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let rafId = 0;

    const updateScroll = () => {
      const y = window.scrollY;
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(maxScroll > 0 ? Math.min(100, (y / maxScroll) * 100) : 0);

      if (window.innerWidth >= 768 && portfolioSectionRef.current && trackRef.current) {
        const rect = portfolioSectionRef.current.getBoundingClientRect();
        const scrollable = portfolioSectionRef.current.offsetHeight - window.innerHeight;
        if (scrollable > 0) {
          const p = Math.min(1, Math.max(0, -rect.top / scrollable));
          const maxTranslate = Math.max(0, trackRef.current.scrollWidth - window.innerWidth + 80);
          setPortfolioProgress(p * 100);
          setPortfolioTranslate(-p * maxTranslate);
        }
      } else {
        setPortfolioTranslate(0);
      }
    };

    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(updateScroll);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    updateScroll();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  const activeProject = Math.min(
    content.portfolio.items.length,
    Math.floor((portfolioProgress / 100) * content.portfolio.items.length) + 1
  );

  return (
    <div className="min-h-screen bg-[var(--color-page-bg)] font-[family-name:var(--font-body)] text-[var(--color-ink)] antialiased selection:bg-[var(--color-brand-blue)]/15 selection:text-[var(--color-navy)]">
      <div
        aria-hidden="true"
        className="fixed left-0 top-0 z-50 h-[2px] bg-gradient-to-r from-[var(--color-brand-blue)] via-[var(--color-brand-blue)] to-[var(--color-orange)] transition-[width] duration-75"
        style={{ width: `${scrollProgress}%` }}
      />

      <WalstarTopbar siteSetting={siteSetting ?? ({} as SiteSetting)} />

      <HeroBlock
        section={
          heroSection
            ? {
                ...heroSection,
                variant: heroSection.variant ?? 'compact',
                backgroundImage: heroSection.backgroundImage ?? {
                  id: 0,
                  url: content.hero.backgroundImageUrl,
                  alternativeText: content.hero.backgroundImageAlt,
                },
              }
            : {
                id: 0,
                __component: 'sections.hero',
                variant: 'compact',
                chip: content.hero.chip,
                headlinePrefix: content.hero.headlinePrefix,
                headlineSerif: content.hero.headlineSerif,
                headlineSuffix: content.hero.headlineSuffix,
                description: content.hero.description,
                primaryCtaLabel: content.hero.primaryCtaLabel,
                primaryCtaHref: '#contact',
                secondaryCtaLabel: content.hero.secondaryCtaLabel,
                secondaryCtaHref: '#work',
                backgroundImage: {
                  id: 0,
                  url: content.hero.backgroundImageUrl,
                  alternativeText: content.hero.backgroundImageAlt,
                },
              }
        }
        navbar={navbar ?? undefined}
        siteSetting={siteSetting ?? ({} as SiteSetting)}
        includeNavbar={true}
        currentPath={content.currentPath}
        pageType="service"
        services={services ?? undefined}
        products={products ?? undefined}
      />

      <main>
        {/* ============================ HERO HIGHLIGHTS & SHOWCASE ============================ */}
        <section className="relative overflow-hidden bg-gradient-to-b from-white via-[#f7faff] to-[var(--color-page-bg)] pb-20 pt-14 md:pb-24 md:pt-16">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 left-1/2 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(46,143,234,0.10),transparent)] blur-2xl"
          />

          <div className={cx(WRAP, 'relative')}>
            <ul
              aria-label="Key website features"
              className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4"
            >
              {content.heroPoints.map((point) => (
                <li
                  key={point}
                  className="flex items-center gap-3 rounded-2xl border border-[var(--color-navy)]/10 bg-white px-5 py-4 text-[0.95rem] font-medium text-[var(--color-navy)] shadow-[0_12px_28px_-20px_rgba(0,26,51,0.18)]"
                >
                  <span className="grid h-6 w-6 flex-none place-items-center rounded-full bg-[var(--color-brand-blue)]/10 text-[var(--color-brand-blue)]">
                    <CheckIcon className="h-3.5 w-3.5" />
                  </span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            <dl className="mt-10 grid grid-cols-2 gap-x-8 gap-y-10 border-t border-[var(--color-navy)]/10 pt-10 lg:grid-cols-4">
              {content.stats.map((s) => (
                <div
                  key={s.label}
                  className="group relative flex flex-col justify-between border-l border-[var(--color-navy)]/10 pl-5 first:border-l-0 first:pl-0 sm:pl-6"
                >
                  <dt className="text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-[var(--color-muted)]">
                    {s.index} — Metric
                  </dt>
                  <dd className="mt-4 flex items-baseline gap-2">
                    <span className="font-[family-name:var(--font-heading)] text-[clamp(2rem,3.6vw,2.75rem)] font-semibold leading-none tracking-[-0.04em] text-[var(--color-navy)] tabular-nums">
                      {s.value}
                    </span>
                    <span className="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--color-brand-blue)]">
                      {s.unit}
                    </span>
                  </dd>
                  <p className="mt-2.5 text-[0.88rem] leading-snug text-[var(--color-body-text)]">
                    {s.label}
                  </p>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* ============================ CAPABILITIES ============================ */}
        <section className="border-t border-[var(--color-navy)]/10 bg-[#f3f4f6] py-[var(--section-py)]">
          <div className={WRAP}>
            <SectionHeading
              pill={content.capabilities.pill}
              title={
                <>
                  {content.capabilities.headingPrefix}{' '}
                  <Accent>{content.capabilities.headingAccent}</Accent>
                </>
              }
              intro={content.capabilities.intro}
            />

            <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {content.capabilities.items.map((c) => (
                <article
                  key={c.title}
                  className="group relative flex flex-col justify-between rounded-[24px] border border-[var(--color-navy)]/10 bg-[var(--color-page-bg)] p-7 transition duration-300 hover:-translate-y-1 hover:border-[var(--color-brand-blue)]/40 hover:bg-white hover:shadow-[0_24px_48px_-28px_rgba(0,26,51,0.22)] motion-reduce:transform-none"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="grid h-12 w-12 place-items-center rounded-2xl border border-[var(--color-brand-blue)]/20 bg-white text-[var(--color-brand-blue)] shadow-xs transition duration-300 group-hover:border-[var(--color-brand-blue)] group-hover:bg-[var(--color-brand-blue)] group-hover:text-white">
                        <CapabilityIcon name={c.icon} />
                      </span>
                      <span className="font-[family-name:var(--font-heading)] text-xs font-semibold tracking-[0.14em] text-[var(--color-muted)] tabular-nums">
                        {c.index}
                      </span>
                    </div>

                    <h3 className="mt-7 font-[family-name:var(--font-heading)] text-[1.14rem] font-semibold tracking-[-0.015em] text-[var(--color-navy)]">
                      {c.title}
                    </h3>
                    <p className="mt-2.5 text-[0.92rem] leading-relaxed text-[var(--color-body-text)]">
                      {c.desc}
                    </p>
                  </div>

                  <div className="mt-6 h-[2px] w-8 rounded-full bg-[var(--color-navy)]/15 transition-all duration-300 group-hover:w-14 group-hover:bg-[var(--color-brand-blue)]" />
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ============================ CHALLENGES & SOLUTIONS ============================ */}
        <section className="relative overflow-hidden bg-[var(--color-navy)] py-[var(--section-py)] text-white">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 left-1/2 h-[420px] w-[960px] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(46,143,234,0.22),transparent)] blur-3xl"
          />

          <div className={cx(WRAP, 'relative')}>
            <div className="flex flex-wrap items-end justify-between gap-8">
              <SectionHeading
                dark
                pill={content.challenges.pill}
                title={
                  <>
                    {content.challenges.headingPrefix}{' '}
                    <Accent dark>{content.challenges.headingAccent}</Accent>
                  </>
                }
                intro={content.challenges.intro}
              />
              <span className="hidden font-[family-name:var(--font-heading)] text-xs font-medium uppercase tracking-[0.18em] text-white/45 lg:inline">
                Diagnostic → Resolution
              </span>
            </div>

            <div className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-3">
              {content.challenges.items.map((item) => (
                <article
                  key={item.num}
                  className="group relative flex flex-col justify-between overflow-hidden rounded-[26px] border border-white/[0.1] bg-white/[0.03] p-8 backdrop-blur-md transition duration-500 hover:-translate-y-1 hover:border-[#7cc0ff]/40 hover:bg-white/[0.06] motion-reduce:transform-none"
                >
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-[#7cc0ff]/70 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                  />

                  <div>
                    <div className="flex items-center justify-between text-xs uppercase tracking-[0.16em]">
                      <span className="font-semibold text-[#7cc0ff]">{item.tag}</span>
                      <span className="font-[family-name:var(--font-heading)] text-white/40 tabular-nums">
                        {item.num}
                      </span>
                    </div>

                    <div className="mt-7">
                      <p className="text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-white/45">
                        The Friction
                      </p>
                      <h3 className="mt-2 font-[family-name:var(--font-heading)] text-[1.22rem] font-semibold leading-snug text-white">
                        {item.problem}
                      </h3>
                    </div>
                  </div>

                  <div className="mt-8 border-t border-white/10 pt-6">
                    <p className="flex items-center gap-2 text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-[#7cc0ff]">
                      <span className="grid h-4 w-4 place-items-center rounded-full bg-[#7cc0ff]/15 text-[#7cc0ff]">
                        <CheckIcon className="h-2.5 w-2.5" />
                      </span>
                      Our Resolution
                    </p>
                    <p className="mt-2.5 text-[0.94rem] leading-relaxed text-[var(--color-text-on-dark)]">
                      {item.solution}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ======================= PORTFOLIO (Curated Scroll Exhibition) ======================= */}
        <section
          id="work"
          ref={portfolioSectionRef}
          aria-label="Portfolio"
          className="relative bg-[#f3f4f6] py-20 md:h-[260vh] md:py-0"
        >
          <div className="md:sticky md:top-0 md:flex md:h-screen md:flex-col md:justify-center md:overflow-hidden">
            <div className={cx(WRAP, 'mb-10 flex flex-wrap items-end justify-between gap-6')}>
              <SectionHeading
                pill={content.portfolio.pill}
                title={
                  <>
                    {content.portfolio.headingPrefix}{' '}
                    <Accent>{content.portfolio.headingAccent}</Accent>
                  </>
                }
                intro={content.portfolio.intro}
              />

              <div className="hidden items-baseline gap-2 border-b border-[var(--color-navy)]/15 pb-2 font-[family-name:var(--font-heading)] tabular-nums md:flex">
                <span className="text-3xl font-semibold tracking-[-0.03em] text-[var(--color-navy)]">
                  {String(activeProject).padStart(2, '0')}
                </span>
                <span className="text-sm text-[var(--color-muted)]">
                  / {String(content.portfolio.items.length).padStart(2, '0')}
                </span>
              </div>
            </div>

            <div
              ref={trackRef}
              className="flex snap-x snap-mandatory gap-7 overflow-x-auto px-[5%] pb-4 md:overflow-visible md:pb-0 md:pl-[max(10%,calc((100vw-96rem)/2))] md:will-change-transform"
              style={{ transform: `translateX(${portfolioTranslate}px)` }}
            >
              {content.portfolio.items.map((item) => (
                <figure
                  key={item.title}
                  className="group m-0 w-[min(520px,84vw)] shrink-0 snap-start"
                >
                  <div className="overflow-hidden rounded-[24px] border border-[var(--color-navy)]/10 bg-white p-3 shadow-[0_28px_60px_-36px_rgba(0,26,51,0.26)] transition duration-500 group-hover:-translate-y-1.5 group-hover:border-[var(--color-brand-blue)]/35 group-hover:shadow-[0_38px_72px_-32px_rgba(0,26,51,0.36)] motion-reduce:transform-none">
                    <div className="flex items-center justify-between px-2 pb-2.5 pt-0.5 text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-[var(--color-muted)]">
                      <span className="tabular-nums">Plate {item.index}</span>
                      <span>{item.platform}</span>
                    </div>

                    <div className="relative h-[260px] overflow-hidden rounded-[16px] bg-[var(--color-navy)] sm:h-[280px]">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={item.image}
                        alt={item.title}
                        loading="lazy"
                        className="h-full w-full object-cover object-top transition duration-700 ease-out group-hover:scale-[1.04] motion-reduce:transform-none"
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[var(--color-navy)]/35 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                      />
                    </div>
                  </div>

                  <figcaption className="mt-5 flex items-center justify-between gap-4 px-2">
                    <div>
                      <h3 className="m-0 font-[family-name:var(--font-heading)] text-[1.25rem] font-semibold tracking-[-0.02em] text-[var(--color-navy)]">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-sm text-[var(--color-body-text)]">{item.subtitle}</p>
                    </div>
                    <a
                      href="#contact"
                      aria-label={`Inquire about a project similar to ${item.title}`}
                      className="grid h-11 w-11 flex-none place-items-center rounded-full border border-[var(--color-navy)]/15 bg-white text-[var(--color-navy)] transition duration-300 group-hover:border-[var(--color-navy)] group-hover:bg-[var(--color-navy)] group-hover:text-white"
                    >
                      <ArrowUpRightIcon className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </a>
                  </figcaption>
                </figure>
              ))}
            </div>

            <div className={cx(WRAP, 'mt-10 hidden md:block')}>
              <div className="flex items-center gap-4">
                <span className="text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-[var(--color-muted)]">
                  Scroll to explore
                </span>
                <div className="h-[2px] flex-1 overflow-hidden rounded-full bg-[var(--color-navy)]/10">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-[var(--color-brand-blue)] to-[var(--color-navy)] transition-[width] duration-75"
                    style={{ width: `${Math.max(8, portfolioProgress)}%` }}
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ============================ WORKFLOW ============================ */}
        <section className="border-t border-[var(--color-navy)]/10 bg-[var(--color-page-bg)] py-[var(--section-py)]">
          <div className={WRAP}>
            <SectionHeading
              center
              pill={content.workflow.pill}
              title={
                <>
                  {content.workflow.headingPrefix}{' '}
                  <Accent>{content.workflow.headingAccent}</Accent>
                </>
              }
              intro={content.workflow.intro}
            />

            <ol className="mt-16 grid grid-cols-1 overflow-hidden rounded-[28px] border border-[var(--color-navy)]/10 bg-white shadow-[0_28px_64px_-42px_rgba(0,26,51,0.22)] md:grid-cols-4 md:divide-x md:divide-[var(--color-navy)]/10 max-md:divide-y max-md:divide-[var(--color-navy)]/10">
              {content.workflow.steps.map((w, i) => {
                const isActive = activeStep === i;
                return (
                  <li
                    key={w.step}
                    onMouseEnter={() => setActiveStep(i)}
                    onFocus={() => setActiveStep(i)}
                    className={cx(
                      'group relative flex flex-col justify-between p-8 transition-colors duration-300 lg:p-9',
                      isActive ? 'bg-[#f6faff]' : 'bg-white hover:bg-[#f9fbff]'
                    )}
                  >
                    <span
                      aria-hidden="true"
                      className={cx(
                        'absolute inset-x-0 top-0 h-[3px] transition-all duration-300',
                        isActive
                          ? i === content.workflow.steps.length - 1
                            ? 'bg-[var(--color-orange)]'
                            : 'bg-[var(--color-brand-blue)]'
                          : 'bg-transparent'
                      )}
                    />

                    <div>
                      <div className="flex items-center justify-between">
                        <span
                          className={cx(
                            'text-[0.68rem] font-semibold uppercase tracking-[0.16em] transition-colors',
                            isActive ? 'text-[var(--color-brand-blue)]' : 'text-[var(--color-muted)]'
                          )}
                        >
                          {w.phase}
                        </span>
                        <span
                          className={cx(
                            'font-[family-name:var(--font-heading)] text-[2.2rem] font-semibold leading-none tracking-[-0.04em] tabular-nums transition-colors duration-300',
                            isActive ? 'text-[var(--color-navy)]' : 'text-[var(--color-navy)]/20'
                          )}
                        >
                          {w.step}
                        </span>
                      </div>

                      <h3 className="mt-10 font-[family-name:var(--font-heading)] text-[1.12rem] font-semibold leading-snug text-[var(--color-navy)]">
                        {w.title}
                      </h3>
                      <p className="mt-3 text-[0.9rem] leading-relaxed text-[var(--color-body-text)]">
                        {w.desc}
                      </p>
                    </div>

                    <div className="mt-8 flex items-center gap-2 text-[0.72rem] font-semibold uppercase tracking-[0.14em] text-[var(--color-muted)]">
                      <span
                        className={cx(
                          'h-1.5 w-1.5 rounded-full transition-colors',
                          isActive
                            ? i === content.workflow.steps.length - 1
                              ? 'bg-[var(--color-orange)]'
                              : 'bg-[var(--color-brand-blue)]'
                            : 'bg-[var(--color-navy)]/20'
                        )}
                      />
                      <span>Stage {w.step} of 04</span>
                    </div>
                  </li>
                );
              })}
            </ol>
          </div>
        </section>

        {/* ============================ PACKAGES ============================ */}
        <section
          id="plans"
          className="relative border-t border-[var(--color-navy)]/10 bg-[#f3f4f6] py-[var(--section-py)]"
        >
          <div className={WRAP}>
            <SectionHeading
              center
              pill={content.packages.pill}
              title={
                <>
                  {content.packages.headingPrefix}{' '}
                  <Accent>{content.packages.headingAccent}</Accent>
                </>
              }
              intro={content.packages.intro}
            />

            <div className="mt-16 grid grid-cols-1 items-stretch gap-7 lg:grid-cols-3">
              {content.packages.items.map((p) => (
                <article
                  key={p.name}
                  className={cx(
                    'relative flex flex-col justify-between rounded-[28px] p-9 transition duration-300',
                    p.popular
                      ? 'border border-[var(--color-navy)] bg-[var(--color-navy)] text-white shadow-[0_38px_80px_-34px_rgba(0,26,51,0.55)] lg:-translate-y-2'
                      : 'border border-[var(--color-navy)]/12 bg-[var(--color-page-bg)] text-[var(--color-ink)] hover:border-[var(--color-navy)]/30 hover:bg-white'
                  )}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={cx(
                          'text-[0.68rem] font-semibold uppercase tracking-[0.16em]',
                          p.popular ? 'text-[#7cc0ff]' : 'text-[var(--color-muted)]'
                        )}
                      >
                        {p.tier}
                      </span>
                      {p.popular && (
                        <span className="rounded-full bg-[var(--color-orange)] px-3 py-1 text-[0.68rem] font-semibold uppercase tracking-[0.12em] text-white">
                          Most Popular
                        </span>
                      )}
                    </div>

                    <h3
                      className={cx(
                        'mt-4 font-[family-name:var(--font-heading)] text-[1.45rem] font-semibold tracking-[-0.02em]',
                        p.popular ? 'text-white' : 'text-[var(--color-navy)]'
                      )}
                    >
                      {p.name}
                    </h3>

                    <div className="mt-5 flex items-baseline gap-2.5">
                      <span
                        className={cx(
                          'font-[family-name:var(--font-heading)] text-[clamp(2.4rem,4vw,3.1rem)] font-semibold leading-none tracking-[-0.04em] tabular-nums',
                          p.popular ? 'text-white' : 'text-[var(--color-navy)]'
                        )}
                      >
                        {p.price}
                      </span>
                      <span
                        className={cx(
                          'text-xs font-medium uppercase tracking-[0.12em]',
                          p.popular ? 'text-white/55' : 'text-[var(--color-muted)]'
                        )}
                      >
                        {p.unit}
                      </span>
                    </div>

                    <p
                      className={cx(
                        'mt-3 text-[0.9rem]',
                        p.popular ? 'text-[var(--color-text-on-dark)]' : 'text-[var(--color-body-text)]'
                      )}
                    >
                      {p.sub}
                    </p>

                    <div
                      className={cx(
                        'my-7 h-px w-full',
                        p.popular ? 'bg-white/15' : 'bg-[var(--color-navy)]/10'
                      )}
                    />

                    <ul className="space-y-3">
                      {p.features.map((f) => (
                        <li
                          key={f.label}
                          className={cx(
                            'flex items-center gap-3 text-[0.92rem]',
                            !f.included && (p.popular ? 'text-white/35' : 'text-[var(--color-muted)]/60')
                          )}
                        >
                          <span
                            className={cx(
                              'grid h-5 w-5 flex-none place-items-center rounded-full',
                              f.included
                                ? p.popular
                                  ? 'bg-[#7cc0ff]/15 text-[#7cc0ff]'
                                  : 'bg-[var(--color-brand-blue)]/10 text-[var(--color-brand-blue)]'
                                : p.popular
                                  ? 'bg-white/5 text-white/30'
                                  : 'bg-[var(--color-navy)]/5 text-[var(--color-muted)]/50'
                            )}
                          >
                            {f.included ? (
                              <CheckIcon className="h-3 w-3" />
                            ) : (
                              <CrossIcon className="h-2.5 w-2.5" />
                            )}
                          </span>
                          <span className={!f.included ? 'line-through' : ''}>{f.label}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <a
                    href="#contact"
                    className={cx(
                      'mt-9 inline-flex w-full items-center justify-center gap-2 rounded-full px-6 py-3.5 text-[0.92rem] font-semibold transition duration-300',
                      p.popular
                        ? 'bg-[var(--color-orange)] text-white shadow-[0_14px_30px_-10px_rgba(233,109,1,0.75)] hover:bg-[var(--color-orange-hover)]'
                        : 'border border-[var(--color-navy)]/20 bg-white text-[var(--color-navy)] hover:border-[var(--color-navy)] hover:bg-[var(--color-navy)] hover:text-white'
                    )}
                  >
                    {p.cta}
                    <ArrowIcon className="h-4 w-4" />
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ============================ FAQ ============================ */}
        <section className="border-t border-[var(--color-navy)]/10 bg-[var(--color-page-bg)] py-[var(--section-py)]">
          <div className={WRAP}>
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-[0.9fr_1.3fr] lg:gap-16">
              <div className="lg:sticky lg:top-24 lg:self-start">
                <SectionHeading
                  pill={content.faqs.pill}
                  title={
                    <>
                      {content.faqs.headingPrefix}{' '}
                      <Accent>{content.faqs.headingAccent}</Accent>
                    </>
                  }
                  intro={content.faqs.intro}
                />

                <div className="mt-8 hidden rounded-2xl border border-[var(--color-navy)]/10 bg-white p-6 lg:block">
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-muted)]">
                    {content.faqs.sidebarTitle}
                  </p>
                  <p className="mt-2 text-[0.94rem] leading-relaxed text-[var(--color-body-text)]">
                    {content.faqs.sidebarDesc}
                  </p>
                  <a
                    href="#contact"
                    className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-[var(--color-brand-blue)] transition hover:text-[var(--color-navy)]"
                  >
                    {content.faqs.sidebarCta}
                    <ArrowIcon className="h-4 w-4" />
                  </a>
                </div>
              </div>

              <div className="divide-y divide-[var(--color-navy)]/10 rounded-[24px] border border-[var(--color-navy)]/10 bg-white px-6 sm:px-8">
                {content.faqs.items.map((item, i) => {
                  const isOpen = openFaq === i;
                  return (
                    <div key={item.q} className="py-1">
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() => setOpenFaq(isOpen ? null : i)}
                        className="flex w-full items-center justify-between gap-6 py-5 text-left"
                      >
                        <span className="font-[family-name:var(--font-heading)] text-[1.04rem] font-semibold leading-snug text-[var(--color-navy)]">
                          {item.q}
                        </span>
                        <span
                          aria-hidden="true"
                          className={cx(
                            'grid h-8 w-8 flex-none place-items-center rounded-full border transition duration-300',
                            isOpen
                              ? 'rotate-45 border-[var(--color-navy)] bg-[var(--color-navy)] text-white'
                              : 'border-[var(--color-navy)]/15 bg-[var(--color-page-bg)] text-[var(--color-navy)]'
                          )}
                        >
                          <svg className="h-3.5 w-3.5" viewBox="0 0 14 14" fill="none">
                            <path
                              d="M7 2v10M2 7h10"
                              stroke="currentColor"
                              strokeWidth="1.75"
                              strokeLinecap="round"
                            />
                          </svg>
                        </span>
                      </button>
                      <div
                        className={cx(
                          'grid transition-[grid-template-rows,opacity] duration-300 ease-out',
                          isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                        )}
                      >
                        <div className="overflow-hidden">
                          <p className="pb-6 pr-10 text-[0.94rem] leading-relaxed text-[var(--color-body-text)]">
                            {item.a}
                          </p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* ============================ CONTACT CTA ============================ */}
        <section id="contact" className="bg-[#f3f4f6] py-[var(--section-py)]">
          <div className={WRAP}>
            <div className="relative overflow-hidden rounded-[32px] bg-[var(--color-navy)] px-8 py-14 text-white shadow-[0_40px_90px_-38px_rgba(0,26,51,0.6)] sm:px-14 sm:py-16 lg:px-16 lg:py-20">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-24 -top-24 h-[380px] w-[380px] rounded-full bg-[radial-gradient(closest-side,rgba(46,143,234,0.32),transparent)] blur-2xl"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-35 [background-image:linear-gradient(to_right,rgba(255,255,255,0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.06)_1px,transparent_1px)] [background-size:56px_56px] [mask-image:linear-gradient(to_left,black_15%,transparent_75%)]"
              />

              <div className="relative grid grid-cols-1 items-end justify-between gap-10 lg:grid-cols-[1.15fr_auto]">
                <div className="max-w-[640px]">
                  <Pill dark>{content.cta.pill}</Pill>
                  <h2 className="section-heading mt-4 !text-white">
                    {content.cta.headingPrefix}{' '}
                    <Accent dark>{content.cta.headingAccent}</Accent>
                  </h2>
                  <p className="section-description mt-4 max-w-[48ch] !text-[var(--color-text-on-dark)]">
                    {content.cta.description}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3.5">
                  <Link
                    href="mailto:sales@walstartechnologies.com"
                    className="group inline-flex items-center gap-3 rounded-full bg-[var(--color-orange)] px-8 py-4 text-[0.95rem] font-semibold text-white shadow-[0_18px_36px_-12px_rgba(233,109,1,0.75)] transition duration-300 hover:-translate-y-0.5 hover:bg-[var(--color-orange-hover)] motion-reduce:transform-none"
                  >
                    {content.cta.primaryLabel}
                    <ArrowIcon className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                  </Link>
                  <a
                    href="#plans"
                    className="inline-flex items-center rounded-full border border-white/25 bg-white/[0.05] px-7 py-4 text-[0.95rem] font-semibold text-white backdrop-blur-md transition duration-300 hover:border-white/50 hover:bg-white/10"
                  >
                    {content.cta.secondaryLabel}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <WalstarFooter footer={footer} siteSetting={siteSetting ?? undefined} />
    </div>
  );
}

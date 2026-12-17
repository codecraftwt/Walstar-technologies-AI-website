'use client';

import { useEffect, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import Link from 'next/link';
import { WalstarCompactHeader } from '@/components/common/WalstarBranding';
import { WalstarFooter } from '@/components/layout/WalstarFooter';
import type { SiteSetting } from '@/types/strapi';

/* =====================================================================
 * DATA
 * ===================================================================== */

const HERO_POINTS = [
  'Mobile-Friendly Shopping Experience',
  'Secure Payment Gateway Integration',
  'Fast Loading & Scalable Infrastructure',
  'Inventory Management Support',
];

/** Every figure below comes from the packages and delivery windows on this page. */
const STATS = [
  { index: '01', value: '5–21', unit: 'Days', label: 'From kickoff to live launch' },
  { index: '02', value: '02', unit: 'Platforms', label: 'Shopify & WordPress ecosystems' },
  { index: '03', value: '100', unit: 'SKUs', label: 'Products uploaded in our top tier' },
  { index: '04', value: '30', unit: 'Days', label: 'Dedicated post-launch support' },
];

const PORTFOLIO_ITEMS = [
  {
    index: '01',
    title: 'Bubly',
    subtitle: 'Retail & eCommerce',
    platform: 'Custom Storefront',
    image: 'https://walstartechnologies.com/wp-content/uploads/2026/05/bubly-1024x491.png',
  },
  {
    index: '02',
    title: 'UvenGames',
    subtitle: 'Retail & eCommerce',
    platform: 'Digital Catalog',
    image: 'https://walstartechnologies.com/wp-content/uploads/2026/05/uven-1024x491.png',
  },
  {
    index: '03',
    title: 'Tumbleweed Houses',
    subtitle: 'Retail & eCommerce',
    platform: 'Brand Commerce',
    image: 'https://walstartechnologies.com/wp-content/uploads/2026/05/tumbleweedhouses-1024x491.png',
  },
  {
    index: '04',
    title: 'Myriam Shope Hemp',
    subtitle: 'Retail & eCommerce',
    platform: 'DTC Flagship',
    image: 'https://walstartechnologies.com/wp-content/uploads/2026/05/myriamshopehemp-1024x491.png',
  },
];

type IconName = 'layout' | 'bag' | 'shield' | 'boxes';

const CAPABILITIES: { index: string; title: string; desc: string; icon: IconName }[] = [
  {
    index: '01',
    title: 'Custom Storefront UI/UX',
    desc: 'Conversion-focused product pages, intuitive navigation, and mobile-first checkout flows.',
    icon: 'layout',
  },
  {
    index: '02',
    title: 'WordPress & Shopify Builds',
    desc: 'Flexible WooCommerce or Shopify architectures tailored to your catalog size and growth goals.',
    icon: 'bag',
  },
  {
    index: '03',
    title: 'Secure Payment Gateways',
    desc: 'Seamless integration with trusted global payment providers for safe, friction-free checkout.',
    icon: 'shield',
  },
  {
    index: '04',
    title: 'Inventory & Category Setup',
    desc: 'Structured product collections, SKU management, and real-time stock tracking.',
    icon: 'boxes',
  },
];

const CHALLENGES = [
  {
    num: '01',
    tag: 'Mobile Conversion',
    problem: 'High cart abandonment on mobile',
    solution: 'Streamlined mobile-responsive checkout with fast page loads and clear CTAs.',
  },
  {
    num: '02',
    tag: 'Operations',
    problem: 'Disconnected inventory & orders',
    solution: 'Unified category setup, inventory management, and automated order notifications.',
  },
  {
    num: '03',
    tag: 'Discoverability',
    problem: 'Low organic store visibility',
    solution: 'Technical SEO foundation, clean product URLs, and schema-ready architecture.',
  },
];

const WORKFLOW_STEPS = [
  {
    step: '01',
    phase: 'Strategy',
    title: 'Discovery & Catalog Audit',
    desc: 'We map your product categories, target audience, and platform fit (Shopify or WordPress).',
  },
  {
    step: '02',
    phase: 'Design',
    title: 'Storefront UI/UX Design',
    desc: 'Modern, brand-aligned layouts crafted to showcase products and maximize conversions.',
  },
  {
    step: '03',
    phase: 'Engineering',
    title: 'Development & Integrations',
    desc: 'Payment gateways, WhatsApp chat, inventory setup, and speed optimization.',
  },
  {
    step: '04',
    phase: 'Handover',
    title: 'QA, Launch & Support',
    desc: 'End-to-end checkout testing, security hardening, and post-launch support.',
  },
];

const PACKAGES = [
  {
    tier: 'Tier 01',
    name: 'Starter',
    price: '$299',
    sub: '20 Products · 5–7 Days Delivery',
    popular: false,
    cta: 'Choose Starter',
    features: [
      { label: 'Mobile Responsive', included: true },
      { label: 'Basic SEO', included: true },
      { label: '20 Product Uploads', included: true },
      { label: 'Category Setup', included: true },
      { label: 'Payment Gateway Setup', included: true },
      { label: 'Security & Backup', included: true },
      { label: 'WhatsApp Integration', included: false },
      { label: 'Inventory Management Setup', included: false },
      { label: 'SEO Optimization Plus', included: false },
      { label: '1 Revision Round · 7 Days Support', included: true },
    ],
  },
  {
    tier: 'Tier 02 · Most Chosen',
    name: 'Business',
    price: '$499',
    sub: '50 Products · 10–14 Days Delivery',
    popular: true,
    cta: 'Choose Business',
    features: [
      { label: 'Mobile Responsive', included: true },
      { label: 'Basic SEO', included: true },
      { label: '50 Product Uploads', included: true },
      { label: 'Category Setup', included: true },
      { label: 'Payment Gateway Setup', included: true },
      { label: 'WhatsApp Integration', included: true },
      { label: 'Inventory Management Setup', included: true },
      { label: 'Security & Backup', included: true },
      { label: 'SEO Optimization Plus', included: false },
      { label: '2 Revision Rounds · 15 Days Support', included: true },
    ],
  },
  {
    tier: 'Tier 03',
    name: 'Professional',
    price: '$699',
    sub: '100 Products · 14–21 Days Delivery',
    popular: false,
    cta: 'Choose Professional',
    features: [
      { label: 'Mobile Responsive', included: true },
      { label: 'SEO Optimization Plus', included: true },
      { label: '100 Product Uploads', included: true },
      { label: 'Category Setup', included: true },
      { label: 'Payment Gateway Setup', included: true },
      { label: 'WhatsApp Integration', included: true },
      { label: 'Inventory Management Setup', included: true },
      { label: 'Security & Backup', included: true },
      { label: '3 Revision Rounds · 30 Days Support', included: true },
    ],
  },
];

const FAQS = [
  {
    q: 'What types of eCommerce and retail websites do you build?',
    a: 'We create websites for online stores, retail brands, wholesalers, and growing eCommerce businesses looking to increase sales and improve customer experience.',
  },
  {
    q: 'Do you offer Shopify and WordPress eCommerce development?',
    a: 'Yes. We build custom eCommerce websites using Shopify and WordPress, depending on your business needs, product catalog, and growth goals.',
  },
  {
    q: 'Can you integrate secure online payment gateways?',
    a: 'Absolutely. We can set up secure payment gateways so customers can make purchases safely and conveniently from your website.',
  },
  {
    q: 'Will my online store be mobile-friendly?',
    a: 'Yes. Every eCommerce website we build is fully responsive, ensuring a seamless shopping experience across mobile phones, tablets, and desktops.',
  },
  {
    q: 'Can you help with product categories and inventory management?',
    a: 'Yes. We can organize products into categories, set up inventory management systems, and create a streamlined shopping experience for your customers.',
  },
  {
    q: 'How long does it take to launch an eCommerce website?',
    a: 'Depending on the package and project requirements, most eCommerce websites are completed within 5-21 days.',
  },
];

/* =====================================================================
 * SHARED PRIMITIVES
 * ===================================================================== */

const WRAP = 'section-container-80';
const cx = (...parts: Array<string | false | null | undefined>) => parts.filter(Boolean).join(' ');

function CheckIcon({ className = 'h-3.5 w-3.5' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d="M3.5 8.5l3 3 6-7"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function DashIcon({ className = 'h-3.5 w-3.5' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M4.5 8h7" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

function ArrowIcon({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d="M3 8h10M9 4l4 4-4 4"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ArrowUpRightIcon({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d="M4.5 11.5L11.5 4.5M6 4.5h5.5V10"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function CapabilityIcon({ name }: { name: IconName }) {
  const common = {
    width: 22,
    height: 22,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.5,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    'aria-hidden': true,
  };
  switch (name) {
    case 'layout':
      return (
        <svg {...common}>
          <rect x="3" y="4" width="18" height="16" rx="2.5" />
          <path d="M3 9h18M9 9v11" />
        </svg>
      );
    case 'bag':
      return (
        <svg {...common}>
          <path d="M5 8h14l-1 12H6L5 8z" />
          <path d="M9 8V6a3 3 0 016 0v2" />
        </svg>
      );
    case 'shield':
      return (
        <svg {...common}>
          <path d="M12 3l7 3v5c0 4.5-3 8-7 10-4-2-7-5.5-7-10V6l7-3z" />
          <path d="M9 12l2 2 4-4" />
        </svg>
      );
    default:
      return (
        <svg {...common}>
          <path d="M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3z" />
          <path d="M4 7.5L12 12l8-4.5M12 12v9" />
        </svg>
      );
  }
}

function Pill({ children, dark = false }: { children: ReactNode; dark?: boolean }) {
  return (
    <span
      className={cx(
        'section-pill !inline-flex !items-center !gap-2 !text-[0.72rem] !font-semibold !uppercase !tracking-[0.14em]',
        dark && '!border-white/15 !bg-white/[0.06] !text-white/90 backdrop-blur-md'
      )}
    >
      <span
        aria-hidden="true"
        className={cx(
          'h-1.5 w-1.5 rounded-full',
          dark ? 'bg-[#7cc0ff]' : 'bg-[var(--color-brand-blue)]'
        )}
      />
      {children}
    </span>
  );
}

/** Italic serif accent used in headings, matching the rest of the site. */
function Accent({ children, dark = false }: { children: ReactNode; dark?: boolean }) {
  return (
    <span className={cx('section-heading-serif', dark && '!text-[#7cc0ff]')}>
      {children}
    </span>
  );
}

function SectionHeading({
  pill,
  title,
  intro,
  dark = false,
  center = false,
}: {
  pill: string;
  title: ReactNode;
  intro?: string;
  dark?: boolean;
  center?: boolean;
}) {
  return (
    <div className={cx('max-w-[740px]', center && 'mx-auto text-center')}>
      <Pill dark={dark}>{pill}</Pill>
      <h2 className={cx('section-heading mt-3.5 tracking-[-0.025em]', dark && '!text-white')}>
        {title}
      </h2>
      {intro ? (
        <p
          className={cx(
            'section-description mt-4 max-w-[54ch] leading-relaxed',
            center && 'mx-auto',
            dark && '!text-[var(--color-text-on-dark)]'
          )}
        >
          {intro}
        </p>
      ) : null}
    </div>
  );
}

/* =====================================================================
 * SCREEN
 * ===================================================================== */

export function EcommerceRetailScreen({
  siteSetting,
}: {
  siteSetting: SiteSetting | null;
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
    PORTFOLIO_ITEMS.length,
    Math.floor((portfolioProgress / 100) * PORTFOLIO_ITEMS.length) + 1
  );

  return (
    <div className="min-h-screen bg-[var(--color-page-bg)] font-[family-name:var(--font-body)] text-[var(--color-ink)] antialiased selection:bg-[var(--color-brand-blue)]/15 selection:text-[var(--color-navy)]">
      {/* Hairline reading progress indicator */}
      <div
        aria-hidden="true"
        className="fixed left-0 top-0 z-50 h-[2px] bg-gradient-to-r from-[var(--color-brand-blue)] via-[var(--color-brand-blue)] to-[var(--color-orange)] transition-[width] duration-75"
        style={{ width: `${scrollProgress}%` }}
      />

      {siteSetting && (
        <div className="sticky top-0 z-40 border-b border-[var(--color-navy)]/[0.08] bg-white/80 backdrop-blur-xl supports-[backdrop-filter]:bg-white/70">
          <WalstarCompactHeader siteSetting={siteSetting} currentPath="/ecommerce-retail" />
        </div>
      )}

      <main>
        {/* ============================ HERO ============================ */}
        <section className="relative overflow-hidden bg-gradient-to-b from-white via-[#f7faff] to-[var(--color-page-bg)] pb-20 pt-14 md:pb-28 md:pt-24">
          {/* Architectural ambient atmosphere */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-40 -top-40 h-[620px] w-[780px] rounded-full opacity-55 blur-[120px]"
            style={{
              background:
                'radial-gradient(circle, rgba(0,115,222,0.16) 0%, rgba(124,192,255,0.08) 50%, transparent 75%)',
            }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-60 [background-image:linear-gradient(to_right,rgba(0,26,51,0.035)_1px,transparent_1px),linear-gradient(to_bottom,rgba(0,26,51,0.035)_1px,transparent_1px)] [background-size:72px_72px] [mask-image:radial-gradient(ellipse_at_top_right,black_15%,transparent_72%)]"
          />

          <div
            className={cx(
              WRAP,
              'relative grid grid-cols-1 items-center gap-14 lg:grid-cols-[1.04fr_0.96fr] lg:gap-16'
            )}
          >
            {/* Left Editorial Column */}
            <div>
              <div className="flex flex-wrap items-center gap-3">
                <Pill>eCommerce &amp; Retail Studio</Pill>
                <span className="hidden text-xs font-medium tracking-[0.12em] text-[var(--color-muted)] uppercase sm:inline">
                  Shopify · WordPress
                </span>
              </div>

              <h1 className="mt-5 font-[family-name:var(--font-heading)] text-[clamp(2.45rem,4.3vw,4.15rem)] font-semibold leading-[1.08] tracking-[-0.03em] text-[var(--color-navy)]">
                Grow Your Retail Business With a <Accent>High-Performance</Accent> eCommerce Website
              </h1>

              <p className="section-description mt-6 max-w-[52ch] text-[1.03rem] leading-[1.7]">
                Custom-built eCommerce solutions for retail brands and online stores focused on
                delivering seamless shopping experiences and increasing conversions.
              </p>

              {/* Refined architectural feature grid */}
              <ul className="mt-9 grid max-w-[600px] grid-cols-1 border-y border-[var(--color-navy)]/10 sm:grid-cols-2">
                {HERO_POINTS.map((item, idx) => (
                  <li
                    key={item}
                    className={cx(
                      'flex items-center gap-3 py-3.5 text-[0.9rem] font-medium text-[var(--color-navy)]/90',
                      idx % 2 === 0 ? 'sm:pr-6' : 'sm:border-l sm:border-[var(--color-navy)]/10 sm:pl-6',
                      idx >= 2 && 'border-t border-[var(--color-navy)]/10'
                    )}
                  >
                    <span className="grid h-5 w-5 flex-none place-items-center rounded-full border border-[var(--color-brand-blue)]/25 bg-[var(--color-brand-blue)]/[0.07] text-[var(--color-brand-blue)]">
                      <CheckIcon className="h-3 w-3" />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-10 flex flex-wrap items-center gap-3.5">
                <a
                  href="#contact"
                  className="group inline-flex items-center gap-3 rounded-full bg-[var(--color-navy)] px-7 py-4 text-[0.92rem] font-semibold text-white shadow-[0_18px_34px_-14px_rgba(0,26,51,0.55)] transition duration-300 hover:-translate-y-0.5 hover:bg-[var(--color-brand-blue)] motion-reduce:transform-none"
                >
                  Speak With Our Team
                  <span className="grid h-6 w-6 place-items-center rounded-full bg-white/15 transition-transform duration-300 group-hover:translate-x-0.5">
                    <ArrowIcon className="h-3.5 w-3.5" />
                  </span>
                </a>
                <a
                  href="#work"
                  className="group inline-flex items-center gap-2 rounded-full border border-[var(--color-navy)]/15 bg-white/80 px-7 py-4 text-[0.92rem] font-semibold text-[var(--color-navy)] backdrop-blur-md transition duration-300 hover:border-[var(--color-navy)]/40 hover:bg-white"
                >
                  View Portfolio
                  <ArrowUpRightIcon className="h-4 w-4 text-[var(--color-muted)] transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[var(--color-navy)]" />
                </a>
              </div>
            </div>

            {/* Right Editorial Showcase — Glassmorphic Architectural Frame */}
            <div className="relative">
              <div
                aria-hidden="true"
                className="absolute -inset-6 rounded-[36px] bg-gradient-to-tr from-[var(--color-brand-blue)]/14 via-white/40 to-[var(--color-orange)]/10 blur-2xl"
              />

              <div className="relative overflow-hidden rounded-[28px] border border-white/90 bg-white/70 p-3 shadow-[0_36px_90px_-36px_rgba(0,26,51,0.28),inset_0_1px_0_rgba(255,255,255,0.9)] ring-1 ring-[var(--color-navy)]/[0.08] backdrop-blur-xl">
                {/* Editorial top bar */}
                <div className="flex items-center justify-between px-3 pb-3 pt-1 text-[0.7rem] font-medium uppercase tracking-[0.14em] text-[var(--color-muted)]">
                  <span className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-brand-blue)]" />
                    Flagship Storefront Architecture
                  </span>
                  <span className="tabular-nums">01 / Commerce</span>
                </div>

                {/* Main visual */}
                <div className="relative overflow-hidden rounded-[20px] bg-[var(--color-page-bg)]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="https://walstartechnologies.com/wp-content/uploads/2026/05/Retail-Business-1024x819.webp"
                    alt="eCommerce and Retail website showcase"
                    className="h-auto w-full object-cover"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[var(--color-navy)]/45 via-[var(--color-navy)]/10 to-transparent"
                  />
                </div>

                {/* Integrated bottom glassmorphic spec strip */}
                <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  <div className="flex items-center gap-3.5 rounded-[18px] border border-[var(--color-navy)]/[0.07] bg-white/85 px-4 py-3.5 backdrop-blur-md">
                    <span className="grid h-10 w-10 flex-none place-items-center rounded-xl bg-[var(--color-sky-soft)] text-[var(--color-brand-blue)]">
                      <CapabilityIcon name="shield" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-[0.86rem] font-semibold text-[var(--color-navy)]">
                        Secure Checkout
                      </p>
                      <p className="truncate text-xs text-[var(--color-body-text)]">
                        Trusted global payment gateways
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3.5 rounded-[18px] border border-[var(--color-navy)]/[0.07] bg-white/85 px-4 py-3.5 backdrop-blur-md">
                    <span className="grid h-10 w-10 flex-none place-items-center rounded-xl bg-[var(--color-navy)]/[0.05] text-[var(--color-navy)]">
                      <CapabilityIcon name="bag" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-[0.86rem] font-semibold text-[var(--color-navy)]">
                        Shopify &amp; WordPress
                      </p>
                      <p className="truncate text-xs text-[var(--color-body-text)]">
                        Built for your catalog scale
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ============================ STATS LEDGER ============================ */}
        <section aria-label="Key delivery metrics" className="border-y border-[var(--color-navy)]/10 bg-[#f3f4f6]">
          <div className={WRAP}>
            <dl className="grid grid-cols-2 divide-[var(--color-navy)]/10 max-md:divide-y md:grid-cols-4 md:divide-x">
              {STATS.map((s, idx) => (
                <div
                  key={s.label}
                  className={cx(
                    'group relative px-5 py-8 transition-colors duration-300 hover:bg-[#f8fbff] md:px-8 md:py-10',
                    idx % 2 === 1 && 'max-md:border-l max-md:border-[var(--color-navy)]/10'
                  )}
                >
                  <div className="flex items-center justify-between text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-[var(--color-muted)]">
                    <span className="tabular-nums">{s.index}</span>
                    <span className="text-[var(--color-brand-blue)]">{s.unit}</span>
                  </div>
                  <dd className="mt-4 font-[family-name:var(--font-heading)] text-[clamp(2.2rem,3.4vw,3.2rem)] font-semibold leading-none tracking-[-0.04em] text-[var(--color-navy)] tabular-nums">
                    {s.value}
                  </dd>
                  <dt className="mt-3 text-[0.86rem] leading-snug text-[var(--color-body-text)]">
                    {s.label}
                  </dt>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* ======================= PLATFORM / CAPABILITIES ======================= */}
        <section className="py-[var(--section-py)]">
          <div
            className={cx(
              WRAP,
              'grid grid-cols-1 items-center gap-14 lg:grid-cols-[1.08fr_0.92fr] lg:gap-20'
            )}
          >
            <div>
              <SectionHeading
                pill="Platform Expertise"
                title={
                  <>
                    WordPress &amp; Shopify Websites for <Accent>eCommerce</Accent> &amp; Retail
                    Businesses
                  </>
                }
                intro="We design high-converting websites for online stores, retail brands, wholesalers, and eCommerce businesses — built to attract customers, showcase products, and increase online sales globally."
              />

              {/* Crisp architectural 2x2 capability matrix */}
              <div className="mt-11 overflow-hidden rounded-[24px] border border-[var(--color-navy)]/10 bg-white shadow-[0_24px_60px_-42px_rgba(0,26,51,0.22)]">
                <div className="grid grid-cols-1 divide-y divide-[var(--color-navy)]/10 sm:grid-cols-2 sm:divide-y-0">
                  {CAPABILITIES.map((cap, idx) => (
                    <div
                      key={cap.title}
                      className={cx(
                        'group relative p-7 transition-colors duration-300 hover:bg-[#f7faff]',
                        idx % 2 === 1 && 'sm:border-l sm:border-[var(--color-navy)]/10',
                        idx >= 2 && 'sm:border-t sm:border-[var(--color-navy)]/10'
                      )}
                    >
                      <span
                        aria-hidden="true"
                        className="absolute left-0 top-0 h-[2px] w-0 bg-[var(--color-brand-blue)] transition-all duration-500 group-hover:w-full"
                      />
                      <div className="flex items-center justify-between">
                        <span className="grid h-11 w-11 place-items-center rounded-xl border border-[var(--color-navy)]/10 bg-[var(--color-page-bg)] text-[var(--color-brand-blue)] transition duration-300 group-hover:border-[var(--color-brand-blue)] group-hover:bg-[var(--color-brand-blue)] group-hover:text-white">
                          <CapabilityIcon name={cap.icon} />
                        </span>
                        <span className="font-[family-name:var(--font-heading)] text-xs font-medium tracking-[0.14em] text-[var(--color-muted)] tabular-nums">
                          {cap.index}
                        </span>
                      </div>
                      <h3 className="mt-6 text-[1.04rem] font-semibold tracking-[-0.01em] text-[var(--color-navy)]">
                        {cap.title}
                      </h3>
                      <p className="mt-2.5 text-[0.89rem] leading-relaxed text-[var(--color-body-text)]">
                        {cap.desc}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Editorial Asymmetric Photography Collage */}
            <div className="relative">
              <div className="grid grid-cols-12 items-start gap-4">
                <figure className="col-span-7 m-0 overflow-hidden rounded-[24px] border border-[var(--color-navy)]/10 bg-white p-2 shadow-[0_32px_60px_-34px_rgba(0,26,51,0.3)]">
                  <div className="overflow-hidden rounded-[18px]">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src="https://walstartechnologies.com/wp-content/uploads/2026/05/full-shot-woman-looking-clothes-thrift-shop.webp"
                      alt="Retail shopping experience"
                      className="h-[25rem] w-full object-cover transition duration-700 hover:scale-[1.03] md:h-[29rem]"
                    />
                  </div>
                  <figcaption className="flex items-center justify-between px-3 pb-1.5 pt-3 text-[0.72rem] font-medium uppercase tracking-[0.12em] text-[var(--color-muted)]">
                    <span>Retail Experience</span>
                    <span>Omnichannel</span>
                  </figcaption>
                </figure>

                <div className="col-span-5 flex flex-col gap-4 pt-12">
                  <figure className="m-0 overflow-hidden rounded-[24px] border border-[var(--color-navy)]/10 bg-white p-2 shadow-[0_32px_60px_-34px_rgba(0,26,51,0.3)]">
                    <div className="overflow-hidden rounded-[18px]">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src="https://walstartechnologies.com/wp-content/uploads/2026/05/online-shopping-cart-e-commers-concept-1024x692.webp"
                        alt="Online shopping cart e-commerce concept"
                        className="h-[15rem] w-full object-cover transition duration-700 hover:scale-[1.03] md:h-[18rem]"
                      />
                    </div>
                  </figure>

                  {/* Glassmorphic editorial manifesto plaque */}
                  <div className="rounded-[22px] border border-[var(--color-navy)]/10 bg-white/85 p-5 shadow-[0_24px_50px_-32px_rgba(0,26,51,0.25)] backdrop-blur-xl">
                    <p className="text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-[var(--color-brand-blue)]">
                      End-to-End Delivery
                    </p>
                    <p className="mt-2 font-[family-name:var(--font-heading)] text-[1.02rem] font-semibold leading-snug text-[var(--color-navy)]">
                      Storefront to checkout, engineered as one cohesive system.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ======================= CHALLENGES & SOLUTIONS ======================= */}
        <section className="relative overflow-hidden bg-[var(--color-navy)] py-[var(--section-py)] text-white">
          {/* Subtle architectural lighting */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-40 top-0 h-[480px] w-[580px] rounded-full bg-[var(--color-brand-blue)]/20 blur-[140px]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-32 bottom-0 h-[400px] w-[500px] rounded-full bg-[#7cc0ff]/10 blur-[140px]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-30 [background-image:linear-gradient(to_right,rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.05)_1px,transparent_1px)] [background-size:64px_64px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]"
          />

          <div className={cx(WRAP, 'relative')}>
            <div className="flex flex-wrap items-end justify-between gap-8">
              <SectionHeading
                dark
                pill="Challenges & Solutions"
                title={
                  <>
                    Built to solve modern <Accent dark>retail bottlenecks</Accent>
                  </>
                }
                intro="The three friction points we encounter most often in growing online stores — and the architecture that resolves each one."
              />
              <span className="hidden font-[family-name:var(--font-heading)] text-xs font-medium uppercase tracking-[0.18em] text-white/45 lg:inline">
                Diagnostic → Resolution
              </span>
            </div>

            <div className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-3">
              {CHALLENGES.map((item) => (
                <article
                  key={item.num}
                  className="group relative flex flex-col justify-between overflow-hidden rounded-[26px] border border-white/[0.1] bg-white/[0.03] p-8 backdrop-blur-md transition duration-500 hover:-translate-y-1 hover:border-[#7cc0ff]/40 hover:bg-white/[0.06] motion-reduce:transform-none"
                >
                  {/* Top luminous hairline on hover */}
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
          className="relative bg-white py-20 md:h-[260vh] md:py-0"
        >
          <div className="md:sticky md:top-0 md:flex md:h-screen md:flex-col md:justify-center md:overflow-hidden">
            <div className={cx(WRAP, 'mb-10 flex flex-wrap items-end justify-between gap-6')}>
              <SectionHeading
                pill="Selected Work"
                title={
                  <>
                    Our eCommerce &amp; Retail <Accent>Website Portfolio</Accent>
                  </>
                }
                intro="Explore flagship retail storefronts we've designed and engineered for growing brands and modern online stores."
              />

              <div className="hidden items-baseline gap-2 border-b border-[var(--color-navy)]/15 pb-2 font-[family-name:var(--font-heading)] tabular-nums md:flex">
                <span className="text-3xl font-semibold tracking-[-0.03em] text-[var(--color-navy)]">
                  {String(activeProject).padStart(2, '0')}
                </span>
                <span className="text-sm text-[var(--color-muted)]">
                  / {String(PORTFOLIO_ITEMS.length).padStart(2, '0')}
                </span>
              </div>
            </div>

            <div
              ref={trackRef}
              className="flex snap-x snap-mandatory gap-7 overflow-x-auto px-[5%] pb-4 md:overflow-visible md:pb-0 md:pl-[max(10%,calc((100vw-96rem)/2))] md:will-change-transform"
              style={{ transform: `translateX(${portfolioTranslate}px)` }}
            >
              {PORTFOLIO_ITEMS.map((item) => (
                <figure
                  key={item.title}
                  className="group m-0 w-[min(520px,84vw)] shrink-0 snap-start"
                >
                  {/* Gallery Plate */}
                  <div className="overflow-hidden rounded-[24px] border border-[var(--color-navy)]/10 bg-[var(--color-page-bg)] p-3 shadow-[0_28px_60px_-36px_rgba(0,26,51,0.26)] transition duration-500 group-hover:-translate-y-1.5 group-hover:border-[var(--color-brand-blue)]/35 group-hover:shadow-[0_38px_72px_-32px_rgba(0,26,51,0.36)] motion-reduce:transform-none">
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
              pill="How We Work"
              title={
                <>
                  From store concept to <Accent>live checkout</Accent>
                </>
              }
              intro="Four disciplined stages, one dedicated team, and transparent milestones from day one."
            />

            <ol className="mt-16 grid grid-cols-1 overflow-hidden rounded-[28px] border border-[var(--color-navy)]/10 bg-white shadow-[0_28px_64px_-42px_rgba(0,26,51,0.22)] md:grid-cols-4 md:divide-x md:divide-[var(--color-navy)]/10 max-md:divide-y max-md:divide-[var(--color-navy)]/10">
              {WORKFLOW_STEPS.map((w, i) => {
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
                    {/* Top active accent bar */}
                    <span
                      aria-hidden="true"
                      className={cx(
                        'absolute inset-x-0 top-0 h-[3px] transition-all duration-300',
                        isActive
                          ? i === WORKFLOW_STEPS.length - 1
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
                            ? i === WORKFLOW_STEPS.length - 1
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
          className="relative overflow-hidden border-t border-[var(--color-navy)]/10 bg-white py-[var(--section-py)]"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-0 h-[380px] w-[920px] -translate-x-1/2 rounded-full bg-[var(--color-brand-blue)]/[0.07] blur-[130px]"
          />

          <div className={cx(WRAP, 'relative')}>
            <SectionHeading
              center
              pill="Investment & Packages"
              title={
                <>
                  Packages built for <Accent>growing online stores</Accent>
                </>
              }
              intro="Transparent, fixed-scope tiers engineered for your current catalog size with room to scale."
            />

            <div className="mt-16 grid grid-cols-1 items-stretch gap-6 lg:grid-cols-3 lg:gap-7">
              {PACKAGES.map((pkg) => (
                <div
                  key={pkg.name}
                  className={cx(
                    'relative flex flex-col overflow-hidden rounded-[28px] p-8 transition duration-500 motion-reduce:transform-none lg:p-10',
                    pkg.popular
                      ? 'bg-gradient-to-b from-[#0b2545] via-[#071c36] to-[var(--color-navy)] text-white shadow-[0_44px_90px_-34px_rgba(0,26,51,0.65)] ring-1 ring-white/15 lg:-translate-y-3'
                      : 'border border-[var(--color-navy)]/10 bg-[var(--color-page-bg)]/60 text-[var(--color-ink)] backdrop-blur-sm hover:-translate-y-1 hover:border-[var(--color-brand-blue)]/35 hover:bg-white hover:shadow-[0_32px_60px_-34px_rgba(0,26,51,0.22)]'
                  )}
                >
                  {pkg.popular && (
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-[#7cc0ff] to-transparent"
                    />
                  )}

                  <div className="flex items-center justify-between gap-3">
                    <span
                      className={cx(
                        'text-[0.68rem] font-semibold uppercase tracking-[0.16em]',
                        pkg.popular ? 'text-[#7cc0ff]' : 'text-[var(--color-muted)]'
                      )}
                    >
                      {pkg.tier}
                    </span>
                    {pkg.popular && (
                      <span className="rounded-full border border-[var(--color-orange)]/40 bg-[var(--color-orange)]/15 px-3 py-0.5 text-[0.68rem] font-semibold uppercase tracking-[0.12em] text-[#ffb067]">
                        Recommended
                      </span>
                    )}
                  </div>

                  <h3
                    className={cx(
                      'mt-3 font-[family-name:var(--font-heading)] text-[1.4rem] font-semibold tracking-[-0.02em]',
                      pkg.popular ? 'text-white' : 'text-[var(--color-navy)]'
                    )}
                  >
                    {pkg.name}
                  </h3>

                  <div className="mt-5 flex items-baseline gap-2">
                    <span className="font-[family-name:var(--font-heading)] text-[3.5rem] font-semibold leading-none tracking-[-0.045em] tabular-nums">
                      {pkg.price}
                    </span>
                    <span
                      className={cx(
                        'text-xs font-medium uppercase tracking-[0.12em]',
                        pkg.popular ? 'text-white/50' : 'text-[var(--color-muted)]'
                      )}
                    >
                      One-time
                    </span>
                  </div>

                  <p
                    className={cx(
                      'mt-4 border-b pb-6 text-[0.86rem] font-medium',
                      pkg.popular
                        ? 'border-white/12 text-[var(--color-text-on-dark)]'
                        : 'border-[var(--color-navy)]/10 text-[var(--color-body-text)]'
                    )}
                  >
                    {pkg.sub}
                  </p>

                  <ul className="my-8 flex flex-1 flex-col gap-3.5">
                    {pkg.features.map((feat) => (
                      <li
                        key={feat.label}
                        className={cx(
                          'flex items-start gap-3 text-[0.9rem] leading-snug',
                          feat.included
                            ? pkg.popular
                              ? 'text-white/95'
                              : 'text-[var(--color-navy)]/90'
                            : pkg.popular
                              ? 'text-white/30'
                              : 'text-[var(--color-muted)]/60'
                        )}
                      >
                        <span
                          className={cx(
                            'mt-0.5 grid h-5 w-5 flex-none place-items-center rounded-full',
                            feat.included
                              ? pkg.popular
                                ? 'bg-[#7cc0ff]/15 text-[#7cc0ff]'
                                : 'bg-[var(--color-brand-blue)]/10 text-[var(--color-brand-blue)]'
                              : pkg.popular
                                ? 'bg-white/[0.06] text-white/30'
                                : 'bg-[var(--color-navy)]/[0.04] text-[var(--color-muted)]/60'
                          )}
                        >
                          {feat.included ? <CheckIcon className="h-3 w-3" /> : <DashIcon className="h-3 w-3" />}
                        </span>
                        <span className={feat.included ? '' : 'line-through decoration-current/40'}>
                          {feat.label}
                        </span>
                      </li>
                    ))}
                  </ul>

                  <a
                    href="#contact"
                    className={cx(
                      'group inline-flex items-center justify-center gap-2.5 rounded-full px-6 py-4 text-sm font-semibold transition duration-300',
                      pkg.popular
                        ? 'bg-[var(--color-orange)] text-white shadow-[0_16px_32px_-12px_rgba(233,109,1,0.75)] hover:bg-[var(--color-orange-hover)]'
                        : 'border border-[var(--color-navy)]/15 bg-white text-[var(--color-navy)] hover:border-[var(--color-navy)] hover:bg-[var(--color-navy)] hover:text-white'
                    )}
                  >
                    {pkg.cta}
                    <ArrowIcon className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                  </a>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ============================== FAQ ============================== */}
        <section id="faq" className="border-t border-[var(--color-navy)]/10 bg-[var(--color-page-bg)] py-[var(--section-py)]">
          <div className={cx(WRAP, 'grid grid-cols-1 gap-12 lg:grid-cols-[0.82fr_1.18fr] lg:gap-20')}>
            <div className="lg:sticky lg:top-28 lg:self-start">
              <SectionHeading
                pill="Frequently Asked Questions"
                title={
                  <>
                    Everything you <Accent>need to know</Accent>
                  </>
                }
                intro="Have a bespoke catalog, migration, or integration requirement? Speak directly with our commerce specialists."
              />

              <div className="mt-9 rounded-[22px] border border-[var(--color-navy)]/10 bg-white/85 p-6 backdrop-blur-md">
                <p className="text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-[var(--color-muted)]">
                  Direct Concierge
                </p>
                <p className="mt-1.5 text-sm text-[var(--color-body-text)]">
                  Expect a tailored technical response within one business day.
                </p>
                <a
                  href="mailto:sales@walstartechnologies.com"
                  className="group mt-4 inline-flex items-center gap-2 text-sm font-semibold text-[var(--color-navy)] transition-colors hover:text-[var(--color-brand-blue)]"
                >
                  sales@walstartechnologies.com
                  <ArrowUpRightIcon className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
              </div>
            </div>

            {/* Hairline Editorial Accordion */}
            <div className="divide-y divide-[var(--color-navy)]/10 border-y border-[var(--color-navy)]/10">
              {FAQS.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={item.q} className="py-6 transition-colors">
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      className="group flex w-full cursor-pointer items-center justify-between gap-6 text-left"
                    >
                      <span className="flex items-baseline gap-4">
                        <span className="font-[family-name:var(--font-heading)] text-xs font-semibold tracking-[0.14em] text-[var(--color-brand-blue)] tabular-nums">
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        <span className="font-[family-name:var(--font-heading)] text-[1.06rem] font-semibold leading-snug text-[var(--color-navy)] transition-colors group-hover:text-[var(--color-brand-blue)]">
                          {item.q}
                        </span>
                      </span>

                      <span
                        aria-hidden="true"
                        className={cx(
                          'grid h-9 w-9 flex-none place-items-center rounded-full border text-lg font-light leading-none transition-all duration-300',
                          isOpen
                            ? 'rotate-45 border-[var(--color-navy)] bg-[var(--color-navy)] text-white'
                            : 'border-[var(--color-navy)]/15 bg-white text-[var(--color-navy)] group-hover:border-[var(--color-brand-blue)] group-hover:text-[var(--color-brand-blue)]'
                        )}
                      >
                        +
                      </span>
                    </button>

                    <div
                      className={cx(
                        'grid transition-[grid-template-rows,opacity] duration-300 ease-out',
                        isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                      )}
                    >
                      <div className="overflow-hidden">
                        <p className="max-w-[60ch] pl-8 pt-4 text-[0.94rem] leading-relaxed text-[var(--color-body-text)]">
                          {item.a}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ============================ BOTTOM CTA ============================ */}
        <section id="contact" className="bg-[var(--color-page-bg)] pb-24 pt-6">
          <div className={WRAP}>
            <div className="relative overflow-hidden rounded-[34px] border border-white/10 bg-gradient-to-br from-[#072652] via-[#061b38] to-[var(--color-navy)] p-10 text-white shadow-[0_40px_90px_-36px_rgba(0,26,51,0.65)] md:p-16 lg:p-20">
              {/* Refined studio lighting */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-28 -top-28 h-[380px] w-[380px] rounded-full bg-[var(--color-brand-blue)]/30 blur-[110px]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-32 left-1/4 h-[300px] w-[420px] rounded-full bg-[var(--color-orange)]/20 blur-[120px]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-35 [background-image:linear-gradient(to_right,rgba(255,255,255,0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.06)_1px,transparent_1px)] [background-size:56px_56px] [mask-image:linear-gradient(to_left,black_15%,transparent_75%)]"
              />

              <div className="relative grid grid-cols-1 items-end justify-between gap-10 lg:grid-cols-[1.15fr_auto]">
                <div className="max-w-[640px]">
                  <Pill dark>Start Your Build</Pill>
                  <h2 className="section-heading mt-4 !text-white">
                    Ready to launch or scale your <Accent dark>eCommerce store?</Accent>
                  </h2>
                  <p className="section-description mt-4 max-w-[48ch] !text-[var(--color-text-on-dark)]">
                    Tell us about your products and goals, and we&apos;ll send a tailored plan within one
                    business day.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3.5">
                  <Link
                    href="mailto:sales@walstartechnologies.com"
                    className="group inline-flex items-center gap-3 rounded-full bg-[var(--color-orange)] px-8 py-4 text-[0.95rem] font-semibold text-white shadow-[0_18px_36px_-12px_rgba(233,109,1,0.75)] transition duration-300 hover:-translate-y-0.5 hover:bg-[var(--color-orange-hover)] motion-reduce:transform-none"
                  >
                    Book a Free Consultation
                    <ArrowIcon className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                  </Link>
                  <a
                    href="#plans"
                    className="inline-flex items-center rounded-full border border-white/25 bg-white/[0.05] px-7 py-4 text-[0.95rem] font-semibold text-white backdrop-blur-md transition duration-300 hover:border-white/50 hover:bg-white/10"
                  >
                    Compare Packages
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <WalstarFooter />
    </div>
  );
}
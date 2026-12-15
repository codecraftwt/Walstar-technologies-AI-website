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
  { value: '5–21', label: 'Days from kickoff to launch' },
  { value: '2', label: 'Platforms: Shopify and WordPress' },
  { value: '100', label: 'Products uploaded in our top package' },
  { value: '30', label: 'Days of post-launch support' },
];

const PORTFOLIO_ITEMS = [
  {
    title: 'Bubly',
    subtitle: 'Retail and E-commerce',
    image: 'https://walstartechnologies.com/wp-content/uploads/2026/05/bubly-1024x491.png',
  },
  {
    title: 'UvenGames',
    subtitle: 'Retail and E-commerce',
    image: 'https://walstartechnologies.com/wp-content/uploads/2026/05/uven-1024x491.png',
  },
  {
    title: 'Tumbleweed Houses',
    subtitle: 'Retail and E-commerce',
    image: 'https://walstartechnologies.com/wp-content/uploads/2026/05/tumbleweedhouses-1024x491.png',
  },
  {
    title: 'Myriam Shope Hemp',
    subtitle: 'Retail and E-commerce',
    image: 'https://walstartechnologies.com/wp-content/uploads/2026/05/myriamshopehemp-1024x491.png',
  },
];

type IconName = 'layout' | 'bag' | 'shield' | 'boxes';

const CAPABILITIES: { title: string; desc: string; icon: IconName }[] = [
  {
    title: 'Custom Storefront UI/UX',
    desc: 'Conversion-focused product pages, intuitive navigation, and mobile-first checkout flows.',
    icon: 'layout',
  },
  {
    title: 'WordPress & Shopify Builds',
    desc: 'Flexible WooCommerce or Shopify architectures tailored to your catalog size and growth goals.',
    icon: 'bag',
  },
  {
    title: 'Secure Payment Gateways',
    desc: 'Seamless integration with trusted global payment providers for safe, friction-free checkout.',
    icon: 'shield',
  },
  {
    title: 'Inventory & Category Setup',
    desc: 'Structured product collections, SKU management, and real-time stock tracking.',
    icon: 'boxes',
  },
];

const CHALLENGES = [
  {
    num: '01',
    problem: 'High cart abandonment on mobile',
    solution: 'Streamlined mobile-responsive checkout with fast page loads and clear CTAs.',
  },
  {
    num: '02',
    problem: 'Disconnected inventory & orders',
    solution: 'Unified category setup, inventory management, and automated order notifications.',
  },
  {
    num: '03',
    problem: 'Low organic store visibility',
    solution: 'Technical SEO foundation, clean product URLs, and schema-ready architecture.',
  },
];

const WORKFLOW_STEPS = [
  {
    step: '01',
    title: 'Discovery & Catalog Audit',
    desc: 'We map your product categories, target audience, and platform fit (Shopify or WordPress).',
  },
  {
    step: '02',
    title: 'Storefront UI/UX Design',
    desc: 'Modern, brand-aligned layouts crafted to showcase products and maximize conversions.',
  },
  {
    step: '03',
    title: 'Development & Integrations',
    desc: 'Payment gateways, WhatsApp chat, inventory setup, and speed optimization.',
  },
  {
    step: '04',
    title: 'QA, Launch & Support',
    desc: 'End-to-end checkout testing, security hardening, and post-launch support.',
  },
];

const PACKAGES = [
  {
    name: 'Starter',
    price: '$299',
    sub: '20 Products | 5-7 Days Delivery',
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
      { label: '1 Revision Round | 7 Days Support', included: true },
    ],
  },
  {
    name: 'Business',
    price: '$499',
    sub: '50 Products | 10-14 Days Delivery',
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
      { label: '2 Revision Rounds | 15 Days Support', included: true },
    ],
  },
  {
    name: 'Professional',
    price: '$699',
    sub: '100 Products | 14-21 Days Delivery',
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
      { label: '3 Revision Rounds | 30 Days Support', included: true },
    ],
  },
];

const FAQS = [
  {
    q: '1. What types of eCommerce and retail websites do you build?',
    a: 'We create websites for online stores, retail brands, wholesalers, and growing eCommerce businesses looking to increase sales and improve customer experience.',
  },
  {
    q: '2. Do you offer Shopify and WordPress eCommerce development?',
    a: 'Yes. We build custom eCommerce websites using Shopify and WordPress, depending on your business needs, product catalog, and growth goals.',
  },
  {
    q: '3. Can you integrate secure online payment gateways?',
    a: 'Absolutely. We can set up secure payment gateways so customers can make purchases safely and conveniently from your website.',
  },
  {
    q: '4. Will my online store be mobile-friendly?',
    a: 'Yes. Every eCommerce website we build is fully responsive, ensuring a seamless shopping experience across mobile phones, tablets, and desktops.',
  },
  {
    q: '5. Can you help with product categories and inventory management?',
    a: 'Yes. We can organize products into categories, set up inventory management systems, and create a streamlined shopping experience for your customers.',
  },
  {
    q: '6. How long does it take to launch an eCommerce website?',
    a: 'Depending on the package and project requirements, most eCommerce websites are completed within 5-21 days.',
  },
];

/* =====================================================================
 * SHARED PIECES
 * ===================================================================== */

const WRAP = 'section-container-80';
const cx = (...parts: Array<string | false | null | undefined>) => parts.filter(Boolean).join(' ');

function CheckIcon({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M3.5 8.5l3 3 6-7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function DashIcon({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M4 8h8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

function CrossIcon({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M4.5 4.5l7 7M11.5 4.5l-7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

function ArrowIcon({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function CapabilityIcon({ name }: { name: IconName }) {
  const common = {
    width: 26,
    height: 26,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.6,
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
        'section-pill',
        dark && '!border-white/15 !bg-white/10 !text-white backdrop-blur'
      )}
    >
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
    <div className={cx('max-w-[760px]', center && 'mx-auto text-center')}>
      <Pill dark={dark}>{pill}</Pill>
      <h2 className={cx('section-heading mt-2', dark && '!text-white')}>
        {title}
      </h2>
      {intro ? (
        <p
          className={cx(
            'section-description mt-3 max-w-[56ch]',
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

  const portfolioSectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(maxScroll > 0 ? Math.min(100, (y / maxScroll) * 100) : 0);

      if (window.innerWidth > 760 && portfolioSectionRef.current && trackRef.current) {
        const rect = portfolioSectionRef.current.getBoundingClientRect();
        const scrollable = portfolioSectionRef.current.offsetHeight - window.innerHeight;
        if (scrollable > 0) {
          const p = Math.min(1, Math.max(0, -rect.top / scrollable));
          const maxTranslate = Math.max(0, trackRef.current.scrollWidth - window.innerWidth + 48);
          setPortfolioProgress(p * 100);
          setPortfolioTranslate(-p * maxTranslate);
        }
      } else {
        setPortfolioTranslate(0);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll);
    handleScroll();
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, []);

  const activeProject = Math.min(
    PORTFOLIO_ITEMS.length,
    Math.floor((portfolioProgress / 100) * PORTFOLIO_ITEMS.length) + 1
  );

  return (
    <div className="min-h-screen bg-[var(--color-page-bg)] font-[family-name:var(--font-body)] text-[var(--color-ink)]">
      <div
        className="fixed left-0 top-0 z-50 h-[3px] bg-[var(--color-orange)] transition-[width] duration-75"
        style={{ width: `${scrollProgress}%` }}
      />

      {siteSetting && (
        <div className="sticky top-0 z-40 border-b border-[var(--color-border)] bg-white/90 backdrop-blur-md">
          <WalstarCompactHeader siteSetting={siteSetting} currentPath="/ecommerce-retail" />
        </div>
      )}

      <main>
        {/* ============================ HERO ============================ */}
        <section className="relative overflow-hidden bg-gradient-to-b from-white via-[#f3f8ff] to-[var(--color-page-bg)] pb-28 pt-16 md:pb-36 md:pt-24">
          {/* soft glow + fine grid */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-32 h-[560px] w-[760px] rounded-full opacity-60 blur-3xl"
            style={{
              background:
                'radial-gradient(circle, rgba(47,128,255,0.22) 0%, rgba(233,109,1,0.09) 55%, transparent 75%)',
            }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-[0.5] [background-image:linear-gradient(to_right,rgba(0,26,51,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(0,26,51,0.05)_1px,transparent_1px)] [background-size:56px_56px] [mask-image:radial-gradient(ellipse_at_top_right,black,transparent_70%)]"
          />

          <div className={cx(WRAP, 'relative grid grid-cols-1 items-center gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16')}>
            <div>
              <Pill>eCommerce &amp; Retail Solutions</Pill>
              <h1 className="mt-2 font-[family-name:var(--font-heading)] text-[clamp(2.4rem,4.4vw,4rem)] font-semibold leading-[1.12] tracking-[-0.02em] text-[rgb(0,25,48)]">
                Grow Your Retail Business With a <Accent>High-Performance</Accent> eCommerce Website
              </h1>
              <p className="section-description mt-5 max-w-[54ch]">
                Custom-built eCommerce solutions for retail brands and online stores focused on
                delivering seamless shopping experiences and increasing conversions.
              </p>

              <ul className="mt-8 grid max-w-[620px] grid-cols-1 gap-x-8 gap-y-3.5 sm:grid-cols-2">
                {HERO_POINTS.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-[0.95rem] font-medium text-[var(--color-ink)]">
                    <span className="mt-0.5 grid h-5 w-5 flex-none place-items-center rounded-full bg-[var(--color-brand-blue)]/12 text-[var(--color-brand-blue)]">
                      <CheckIcon className="h-3 w-3" />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>

              <div className="mt-10 flex flex-wrap items-center gap-4">
                <a
                  href="#contact"
                  className="group inline-flex items-center gap-2.5 rounded-full bg-[var(--color-orange)] px-7 py-4 text-[0.95rem] font-semibold text-white shadow-[0_14px_30px_-10px_rgba(233,109,1,0.6)] transition duration-300 hover:-translate-y-0.5 hover:bg-[var(--color-orange-hover)] motion-reduce:transform-none"
                >
                  Speak With Our Team
                  <ArrowIcon className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                </a>
                <a
                  href="#work"
                  className="inline-flex items-center rounded-full border border-[var(--color-navy)]/15 bg-white px-7 py-4 text-[0.95rem] font-semibold text-[var(--color-navy)] transition duration-300 hover:border-[var(--color-brand-blue)] hover:text-[var(--color-brand-blue)]"
                >
                  View Portfolio
                </a>
              </div>
            </div>

            {/* Showcase */}
            <div className="relative">
              <div
                aria-hidden="true"
                className="absolute -inset-4 rounded-[36px] bg-gradient-to-br from-[var(--color-brand-blue)]/20 via-transparent to-[var(--color-orange)]/20 blur-2xl"
              />
              <div className="relative overflow-hidden rounded-[26px] border border-white/80 bg-white p-2.5 shadow-[0_40px_80px_-30px_rgba(0,26,51,0.35)] ring-1 ring-[var(--color-border)]">
                {/* browser bar */}
                <div className="flex items-center gap-1.5 px-3 pb-2.5 pt-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
                  <span className="ml-3 h-5 flex-1 rounded-full bg-[var(--color-page-bg)]" />
                </div>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="https://walstartechnologies.com/wp-content/uploads/2026/05/Retail-Business-1024x819.webp"
                  alt="eCommerce and Retail website showcase"
                  className="h-auto w-full rounded-[18px] object-cover"
                />
              </div>

              <div className="absolute -left-4 top-10 hidden items-center gap-3 rounded-2xl border border-white/70 bg-white/90 px-4 py-3 shadow-[0_20px_40px_-18px_rgba(0,26,51,0.35)] backdrop-blur md:flex lg:-left-10">
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-[var(--color-brand-blue)]/10 text-[var(--color-brand-blue)]">
                  <CapabilityIcon name="shield" />
                </span>
                <div>
                  <p className="text-sm font-semibold text-[var(--color-navy)]">Secure checkout</p>
                  <p className="text-xs text-[var(--color-body-text)]">Trusted payment gateways</p>
                </div>
              </div>

              <div className="absolute -bottom-6 right-4 hidden items-center gap-3 rounded-2xl border border-white/70 bg-white/90 px-4 py-3 shadow-[0_20px_40px_-18px_rgba(0,26,51,0.35)] backdrop-blur md:flex lg:-right-6">
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-[var(--color-orange)]/10 text-[var(--color-orange)]">
                  <CapabilityIcon name="bag" />
                </span>
                <div>
                  <p className="text-sm font-semibold text-[var(--color-navy)]">Shopify &amp; WordPress</p>
                  <p className="text-xs text-[var(--color-body-text)]">Built for your catalog size</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ============================ STATS ============================ */}
        <section className="relative z-10 -mt-14 md:-mt-20">
          <div className={WRAP}>
            <dl className="grid grid-cols-2 divide-[var(--color-border)] overflow-hidden rounded-[24px] border border-[var(--color-border)] bg-white shadow-[0_30px_60px_-30px_rgba(0,26,51,0.25)] max-md:divide-y md:grid-cols-4 md:divide-x">
              {STATS.map((s) => (
                <div key={s.label} className="px-6 py-7 md:px-8 md:py-9">
                  <dt className="order-2 mt-1.5 text-[0.88rem] leading-snug text-[var(--color-body-text)]">
                    {s.label}
                  </dt>
                  <dd className="font-[family-name:var(--font-heading)] text-[2.6rem] font-semibold leading-none tracking-[-0.03em] text-[var(--color-navy)] md:text-[3rem]">
                    {s.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* ======================= PLATFORM / CAPABILITIES ======================= */}
        <section className="py-[var(--section-py)]">
          <div className={cx(WRAP, 'grid grid-cols-1 items-center gap-14 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20')}>
            <div>
              <SectionHeading
                pill="Platform Expertise"
                title={
                  <>
                    WordPress &amp; Shopify Websites for <Accent>eCommerce</Accent> &amp; Retail
                    Businesses
                  </>
                }
                intro="We design high-converting websites for online stores, retail brands, wholesalers, and eCommerce businesses - built to attract customers, showcase products, and increase online sales globally."
              />

              <div className="mt-10 grid gap-4 sm:grid-cols-2">
                {CAPABILITIES.map((cap) => (
                  <div
                    key={cap.title}
                    className="group relative overflow-hidden rounded-[22px] border border-[var(--color-border)] bg-white p-6 transition duration-300 hover:-translate-y-1 hover:border-[var(--color-brand-blue)]/40 hover:shadow-[0_24px_40px_-24px_rgba(0,115,222,0.4)] motion-reduce:transform-none"
                  >
                    <span className="grid h-12 w-12 place-items-center rounded-2xl bg-[var(--color-sky-soft)] text-[var(--color-brand-blue)] transition-colors duration-300 group-hover:bg-[var(--color-brand-blue)] group-hover:text-white">
                      <CapabilityIcon name={cap.icon} />
                    </span>
                    <h3 className="mt-5 text-[1.05rem] font-semibold text-[var(--color-navy)]">{cap.title}</h3>
                    <p className="mt-2 text-[0.9rem] leading-relaxed text-[var(--color-body-text)]">{cap.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative grid grid-cols-2 gap-4">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="https://walstartechnologies.com/wp-content/uploads/2026/05/full-shot-woman-looking-clothes-thrift-shop.webp"
                alt="Retail shopping experience"
                className="h-[26rem] w-full rounded-[26px] object-cover shadow-[0_30px_50px_-28px_rgba(0,26,51,0.45)]"
              />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="https://walstartechnologies.com/wp-content/uploads/2026/05/online-shopping-cart-e-commers-concept-1024x692.webp"
                alt="Online shopping cart e-commerce concept"
                className="mt-14 h-[26rem] w-full rounded-[26px] object-cover shadow-[0_30px_50px_-28px_rgba(0,26,51,0.45)]"
              />
              <div className="absolute left-1/2 top-1/2 hidden -translate-x-1/2 -translate-y-1/2 items-center gap-2.5 rounded-full border border-white/80 bg-white/95 px-5 py-3 shadow-[0_20px_40px_-18px_rgba(0,26,51,0.4)] backdrop-blur sm:flex">
                <span className="grid h-6 w-6 place-items-center rounded-full bg-[var(--color-orange)] text-white">
                  <CheckIcon className="h-3.5 w-3.5" />
                </span>
                <span className="whitespace-nowrap text-sm font-semibold text-[var(--color-navy)]">
                  Store to checkout, handled
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* ======================= CHALLENGES & SOLUTIONS ======================= */}
        <section className="relative overflow-hidden bg-[var(--color-navy)] py-[var(--section-py)]">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-32 top-0 h-[420px] w-[520px] rounded-full bg-[var(--color-brand-blue)]/25 blur-[120px]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 bottom-0 h-[360px] w-[460px] rounded-full bg-[var(--color-orange)]/15 blur-[120px]"
          />

          <div className={cx(WRAP, 'relative')}>
            <SectionHeading
              dark
              pill="Challenges & Solutions"
              title={
                <>
                  Built to solve modern <Accent dark>retail bottlenecks</Accent>
                </>
              }
              intro="The three problems we see most often in online stores, and how each one is fixed."
            />

            <div className="mt-14 grid grid-cols-1 gap-5 lg:grid-cols-3">
              {CHALLENGES.map((item) => (
                <article
                  key={item.num}
                  className="group relative flex flex-col overflow-hidden rounded-[26px] border border-white/10 bg-white/[0.04] p-8 backdrop-blur transition duration-300 hover:border-white/25 hover:bg-white/[0.07]"
                >
                  <span className="absolute right-6 top-4 font-[family-name:var(--font-heading)] text-[4.5rem] font-bold leading-none text-white/[0.05]">
                    {item.num}
                  </span>

                  <div className="flex items-start gap-3">
                    <span className="mt-0.5 grid h-7 w-7 flex-none place-items-center rounded-full bg-[#ff6b6b]/15 text-[#ff8a8a]">
                      <CrossIcon className="h-3.5 w-3.5" />
                    </span>
                    <h3 className="text-[1.15rem] font-semibold leading-snug text-white">{item.problem}</h3>
                  </div>

                  <div className="my-6 h-px bg-gradient-to-r from-white/25 via-white/10 to-transparent" />

                  <div className="flex items-start gap-3">
                    <span className="mt-0.5 grid h-7 w-7 flex-none place-items-center rounded-full bg-[#2fd08a]/15 text-[#4fe3a4]">
                      <CheckIcon className="h-3.5 w-3.5" />
                    </span>
                    <p className="text-[0.95rem] leading-relaxed text-[var(--color-text-on-dark)]">{item.solution}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ======================= PORTFOLIO (scroll-driven) ======================= */}
        <section
          id="work"
          ref={portfolioSectionRef}
          aria-label="Portfolio"
          className="relative bg-white py-20 md:h-[260vh] md:py-0"
        >
          <div className="md:sticky md:top-0 md:flex md:h-screen md:flex-col md:justify-center md:overflow-hidden">
            <div className={cx(WRAP, 'mb-10 flex flex-wrap items-end justify-between gap-6')}>
              <SectionHeading
                pill="Our Portfolio"
                title={
                  <>
                    Our eCommerce &amp; Retail <Accent>Website Portfolio</Accent>
                  </>
                }
                intro="Explore some of the high-performing eCommerce and retail websites we've designed and developed for online stores, retail brands, and growing businesses."
              />
              <p className="hidden font-[family-name:var(--font-heading)] text-sm font-medium tabular-nums text-[var(--color-body-text)] md:block">
                <span className="text-2xl font-semibold text-[var(--color-navy)]">
                  {String(activeProject).padStart(2, '0')}
                </span>{' '}
                / {String(PORTFOLIO_ITEMS.length).padStart(2, '0')}
              </p>
            </div>

            <div
              ref={trackRef}
              className="flex snap-x snap-mandatory gap-6 overflow-x-auto px-[5%] pb-4 md:overflow-visible md:pb-0 md:pl-[max(10%,calc((100vw-96rem)/2))] md:will-change-transform"
              style={{ transform: `translateX(${portfolioTranslate}px)` }}
            >
              {PORTFOLIO_ITEMS.map((item) => (
                <figure key={item.title} className="group m-0 w-[min(480px,82vw)] shrink-0 snap-start">
                  <div className="overflow-hidden rounded-[22px] border border-[var(--color-border)] bg-white shadow-[0_24px_50px_-28px_rgba(0,26,51,0.35)] transition duration-300 group-hover:-translate-y-1 group-hover:shadow-[0_34px_60px_-26px_rgba(0,26,51,0.45)] motion-reduce:transform-none">
                    <div className="flex items-center gap-1.5 border-b border-[var(--color-border)] bg-[var(--color-page-bg)] px-4 py-2.5">
                      <span className="h-2 w-2 rounded-full bg-[#ff5f57]" />
                      <span className="h-2 w-2 rounded-full bg-[#febc2e]" />
                      <span className="h-2 w-2 rounded-full bg-[#28c840]" />
                    </div>
                    <div className="relative h-[250px] overflow-hidden bg-[var(--color-navy)]">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={item.image}
                        alt={item.title}
                        loading="lazy"
                        className="h-full w-full object-cover object-top transition duration-700 group-hover:scale-[1.04] motion-reduce:transform-none"
                      />
                    </div>
                  </div>
                  <figcaption className="mt-5 flex items-center justify-between gap-4 px-1">
                    <div>
                      <h3 className="m-0 text-[1.2rem] font-semibold text-[var(--color-navy)]">{item.title}</h3>
                      <p className="mt-1 text-sm text-[var(--color-body-text)]">{item.subtitle}</p>
                    </div>
                    <span className="grid h-10 w-10 flex-none place-items-center rounded-full border border-[var(--color-border)] text-[var(--color-navy)] transition duration-300 group-hover:border-[var(--color-orange)] group-hover:bg-[var(--color-orange)] group-hover:text-white">
                      <ArrowIcon />
                    </span>
                  </figcaption>
                </figure>
              ))}
            </div>

            <div className={cx(WRAP, 'mt-9 hidden md:block')}>
              <div className="h-[3px] w-full overflow-hidden rounded-full bg-[var(--color-border)]">
                <div
                  className="h-full rounded-full bg-[var(--color-orange)] transition-[width] duration-75"
                  style={{ width: `${portfolioProgress}%` }}
                />
              </div>
            </div>
          </div>
        </section>

        {/* ============================ WORKFLOW ============================ */}
        <section className="py-[var(--section-py)]">
          <div className={WRAP}>
            <SectionHeading
              center
              pill="How We Work"
              title={
                <>
                  From store concept to <Accent>live checkout</Accent>
                </>
              }
              intro="Four stages, one team, and a clear handover at every step."
            />

            <ol className="relative mt-16 grid grid-cols-1 gap-6 md:grid-cols-4">
              {/* connecting line (desktop) */}
              <div
                aria-hidden="true"
                className="absolute left-[12%] right-[12%] top-7 hidden h-px bg-gradient-to-r from-transparent via-[var(--color-brand-blue)]/40 to-transparent md:block"
              />
              {WORKFLOW_STEPS.map((w, i) => (
                <li
                  key={w.step}
                  className="relative rounded-[24px] border border-[var(--color-border)] bg-white p-7 pt-12 transition duration-300 hover:-translate-y-1 hover:border-[var(--color-brand-blue)]/40 hover:shadow-[0_26px_44px_-28px_rgba(0,115,222,0.5)] motion-reduce:transform-none"
                >
                  <span
                    className={cx(
                      'absolute -top-0 left-7 grid h-14 w-14 -translate-y-1/2 place-items-center rounded-2xl font-[family-name:var(--font-heading)] text-base font-semibold shadow-[0_14px_24px_-12px_rgba(0,26,51,0.4)]',
                      i === WORKFLOW_STEPS.length - 1
                        ? 'bg-[var(--color-orange)] text-white'
                        : 'bg-[var(--color-navy)] text-white'
                    )}
                  >
                    {w.step}
                  </span>
                  <h3 className="text-[1.08rem] font-semibold leading-snug text-[var(--color-navy)]">{w.title}</h3>
                  <p className="mt-3 text-[0.92rem] leading-relaxed text-[var(--color-body-text)]">{w.desc}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ============================ PACKAGES ============================ */}
        <section
          id="plans"
          className="relative overflow-hidden border-t border-[var(--color-border)] bg-white py-[var(--section-py)]"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-0 h-[360px] w-[900px] -translate-x-1/2 rounded-full bg-[var(--color-brand-blue)]/10 blur-[120px]"
          />
          <div className={cx(WRAP, 'relative')}>
            <SectionHeading
              center
              pill="Our Packages"
              title={
                <>
                  Packages built for <Accent>growing online stores</Accent>
                </>
              }
              intro="Choose the plan that fits your catalog size today and scale effortlessly."
            />

            <div className="mt-16 grid grid-cols-1 items-stretch gap-6 lg:grid-cols-3 lg:gap-7">
              {PACKAGES.map((pkg) => (
                <div
                  key={pkg.name}
                  className={cx(
                    'relative flex flex-col rounded-[28px] p-8 transition duration-300 motion-reduce:transform-none lg:p-9',
                    pkg.popular
                      ? 'bg-gradient-to-b from-[#0c2b4d] to-[var(--color-navy)] text-white shadow-[0_44px_80px_-30px_rgba(0,26,51,0.7)] ring-1 ring-white/10 lg:-translate-y-4'
                      : 'border border-[var(--color-border)] bg-[var(--color-page-bg)] text-[var(--color-ink)] hover:-translate-y-1 hover:shadow-[0_30px_50px_-30px_rgba(0,26,51,0.35)]'
                  )}
                >
                  {pkg.popular && (
                    <>
                      <span
                        aria-hidden="true"
                        className="absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-[var(--color-orange)] to-transparent"
                      />
                      <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 rounded-full bg-[var(--color-orange)] px-4 py-1 text-xs font-semibold text-white shadow-[0_10px_20px_-8px_rgba(233,109,1,0.8)]">
                        Popular
                      </span>
                    </>
                  )}

                  <h3 className={cx('text-lg font-semibold', pkg.popular ? 'text-white' : 'text-[var(--color-navy)]')}>
                    {pkg.name}
                  </h3>

                  <div className="mt-4 flex items-baseline gap-2">
                    <span className="font-[family-name:var(--font-heading)] text-[3.4rem] font-semibold leading-none tracking-[-0.04em]">
                      {pkg.price}
                    </span>
                  </div>
                  <p
                    className={cx(
                      'mt-3 border-b pb-6 text-sm',
                      pkg.popular
                        ? 'border-white/15 text-[var(--color-text-on-dark)]'
                        : 'border-[var(--color-border)] text-[var(--color-body-text)]'
                    )}
                  >
                    {pkg.sub}
                  </p>

                  <ul className="my-7 flex flex-1 flex-col gap-3.5">
                    {pkg.features.map((feat) => (
                      <li
                        key={feat.label}
                        className={cx(
                          'flex items-start gap-3 text-[0.92rem] leading-snug',
                          feat.included
                            ? pkg.popular
                              ? 'text-white'
                              : 'text-[var(--color-ink)]'
                            : pkg.popular
                              ? 'text-white/40'
                              : 'text-[var(--color-muted)] opacity-70'
                        )}
                      >
                        <span
                          className={cx(
                            'mt-px grid h-5 w-5 flex-none place-items-center rounded-full',
                            feat.included
                              ? pkg.popular
                                ? 'bg-[var(--color-orange)]/20 text-[var(--color-orange)]'
                                : 'bg-[var(--color-brand-blue)]/12 text-[var(--color-brand-blue)]'
                              : pkg.popular
                                ? 'bg-white/10 text-white/40'
                                : 'bg-black/5 text-[var(--color-muted)]'
                          )}
                        >
                          {feat.included ? <CheckIcon className="h-3 w-3" /> : <DashIcon className="h-3 w-3" />}
                        </span>
                        <span className={feat.included ? '' : 'line-through decoration-current/40'}>{feat.label}</span>
                      </li>
                    ))}
                  </ul>

                  <a
                    href="#contact"
                    className={cx(
                      'group inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold transition duration-300',
                      pkg.popular
                        ? 'bg-[var(--color-orange)] text-white shadow-[0_14px_28px_-10px_rgba(233,109,1,0.7)] hover:bg-[var(--color-orange-hover)]'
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
        <section id="faq" className="py-[var(--section-py)]">
          <div className={cx(WRAP, 'grid grid-cols-1 gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20')}>
            <div className="lg:sticky lg:top-28 lg:self-start">
              <SectionHeading
                pill="Frequently Asked Questions"
                title={
                  <>
                    Everything you <Accent>need to know</Accent>
                  </>
                }
                intro="Have a specific requirement for your online store? Reach out to our team."
              />
              <a
                href="mailto:sales@walstartechnologies.com"
                className="group mt-8 inline-flex items-center gap-2.5 rounded-full border border-[var(--color-navy)]/15 bg-white px-6 py-3.5 text-sm font-semibold text-[var(--color-navy)] transition duration-300 hover:border-[var(--color-brand-blue)] hover:text-[var(--color-brand-blue)]"
              >
                sales@walstartechnologies.com
                <ArrowIcon className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
              </a>
            </div>

            <div className="flex flex-col gap-3">
              {FAQS.map((item) => (
                <details
                  key={item.q}
                  className="group rounded-[20px] border border-[var(--color-border)] bg-white px-6 py-5 transition duration-300 open:border-[var(--color-brand-blue)]/35 open:shadow-[0_24px_40px_-30px_rgba(0,115,222,0.5)] md:px-7"
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-[family-name:var(--font-heading)] text-[1.05rem] font-semibold text-[var(--color-navy)] [&::-webkit-details-marker]:hidden">
                    <span>{item.q.replace(/^\d+\.\s*/, '')}</span>
                    <span
                      aria-hidden="true"
                      className="grid h-9 w-9 flex-none place-items-center rounded-full bg-[var(--color-sky-soft)] text-xl font-light leading-none text-[var(--color-brand-blue)] transition duration-300 group-open:rotate-45 group-open:bg-[var(--color-brand-blue)] group-open:text-white"
                    >
                      +
                    </span>
                  </summary>
                  <p className="mt-4 max-w-[62ch] text-[0.95rem] leading-relaxed text-[var(--color-body-text)]">
                    {item.a}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* ============================ BOTTOM CTA ============================ */}
        <section id="contact" className="pb-24">
          <div className={WRAP}>
            <div className="relative overflow-hidden rounded-[36px] bg-gradient-to-br from-[#0a4aa8] via-[#0b3a7a] to-[var(--color-navy)] p-10 text-white md:p-16">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-20 -top-24 h-[360px] w-[360px] rounded-full bg-[var(--color-orange)]/35 blur-[100px]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-32 left-1/3 h-[300px] w-[420px] rounded-full bg-[#4aa3ff]/25 blur-[100px]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-40 [background-image:linear-gradient(to_right,rgba(255,255,255,0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.06)_1px,transparent_1px)] [background-size:48px_48px] [mask-image:linear-gradient(to_left,black,transparent_75%)]"
              />

              <div className="relative flex flex-wrap items-center justify-between gap-10">
                <div className="max-w-[640px]">
                  <h2 className="section-heading !text-white">
                    Ready to launch or scale your <Accent dark>eCommerce store?</Accent>
                  </h2>
                  <p className="section-description mt-4 max-w-[48ch] !text-[var(--color-text-on-dark)]">
                    Tell us about your products and goals, and we&apos;ll send a tailored plan within one
                    business day.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-4">
                  <Link
                    href="mailto:sales@walstartechnologies.com"
                    className="group inline-flex items-center gap-2.5 rounded-full bg-[var(--color-orange)] px-8 py-4 text-base font-semibold text-white shadow-[0_18px_36px_-12px_rgba(233,109,1,0.8)] transition duration-300 hover:-translate-y-0.5 hover:bg-[var(--color-orange-hover)] motion-reduce:transform-none"
                  >
                    Book a Free Consultation
                    <ArrowIcon className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                  </Link>
                  <a
                    href="#plans"
                    className="inline-flex items-center rounded-full border border-white/30 px-7 py-4 text-base font-semibold text-white transition duration-300 hover:bg-white/10"
                  >
                    See packages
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
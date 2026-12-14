'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { WalstarCompactHeader } from '@/components/common/WalstarBranding';
import { WalstarFooter } from '@/components/layout/WalstarFooter';
import type { SiteSetting } from '@/types/strapi';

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

const CAPABILITIES = [
  {
    title: 'Custom Storefront UI/UX',
    desc: 'Conversion-focused product pages, intuitive navigation, and mobile-first checkout flows.',
  },
  {
    title: 'WordPress & Shopify Builds',
    desc: 'Flexible WooCommerce or Shopify architectures tailored to your catalog size and growth goals.',
  },
  {
    title: 'Secure Payment Gateways',
    desc: 'Seamless integration with trusted global payment providers for safe, friction-free checkout.',
  },
  {
    title: 'Inventory & Category Setup',
    desc: 'Structured product collections, SKU management, and real-time stock tracking.',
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

  return (
    <div className="min-h-screen bg-[var(--color-page-bg)] text-[var(--color-ink)]">
      <div
        className="fixed top-0 left-0 z-50 h-[3px] bg-[var(--color-orange)] transition-[width] duration-75"
        style={{ width: `${scrollProgress}%` }}
      />

      {siteSetting && (
        <div className="sticky top-0 z-40 border-b border-[var(--color-border)] bg-white/90 backdrop-blur-md">
          <WalstarCompactHeader
            siteSetting={siteSetting}
            currentPath="/ecommerce-retail"
          />
        </div>
      )}

      <main>
        {/* HERO SECTION */}
        <section className="relative overflow-hidden pt-20 pb-20 md:pt-28 md:pb-28">
          <div
            aria-hidden
            className="pointer-events-none absolute -top-24 right-0 h-[520px] w-[720px] rounded-full opacity-40 blur-3xl"
            style={{
              background:
                'radial-gradient(circle, rgba(47,128,255,0.22) 0%, rgba(233,109,1,0.08) 55%, transparent 75%)',
            }}
          />

          <div className="mx-auto grid w-[90%] max-w-[1440px] grid-cols-1 items-center gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
            <div>
              <span className="section-pill">eCommerce &amp; Retail Solutions</span>
              <h1 className="mt-2 font-[var(--font-heading)] text-[clamp(2.3rem,4.6vw,4.1rem)] font-bold leading-[1.08] tracking-[-0.025em] text-[var(--color-navy)]">
                Grow Your Retail Business With a High-Performance eCommerce Website
              </h1>
              <p className="mt-6 max-w-[52ch] text-[1.08rem] leading-[1.7] text-[var(--color-body-text)]">
                Custom-built eCommerce solutions for retail brands and online stores focused on
                delivering seamless shopping experiences and increasing conversions.
              </p>

              <div className="mt-7 flex flex-wrap gap-2.5">
                {[
                  'Mobile-Friendly Shopping Experience',
                  'Secure Payment Gateway Integration',
                  'Fast Loading & Scalable Infrastructure',
                  'Inventory Management Support',
                ].map((item) => (
                  <span
                    key={item}
                    className="inline-flex items-center gap-2 rounded-full border border-[var(--color-border)] bg-white px-4 py-1.5 text-[0.85rem] font-medium text-[var(--color-ink)] shadow-xs"
                  >
                    <span className="font-bold text-[var(--color-brand-blue)]">&#10003;</span>
                    {item}
                  </span>
                ))}
              </div>

              <div className="mt-9 flex flex-wrap items-center gap-4">
                <a
                  href="#contact"
                  className="inline-flex items-center justify-center rounded-full bg-[var(--color-navy)] px-7 py-3.5 text-[0.95rem] font-semibold text-white transition hover:-translate-y-0.5 hover:bg-[var(--color-brand-blue)]"
                >
                  Speak With Our Team
                </a>
                <a
                  href="#work"
                  className="inline-flex items-center justify-center rounded-full border border-[var(--color-border)] bg-white px-7 py-3.5 text-[0.95rem] font-semibold text-[var(--color-ink)] transition hover:border-[var(--color-brand-blue)] hover:text-[var(--color-brand-blue)]"
                >
                  View Portfolio
                </a>
              </div>
            </div>

            <div className="overflow-hidden rounded-[24px] border border-[var(--color-border)] bg-white p-3 shadow-[0_24px_60px_-20px_rgba(0,26,51,0.18)]">
              <img
                src="https://walstartechnologies.com/wp-content/uploads/2026/05/Retail-Business-1024x819.webp"
                alt="eCommerce and Retail website showcase"
                className="h-auto w-full rounded-[18px] object-cover"
              />
            </div>
          </div>
        </section>

        {/* SERVICE INTRODUCTION & OVERVIEW */}
        <section className="border-y border-[var(--color-border)] bg-white py-[var(--section-py)]">
          <div className="mx-auto grid w-[90%] max-w-[1440px] grid-cols-1 items-center gap-14 lg:grid-cols-2 lg:gap-20">
            <div>
              <span className="section-pill">Platform Expertise</span>
              <h2 className="font-[var(--font-heading)] text-[clamp(2rem,3.4vw,3rem)] font-bold leading-[1.15] tracking-[-0.02em] text-[var(--color-navy)]">
                WordPress &amp; Shopify Websites for eCommerce &amp; Retail Businesses
              </h2>
              <p className="mt-4 max-w-[54ch] text-[1rem] leading-[1.65] text-[var(--color-body-text)]">
                We design high-converting websites for online stores, retail brands, wholesalers,
                and eCommerce businesses - built to attract customers, showcase products, and
                increase online sales globally.
              </p>

              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                {CAPABILITIES.map((cap) => (
                  <div
                    key={cap.title}
                    className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-page-bg)] p-5 transition hover:border-[var(--color-brand-blue)]"
                  >
                    <h3 className="font-semibold text-[var(--color-navy)]">{cap.title}</h3>
                    <p className="mt-1.5 text-sm text-[var(--color-body-text)]">{cap.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <img
                src="https://walstartechnologies.com/wp-content/uploads/2026/05/full-shot-woman-looking-clothes-thrift-shop.webp"
                alt="Retail shopping experience"
                className="h-72 w-full rounded-[20px] object-cover shadow-md"
              />
              <img
                src="https://walstartechnologies.com/wp-content/uploads/2026/05/online-shopping-cart-e-commers-concept-1024x692.webp"
                alt="Online shopping cart e-commerce concept"
                className="mt-8 h-72 w-full rounded-[20px] object-cover shadow-md"
              />
            </div>
          </div>
        </section>

        {/* CHALLENGES & SOLUTIONS */}
        <section className="py-[var(--section-py)]">
          <div className="mx-auto w-[90%] max-w-[1440px]">
            <span className="section-pill">Challenges &amp; Solutions</span>
            <h2 className="font-[var(--font-heading)] text-[clamp(2rem,3.4vw,3rem)] font-bold leading-[1.15] tracking-[-0.02em] text-[var(--color-navy)]">
              Built to solve modern retail bottlenecks
            </h2>

            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
              {CHALLENGES.map((item) => (
                <div
                  key={item.num}
                  className="rounded-[24px] border border-[var(--color-border)] bg-white p-8 shadow-xs"
                >
                  <span className="font-[var(--font-heading)] text-3xl font-bold text-[var(--color-orange)]">
                    {item.num}
                  </span>
                  <h3 className="mt-4 text-lg font-semibold text-[var(--color-navy)]">
                    {item.problem}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--color-body-text)]">
                    {item.solution}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* PORTFOLIO - SCROLL-DRIVEN HORIZONTAL SHOWCASE */}
        <section
          id="work"
          ref={portfolioSectionRef}
          aria-label="Portfolio"
          className="relative bg-white py-20 md:h-[260vh] md:py-0"
        >
          <div className="md:sticky md:top-0 md:flex md:h-screen md:flex-col md:justify-center md:overflow-hidden">
            <div className="mx-auto mb-9 w-[90%] max-w-[1440px]">
              <span className="section-pill">Our Portfolio</span>
              <h2 className="font-[var(--font-heading)] text-[clamp(2rem,3.4vw,3rem)] font-bold leading-[1.15] tracking-[-0.02em] text-[var(--color-navy)]">
                Our eCommerce &amp; Retail Website Portfolio
              </h2>
              <p className="mt-3 max-w-[60ch] text-[1rem] text-[var(--color-body-text)]">
                Explore some of the high-performing eCommerce and retail websites we've designed and
                developed for online stores, retail brands, and growing businesses.
              </p>
            </div>

            <div
              ref={trackRef}
              className="flex snap-x snap-mandatory gap-6 overflow-x-auto px-[5%] pb-4 md:overflow-visible md:pb-0 md:pl-[max(5%,calc((100vw-1440px)/2))] md:will-change-transform"
              style={{ transform: `translateX(${portfolioTranslate}px)` }}
            >
              {PORTFOLIO_ITEMS.map((item) => (
                <div key={item.title} className="w-[min(440px,80vw)] shrink-0 snap-start">
                  <div className="relative h-[260px] overflow-hidden rounded-[20px] border border-[var(--color-border)] bg-[var(--color-navy)] shadow-sm">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="h-full w-full object-cover object-top transition duration-500 hover:scale-105"
                    />
                  </div>
                  <h3 className="mt-4 text-lg font-semibold text-[var(--color-navy)]">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[var(--color-body-text)]">{item.subtitle}</p>
                </div>
              ))}
            </div>

            <div className="mx-auto mt-8 hidden w-[90%] max-w-[1440px] md:block">
              <div className="h-[3px] w-full overflow-hidden rounded-full bg-[var(--color-border)]">
                <div
                  className="h-full bg-[var(--color-orange)] transition-[width] duration-75"
                  style={{ width: `${portfolioProgress}%` }}
                />
              </div>
            </div>
          </div>
        </section>

        {/* WORKFLOW SECTION */}
        <section className="py-[var(--section-py)]">
          <div className="mx-auto w-[90%] max-w-[1440px]">
            <span className="section-pill">How We Work</span>
            <h2 className="font-[var(--font-heading)] text-[clamp(2rem,3.4vw,3rem)] font-bold leading-[1.15] tracking-[-0.02em] text-[var(--color-navy)]">
              From store concept to live checkout
            </h2>

            <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-4">
              {WORKFLOW_STEPS.map((w) => (
                <div
                  key={w.step}
                  className="relative rounded-[20px] border border-[var(--color-border)] bg-white p-6"
                >
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[var(--color-sky-soft)] font-[var(--font-heading)] text-sm font-bold text-[var(--color-brand-blue)]">
                    {w.step}
                  </span>
                  <h3 className="mt-4 font-semibold text-[var(--color-navy)]">{w.title}</h3>
                  <p className="mt-2 text-sm text-[var(--color-body-text)]">{w.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* PACKAGES SECTION */}
        <section id="plans" className="border-t border-[var(--color-border)] bg-white py-[var(--section-py)]">
          <div className="mx-auto w-[90%] max-w-[1440px]">
            <span className="section-pill">Our Packages</span>
            <h2 className="font-[var(--font-heading)] text-[clamp(2rem,3.4vw,3rem)] font-bold leading-[1.15] tracking-[-0.02em] text-[var(--color-navy)]">
              Packages built for growing online stores
            </h2>
            <p className="mt-3 max-w-[54ch] text-[1rem] text-[var(--color-body-text)]">
              Choose the plan that fits your catalog size today and scale effortlessly.
            </p>

            <div className="mt-14 grid grid-cols-1 items-stretch gap-6 lg:grid-cols-3">
              {PACKAGES.map((pkg) => (
                <div
                  key={pkg.name}
                  className={`flex flex-col rounded-[24px] border p-8 transition ${
                    pkg.popular
                      ? 'border-[var(--color-navy)] bg-[var(--color-navy)] text-white shadow-xl lg:-translate-y-3'
                      : 'border-[var(--color-border)] bg-[var(--color-page-bg)] text-[var(--color-ink)]'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <h3 className="text-base font-semibold">{pkg.name}</h3>
                    {pkg.popular && (
                      <span className="rounded-full bg-[var(--color-orange)] px-3 py-0.5 text-xs font-semibold text-white">
                        Popular
                      </span>
                    )}
                  </div>

                  <div className="mt-3 font-[var(--font-heading)] text-5xl font-bold tracking-[-0.03em]">
                    {pkg.price}
                  </div>
                  <div
                    className={`mt-1 border-b pb-5 text-sm ${
                      pkg.popular
                        ? 'border-white/15 text-[var(--color-text-on-dark)]'
                        : 'border-[var(--color-border)] text-[var(--color-body-text)]'
                    }`}
                  >
                    {pkg.sub}
                  </div>

                  <ul className="my-6 flex flex-1 flex-col gap-3">
                    {pkg.features.map((feat) => (
                      <li
                        key={feat.label}
                        className={`flex items-center gap-2.5 text-sm ${
                          feat.included
                            ? pkg.popular
                              ? 'text-white'
                              : 'text-[var(--color-ink)]'
                            : pkg.popular
                              ? 'text-white/45'
                              : 'text-[var(--color-muted)] opacity-60'
                        }`}
                      >
                        <span
                          className={`font-bold ${
                            feat.included
                              ? pkg.popular
                                ? 'text-[var(--color-orange)]'
                                : 'text-[var(--color-brand-blue)]'
                              : ''
                          }`}
                        >
                          {feat.included ? '&#10003;' : '-'}
                        </span>
                        {feat.label}
                      </li>
                    ))}
                  </ul>

                  <a
                    href="#contact"
                    className={`inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-semibold transition ${
                      pkg.popular
                        ? 'bg-[var(--color-orange)] text-white hover:bg-[var(--color-orange-hover)]'
                        : 'border border-[var(--color-border)] bg-white text-[var(--color-ink)] hover:border-[var(--color-brand-blue)] hover:text-[var(--color-brand-blue)]'
                    }`}
                  >
                    {pkg.cta}
                  </a>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ SECTION */}
        <section id="faq" className="py-[var(--section-py)]">
          <div className="mx-auto grid w-[90%] max-w-[1440px] grid-cols-1 gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
            <div>
              <span className="section-pill">Frequently Asked Questions</span>
              <h2 className="font-[var(--font-heading)] text-[clamp(2rem,3.4vw,3rem)] font-bold leading-[1.15] tracking-[-0.02em] text-[var(--color-navy)]">
                Everything you need to know
              </h2>
              <p className="mt-3 text-[1rem] text-[var(--color-body-text)]">
                Have a specific requirement for your online store? Reach out to our team.
              </p>
            </div>

            <div className="border-t border-[var(--color-border)]">
              {FAQS.map((item) => (
                <details
                  key={item.q}
                  className="group border-b border-[var(--color-border)] py-5"
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-[var(--font-heading)] text-lg font-semibold text-[var(--color-navy)]">
                    <span>{item.q}</span>
                    <span className="text-2xl font-light text-[var(--color-brand-blue)] transition-transform group-open:rotate-45">
                      +
                    </span>
                  </summary>
                  <p className="mt-3 max-w-[58ch] text-sm leading-relaxed text-[var(--color-body-text)]">
                    {item.a}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* BOTTOM CTA */}
        <section id="contact" className="pb-24">
          <div className="mx-auto w-[90%] max-w-[1440px]">
            <div className="flex flex-wrap items-center justify-between gap-8 rounded-[32px] bg-gradient-to-br from-[var(--color-brand-blue)] to-[var(--color-navy)] p-10 text-white md:p-16">
              <div>
                <h2 className="font-[var(--font-heading)] text-[clamp(1.8rem,3vw,2.6rem)] font-bold leading-[1.15]">
                  Ready to launch or scale your eCommerce store?
                </h2>
                <p className="mt-3 max-w-[46ch] text-[var(--color-text-on-dark)]">
                  Tell us about your products and goals, and we'll send a tailored plan within one
                  business day.
                </p>
              </div>
              <Link
                href="mailto:sales@walstartechnologies.com"
                className="inline-flex items-center justify-center rounded-full bg-[var(--color-orange)] px-8 py-4 text-base font-semibold text-white transition hover:-translate-y-0.5 hover:bg-[var(--color-orange-hover)]"
              >
                Book a Free Consultation
              </Link>
            </div>
          </div>
        </section>
      </main>

      <WalstarFooter />
    </div>
  );
}

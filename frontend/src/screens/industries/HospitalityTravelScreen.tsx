'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { IndustryHero } from '@/components/industries/IndustryHero';
import { WalstarFooter } from '@/components/layout/WalstarFooter';
import type { FooterData, NavbarData, ProductItem, ServiceItem, SiteSetting } from '@/types/strapi';

const PORTFOLIO_ITEMS = [
  {
    title: 'Bloom Field Bali',
    subtitle: 'Travel & Hospitality',
    image: 'https://walstartechnologies.com/wp-content/uploads/2026/05/bloomfieldbali-1024x491.png',
  },
  {
    title: 'Rocky Point Owner Direct',
    subtitle: 'Vacation Rentals',
    image: 'https://walstartechnologies.com/wp-content/uploads/2026/05/rockypointownerdirect-1024x491.png',
  },
  {
    title: 'Clemonte Hotel',
    subtitle: 'Hotel & Hospitality',
    image: 'https://walstartechnologies.com/wp-content/uploads/2026/05/clemonte-1024x491.png',
  },
  {
    title: 'Ecos Travel',
    subtitle: 'Travel Agency | WordPress',
    image: 'https://walstartechnologies.com/wp-content/uploads/2026/05/travel-trip-vacation-holiday-journey-tourism-1024x646.webp',
  },
  {
    title: 'Etched By Travel',
    subtitle: 'Travel & Tourism | WordPress',
    image: 'https://walstartechnologies.com/wp-content/uploads/2026/05/two-women-are-holding-map-while-waiting-train-tourism-concept-1024x683.webp',
  },
];

const PACKAGES = [
  {
    name: 'Starter',
    price: '$299',
    sub: '10 Tour Packages | 5-7 Days Delivery',
    popular: false,
    cta: 'Choose Starter',
    features: [
      { label: 'Mobile Responsive', included: true },
      { label: 'Basic SEO', included: true },
      { label: '10 Tour Packages Upload', included: true },
      { label: '5 Destination Pages Setup', included: true },
      { label: 'Basic Testimonials & Reviews', included: true },
      { label: '1 Booking / Inquiry Form', included: true },
      { label: 'Security & Backup', included: true },
      { label: 'WhatsApp Integration', included: false },
      { label: 'SEO Optimization Plus', included: false },
      { label: '1 Revision Round | 7 Days Support', included: true },
    ],
  },
  {
    name: 'Business',
    price: '$499',
    sub: '25 Tour Packages | 10-14 Days Delivery',
    popular: true,
    cta: 'Choose Business',
    features: [
      { label: 'Mobile Responsive', included: true },
      { label: 'Basic SEO', included: true },
      { label: '25 Tour Packages Upload', included: true },
      { label: '15 Destination Pages Setup', included: true },
      { label: 'Advanced Testimonials & Reviews', included: true },
      { label: '5 Booking / Inquiry Forms', included: true },
      { label: 'WhatsApp Integration', included: true },
      { label: 'Security & Backup', included: true },
      { label: 'SEO Optimization Plus', included: false },
      { label: '2 Revision Rounds | 15 Days Support', included: true },
    ],
  },
  {
    name: 'Professional',
    price: '$699',
    sub: '20+ Tour Packages | 14-21 Days Delivery',
    popular: false,
    cta: 'Choose Professional',
    features: [
      { label: 'Mobile Responsive', included: true },
      { label: 'SEO Optimization Plus', included: true },
      { label: '20+ Tour Packages Upload', included: true },
      { label: '30 Destination Pages Setup', included: true },
      { label: 'Premium Testimonials & Reviews', included: true },
      { label: 'Unlimited Booking / Inquiry Forms', included: true },
      { label: 'WhatsApp Integration', included: true },
      { label: 'Security & Backup', included: true },
      { label: '3 Revision Rounds | 30 Days Support', included: true },
    ],
  },
];

const TESTIMONIALS = [
  {
    quote:
      'Walstar transformed our resort website into a high-converting booking engine. Direct room inquiries doubled within the first two months.',
    author: 'Marco Rossi',
    role: 'Managing Director, Clemonte Hotel',
  },
  {
    quote:
      'Our Bali tour packages now look extraordinary on mobile. Travelers can browse itineraries and message our team on WhatsApp in seconds.',
    author: 'Putu Wijaya',
    role: 'Founder, Bloom Field Bali',
  },
  {
    quote:
      'Clean design, fast loading, and seamless property inquiry forms. Walstar delivered our vacation rental platform ahead of schedule.',
    author: 'Elena Vance',
    role: 'Operations Lead, Rocky Point Owner Direct',
  },
  {
    quote:
      'From SEO structure to custom destination pages, every detail was handled with care. Our organic travel leads have grown steadily.',
    author: 'Carlos Mendez',
    role: 'Director, Ecos Travel',
  },
  {
    quote:
      'The team understood our boutique travel brand immediately and built a WordPress experience that feels effortless for our clients.',
    author: 'Sophia Laurent',
    role: 'Co-Founder, Etched By Travel',
  },
];

const FAQS = [
  {
    q: '1. What types of travel and hospitality businesses do you build websites for?',
    a: 'We create websites for travel agencies, tour operators, hotels, resorts, vacation rental businesses, tourism companies, and hospitality brands.',
  },
  {
    q: '2. Can you showcase tour packages and travel destinations on the website?',
    a: 'Yes. We can create dedicated tour package pages and destination pages with detailed itineraries, images, pricing information, and booking options.',
  },
  {
    q: '3. Do you provide booking and inquiry form integration?',
    a: 'Absolutely. We can integrate custom booking forms, inquiry forms, and lead capture forms to help convert website visitors into customers.',
  },
  {
    q: '4. Will my travel website be mobile-friendly and SEO optimized?',
    a: 'Yes. Every website we build is fully responsive and optimized for search engines to help attract more travelers and improve online visibility.',
  },
  {
    q: '5. Can you add customer reviews and WhatsApp integration?',
    a: 'Yes. We can include testimonial and review sections, along with WhatsApp integration, to build trust and make it easier for travelers to contact your team.',
  },
];

export function HospitalityTravelScreen({
  siteSetting,
  navbar,
  services,
  products,
  footer,
}: {
  siteSetting: SiteSetting | null;
  navbar?: NavbarData | null;
  services?: ServiceItem[];
  products?: ProductItem[];
  footer?: FooterData | null;
}) {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [overlapProgress, setOverlapProgress] = useState(0);
  const [portfolioProgress, setPortfolioProgress] = useState(0);
  const [portfolioTranslate, setPortfolioTranslate] = useState(0);
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const portfolioSectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let targetTranslate = 0;
    let currentTranslate = 0;
    let rafId = 0;

    const handleScroll = () => {
      const y = window.scrollY;
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(maxScroll > 0 ? Math.min(100, (y / maxScroll) * 100) : 0);

      const flattenThreshold = Math.max(window.innerHeight * 0.85, 1);
      setOverlapProgress(Math.min(1, Math.max(0, y / flattenThreshold)));

      if (window.innerWidth > 760 && portfolioSectionRef.current && trackRef.current) {
        const rect = portfolioSectionRef.current.getBoundingClientRect();
        const startY = window.innerHeight * 0.8;
        const endY = -rect.height * 0.2;
        const total = startY - endY;
        if (total > 0) {
          const p = Math.min(1, Math.max(0, (startY - rect.top) / total));
          const maxTranslate = Math.max(0, trackRef.current.scrollWidth - window.innerWidth + 80);
          setPortfolioProgress(p * 100);
          targetTranslate = -p * maxTranslate;
        }
      } else {
        targetTranslate = 0;
      }
    };

    const tick = () => {
      currentTranslate += (targetTranslate - currentTranslate) * 0.12;
      if (Math.abs(targetTranslate - currentTranslate) > 0.2) {
        setPortfolioTranslate(currentTranslate);
      } else if (currentTranslate !== targetTranslate) {
        currentTranslate = targetTranslate;
        setPortfolioTranslate(currentTranslate);
      }
      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll);
    handleScroll();
    rafId = requestAnimationFrame(tick);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
      cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div className="min-h-screen bg-[var(--color-page-bg)] font-[var(--font-body)] text-[var(--color-ink)]">
      <div
        className="fixed top-0 left-0 z-50 h-[3px] bg-[var(--color-orange)] transition-[width] duration-75"
        style={{ width: `${scrollProgress}%` }}
      />

      <IndustryHero
        siteSetting={siteSetting}
        navbar={navbar}
        services={services}
        products={products}
        currentPath="/hospitality-and-travel-web-solution"
        badge="Hospitality & Travel Web Solutions"
        title="Hospitality & Travel Websites Designed to Increase Bookings & Build Traveler Trust"
        description="Attract more travelers, showcase your destinations, and grow your travel business with modern, fast, and conversion-focused travel websites built for agencies, tour operators, and hospitality brands."
        backgroundImage="https://walstartechnologies.com/wp-content/uploads/2026/05/travel-trip-vacation-holiday-journey-tourism-2048x1293.webp"
        primaryCtaLabel="Speak With Our Team"
        primaryCtaHref="#contact"
        secondaryCtaLabel="Explore Portfolio"
        secondaryCtaHref="#work"
        highlights={[
          'Mobile Responsive Design',
          'Online Booking Integration',
          'SEO Optimized Travel Websites',
          'Fast & Secure Hosting Support',
        ]}
      />

      <main
        className="relative z-10 overflow-hidden bg-[var(--color-page-bg)] shadow-[0_-24px_60px_rgba(0,26,51,0.22)]"
        style={{
          borderTopLeftRadius: `${Math.round(50 * (1 - overlapProgress))}% ${Math.round(90 * (1 - overlapProgress))}px`,
          borderTopRightRadius: `${Math.round(50 * (1 - overlapProgress))}% ${Math.round(90 * (1 - overlapProgress))}px`,
        }}
      >
        {/* INTRO / OVERVIEW - MODERN EDITORIAL BENTO */}
        <section
          id="about"
          className="border-b border-[var(--color-border)] bg-white py-[var(--section-py)]"
        >
          <div className="mx-auto grid w-[90%] max-w-[1440px] grid-cols-1 items-center gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20">
            <div>
              <span className="section-pill">WordPress Travel Solutions</span>
              <h2 className="section-heading text-[var(--color-navy)]">
                WordPress Websites for the{' '}
                <span className="font-[var(--font-accent)] italic font-normal text-[var(--color-brand-blue)]">
                  Hospitality &amp; Travel
                </span>{' '}
                Industry
              </h2>
              <p className="section-lead mt-4 max-w-[54ch] text-[var(--color-body-text)]">
                We design high-performance websites for travel agencies, tour operators, hotels,
                and travel brands - built to generate bookings, capture leads, and showcase
                destinations beautifully.
              </p>

              <div className="mt-8 grid gap-4">
                <div className="group flex items-start gap-4 rounded-2xl border border-[var(--color-border)] bg-[var(--color-page-bg)] p-5 transition duration-300 hover:border-[var(--color-brand-blue)] hover:bg-white hover:shadow-md">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--color-sky-soft)] font-[var(--font-heading)] text-sm font-bold text-[var(--color-brand-blue)]">
                    01
                  </span>
                  <div>
                    <div className="font-[var(--font-heading)] font-semibold text-[var(--color-navy)]">
                      Destination &amp; Itinerary Showcase
                    </div>
                    <div className="mt-1 text-sm text-[var(--color-body-text)]">
                      Rich visual destination pages and structured tour package layouts that inspire
                      travelers to book.
                    </div>
                  </div>
                </div>

                <div className="group flex items-start gap-4 rounded-2xl border border-[var(--color-border)] bg-[var(--color-page-bg)] p-5 transition duration-300 hover:border-[var(--color-brand-blue)] hover:bg-white hover:shadow-md">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--color-sky-soft)] font-[var(--font-heading)] text-sm font-bold text-[var(--color-brand-blue)]">
                    02
                  </span>
                  <div>
                    <div className="font-[var(--font-heading)] font-semibold text-[var(--color-navy)]">
                      Seamless Booking &amp; Inquiry Flows
                    </div>
                    <div className="mt-1 text-sm text-[var(--color-body-text)]">
                      Custom booking forms, WhatsApp chat, and lead capture built for high conversion.
                    </div>
                  </div>
                </div>

                <div className="group flex items-start gap-4 rounded-2xl border border-[var(--color-border)] bg-[var(--color-page-bg)] p-5 transition duration-300 hover:border-[var(--color-brand-blue)] hover:bg-white hover:shadow-md">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--color-sky-soft)] font-[var(--font-heading)] text-sm font-bold text-[var(--color-brand-blue)]">
                    03
                  </span>
                  <div>
                    <div className="font-[var(--font-heading)] font-semibold text-[var(--color-navy)]">
                      Fast, Secure &amp; SEO-Ready
                    </div>
                    <div className="mt-1 text-sm text-[var(--color-body-text)]">
                      Optimized for search engines and mobile travelers worldwide.
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative grid grid-cols-2 gap-5">
              <img
                src="https://walstartechnologies.com/wp-content/uploads/2026/05/couple-doing-selfie-street-768x1152.webp"
                alt="Travelers exploring destination"
                className="h-80 w-full rounded-[24px] object-cover shadow-lg transition duration-500 hover:-translate-y-1.5"
              />
              <img
                src="https://walstartechnologies.com/wp-content/uploads/2026/05/two-women-are-holding-map-while-waiting-train-tourism-concept-1024x683.webp"
                alt="Tourists planning travel route with map"
                className="mt-10 h-80 w-full rounded-[24px] object-cover shadow-lg transition duration-500 hover:-translate-y-1.5"
              />
              <div className="col-span-2 flex items-center justify-between rounded-2xl border border-[var(--color-border)] bg-[var(--color-page-bg)] px-6 py-4">
                <div>
                  <div className="font-[var(--font-heading)] text-sm font-semibold text-[var(--color-navy)]">
                    Conversion-Focused Travel UX
                  </div>
                  <div className="text-xs text-[var(--color-body-text)]">
                    Built for tour operators, resorts &amp; agencies
                  </div>
                </div>
                <span className="rounded-full bg-[var(--color-navy)] px-4 py-1.5 text-xs font-semibold text-white">
                  WordPress
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* PORTFOLIO - COMPACT SMOOTH SCROLL-DRIVEN HORIZONTAL SHOWCASE (NO EXTRA GAP) */}
        <section
          id="work"
          ref={portfolioSectionRef}
          aria-label="Portfolio"
          className="relative overflow-hidden py-[var(--section-py)]"
        >
          <div>
            <div className="mx-auto mb-8 w-[90%] max-w-[1440px]">
              <span className="section-pill">Our Portfolio</span>
              <h2 className="section-heading text-[var(--color-navy)]">
                Our Hospitality &amp; Travel{' '}
                <span className="font-[var(--font-accent)] italic font-normal text-[var(--color-brand-blue)]">
                  Portfolio
                </span>
              </h2>
              <p className="section-lead mt-3 max-w-[58ch] text-[var(--color-body-text)]">
                Explore some of the professional travel industry websites we've designed and
                developed for travel agencies, tour operators, and tourism businesses.
              </p>
            </div>

            <div
              ref={trackRef}
              className="flex snap-x snap-mandatory gap-6 overflow-x-auto px-[5%] pb-4 md:overflow-visible md:pb-0 md:pl-[max(5%,calc((100vw-1440px)/2))] md:will-change-transform"
              style={{ transform: `translate3d(${portfolioTranslate}px, 0, 0)` }}
            >
              {PORTFOLIO_ITEMS.map((item) => (
                <div
                  key={item.title}
                  className="group w-[min(420px,82vw)] shrink-0 snap-start"
                >
                  <div className="relative h-[260px] overflow-hidden rounded-[22px] border border-[var(--color-border)] bg-[var(--color-navy)] shadow-sm transition duration-500 group-hover:-translate-y-1.5 group-hover:shadow-xl">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="h-full w-full object-cover object-top transition duration-500 group-hover:scale-105"
                    />
                  </div>
                  <h3 className="mt-4 font-[var(--font-heading)] text-lg font-semibold text-[var(--color-navy)]">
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

        {/* PACKAGES SECTION */}
        <section
          id="plans"
          className="border-t border-[var(--color-border)] bg-[#F3F4F6] py-[var(--section-py)]"
        >
          <div className="mx-auto w-[90%] max-w-[1440px]">
            <span className="section-pill">Our Packages</span>
            <h2 className="section-heading text-[var(--color-navy)]">
              Packages tailored for{' '}
              <span className="font-[var(--font-accent)] italic font-normal text-[var(--color-brand-blue)]">
                travel &amp; hospitality
              </span>
            </h2>
            <p className="section-lead mt-3 max-w-[54ch] text-[var(--color-body-text)]">
              Pick the package that fits your destinations and tour catalog today.
            </p>

            <div className="mt-14 grid grid-cols-1 items-stretch gap-6 lg:grid-cols-3">
              {PACKAGES.map((pkg) => (
                <div
                  key={pkg.name}
                  className={`flex flex-col rounded-[28px] border p-9 transition duration-300 hover:-translate-y-1.5 ${
                    pkg.popular
                      ? 'border-[var(--color-navy)] bg-[var(--color-navy)] text-white shadow-[0_28px_60px_-18px_rgba(0,26,51,0.38)] lg:-translate-y-3'
                      : 'border-[var(--color-border)] bg-white text-[var(--color-ink)] shadow-[0_12px_32px_-12px_rgba(0,26,51,0.08)] hover:shadow-[0_24px_48px_-16px_rgba(0,26,51,0.14)]'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <h3 className="font-[var(--font-heading)] text-base font-semibold">
                      {pkg.name}
                    </h3>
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
                          className={`inline-flex shrink-0 items-center justify-center font-bold ${
                            feat.included
                              ? pkg.popular
                                ? 'text-[var(--color-orange)]'
                                : 'text-[var(--color-brand-blue)]'
                              : ''
                          }`}
                        >
                          {feat.included ? (
                            <svg className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                              <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                            </svg>
                          ) : (
                            '-'
                          )}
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

        {/* MODERN CLIENT TESTIMONIALS */}
        <section className="py-[var(--section-py)]">
          <div className="mx-auto w-[90%] max-w-[1440px]">
            <div className="grid grid-cols-1 gap-8 rounded-[32px] border border-[var(--color-border)] bg-white p-8 shadow-sm lg:grid-cols-[1.2fr_0.8fr] lg:p-14">
              <div className="flex flex-col justify-between">
                <div>
                  <span className="section-pill">What Our Clients Say</span>
                  <blockquote className="mt-4 font-[var(--font-heading)] text-[clamp(1.45rem,2.4vw,2.1rem)] font-semibold leading-[1.35] text-[var(--color-navy)]">
                    &ldquo;{TESTIMONIALS[activeTestimonial].quote}&rdquo;
                  </blockquote>
                </div>

                <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--color-border)] pt-6">
                  <div className="flex items-center gap-3.5">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-[var(--color-brand-blue)] to-[var(--color-navy)] font-[var(--font-heading)] font-bold text-white">
                      {TESTIMONIALS[activeTestimonial].author.charAt(0)}
                    </div>
                    <div>
                      <div className="font-semibold text-[var(--color-navy)]">
                        {TESTIMONIALS[activeTestimonial].author}
                      </div>
                      <div className="text-sm text-[var(--color-body-text)]">
                        {TESTIMONIALS[activeTestimonial].role}
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-5 text-xs font-medium text-[var(--color-body-text)]">
                    <span><strong className="text-[var(--color-navy)]">Trustpilot</strong> 5.0</span>
                    <span><strong className="text-[var(--color-navy)]">Google</strong> 5.0</span>
                    <span><strong className="text-[var(--color-navy)]">Clutch</strong> 5.0</span>
                    <span><strong className="text-[var(--color-navy)]">GoodFirms</strong> 5.0</span>
                  </div>
                </div>
              </div>

              <div className="flex flex-col justify-center gap-2.5">
                {TESTIMONIALS.map((t, idx) => {
                  const active = idx === activeTestimonial;
                  return (
                    <button
                      key={t.author}
                      type="button"
                      onClick={() => setActiveTestimonial(idx)}
                      className={`flex items-center justify-between rounded-2xl border px-5 py-4 text-left transition ${
                        active
                          ? 'border-[var(--color-navy)] bg-[var(--color-navy)] text-white shadow-md'
                          : 'border-[var(--color-border)] bg-[var(--color-page-bg)] text-[var(--color-ink)] hover:border-[var(--color-brand-blue)]'
                      }`}
                    >
                      <div>
                        <div className="font-[var(--font-heading)] font-semibold">{t.author}</div>
                        <div
                          className={`text-xs ${
                            active ? 'text-[var(--color-text-on-dark)]' : 'text-[var(--color-body-text)]'
                          }`}
                        >
                          {t.role}
                        </div>
                      </div>
                      <span className={active ? 'text-[var(--color-orange)]' : 'text-[var(--color-muted)]'}>
                        &rarr;
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* SMOOTH MODERN FAQ SECTION WITH WATERMARK AT TOP 85% */}
        <section id="faq" className="relative overflow-hidden py-[var(--section-py)] pb-24">
          <div
            aria-hidden
            className="pointer-events-none absolute top-[85%] left-6 select-none whitespace-nowrap text-left text-[clamp(1.75rem,4.2vw,4rem)] leading-none text-[var(--color-navy)]/[0.05]"
            style={{
              fontFamily: "'Brush Script MT', 'Lucida Handwriting', 'Snell Roundhand', 'Segoe Script', cursive",
            }}
          >
            Frequently Asked Questions
          </div>

          <div className="relative z-10 mx-auto grid w-[90%] max-w-[1440px] grid-cols-1 gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
            <div>
              <span className="section-pill">Frequently Asked Questions</span>
              <h2 className="section-heading text-[var(--color-navy)]">
                Questions we hear{' '}
                <span className="font-[var(--font-accent)] italic font-normal text-[var(--color-brand-blue)]">
                  often
                </span>
              </h2>
              <p className="section-lead mt-3 text-[var(--color-body-text)]">
                Have a custom requirement for your travel or hospitality website? Reach out to our
                team.
              </p>
            </div>

            <div className="space-y-3">
              {FAQS.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={item.q}
                    className={`rounded-2xl border bg-white px-6 transition-colors duration-300 ${
                      isOpen
                        ? 'border-[var(--color-brand-blue)] shadow-sm'
                        : 'border-[var(--color-border)] hover:border-[var(--color-brand-blue)]/50'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between gap-4 py-5 text-left font-[var(--font-heading)] text-lg font-semibold text-[var(--color-navy)]"
                    >
                      <span>{item.q}</span>
                      <span
                        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[var(--color-sky-soft)] text-xl font-light text-[var(--color-brand-blue)] transition-transform duration-300 ${
                          isOpen ? 'rotate-45 bg-[var(--color-brand-blue)] text-white' : ''
                        }`}
                      >
                        +
                      </span>
                    </button>
                    <div
                      className={`grid transition-all duration-300 ease-out ${
                        isOpen ? 'grid-rows-[1fr] pb-5 opacity-100' : 'grid-rows-[0fr] opacity-0'
                      }`}
                    >
                      <div className="overflow-hidden">
                        <p className="max-w-[60ch] text-sm leading-relaxed text-[var(--color-body-text)]">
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

        {/* BOTTOM CTA */}
        <section id="contact" className="pb-24">
          <div className="mx-auto w-[90%] max-w-[1440px]">
            <div className="flex flex-wrap items-center justify-between gap-8 rounded-[32px] bg-gradient-to-br from-[var(--color-brand-blue)] to-[var(--color-navy)] p-10 text-white md:p-16">
              <div>
                <h2 className="font-[var(--font-heading)] text-[clamp(1.8rem,3vw,2.6rem)] font-bold leading-[1.15]">
                  Ready to grow your travel &amp; hospitality bookings?
                </h2>
                <p className="mt-3 max-w-[46ch] text-[var(--color-text-on-dark)]">
                  Tell us about your destinations and goals, and we'll send a tailored plan within
                  one business day.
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

      <WalstarFooter footer={footer ?? undefined} siteSetting={siteSetting ?? undefined} />
    </div>
  );
}

'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { WalstarCompactHeader } from '@/components/common/WalstarBranding';
import { WalstarFooter } from '@/components/layout/WalstarFooter';
import type { SiteSetting } from '@/types/strapi';

const PORTFOLIO_ITEMS = [
  {
    title: 'Nuvo Health',
    subtitle: 'Multi-speciality clinic',
    headline: 'Exceptional care beyond expectations',
    image: 'https://walstartechnologies.com/wp-content/uploads/2026/05/Screenshot_19-1024x495.png',
  },
  {
    title: 'West Coast Spine Center',
    subtitle: 'Orthopaedics and imaging',
    headline: 'West Coast Spine Center',
    image: 'https://walstartechnologies.com/wp-content/uploads/2026/05/Screenshot_18-1024x494.png',
  },
  {
    title: 'Atlantis Health Care Group',
    subtitle: 'Dialysis network',
    headline: 'Stay on schedule with dialysis care',
    image: 'https://walstartechnologies.com/wp-content/uploads/2026/05/Screenshot_17-1024x495.png',
  },
  {
    title: 'A2A MedNet',
    subtitle: 'Healthcare services',
    headline: 'The best quality medicine and service',
    image: 'https://walstartechnologies.com/wp-content/uploads/2026/05/Screenshot_16-1024x493.png',
  },
  {
    title: 'New Beginnings',
    subtitle: 'Psychiatry practice',
    headline: 'Psychiatry and therapy services in Maryland',
    image: 'https://walstartechnologies.com/wp-content/uploads/2026/05/Screenshot_15-1024x495.png',
  },
  {
    title: 'Physiotherapie Benjamin Schulze',
    subtitle: 'Physiotherapy, Germany',
    headline: 'Ihre Praxis für Physiotherapie',
    image: 'https://walstartechnologies.com/wp-content/uploads/2026/05/Healthcare-11-1024x819.png',
  },
];

const PACKAGES = [
  {
    name: 'Starter',
    price: '$299',
    sub: '5 pages | 5-7 days delivery',
    popular: false,
    cta: 'Choose Starter',
    features: [
      { label: 'Mobile responsive', included: true },
      { label: 'Basic SEO', included: true },
      { label: 'Appointment booking system', included: true },
      { label: 'Patient inquiry form', included: true },
      { label: 'Security and backup', included: true },
      { label: 'Doctor and staff profile pages', included: false },
      { label: 'WhatsApp integration', included: false },
      { label: 'Fee payment setup', included: false },
      { label: 'SEO Optimization Plus', included: false },
      { label: '1 revision round', included: true },
      { label: '7 days support', included: true },
    ],
  },
  {
    name: 'Business',
    price: '$499',
    sub: '10 pages | 10-14 days delivery',
    popular: true,
    cta: 'Choose Business',
    features: [
      { label: 'Mobile responsive', included: true },
      { label: 'Basic SEO', included: true },
      { label: 'Appointment booking system', included: true },
      { label: 'Patient inquiry form', included: true },
      { label: 'Doctor and staff profile pages', included: true },
      { label: 'WhatsApp integration', included: true },
      { label: 'Fee payment setup', included: true },
      { label: 'Security and backup', included: true },
      { label: 'SEO Optimization Plus', included: false },
      { label: '2 revision rounds', included: true },
      { label: '15 days support', included: true },
    ],
  },
  {
    name: 'Professional',
    price: '$699',
    sub: '20 pages | 14-21 days delivery',
    popular: false,
    cta: 'Choose Professional',
    features: [
      { label: 'Everything in Business', included: true },
      { label: 'SEO Optimization Plus', included: true },
      { label: 'Doctor and staff profile pages', included: true },
      { label: 'WhatsApp integration', included: true },
      { label: 'Fee payment setup', included: true },
      { label: 'Security and backup', included: true },
      { label: '3 revision rounds', included: true },
      { label: '30 days support', included: true },
    ],
  },
];

const FAQS = [
  {
    q: '1. Why does my clinic or hospital need a professional website?',
    a: 'A professional healthcare website helps build patient trust, improve online visibility, provide important information, and make it easier for patients to book appointments online.',
  },
  {
    q: '2. Can you create websites for doctors, clinics, and hospitals?',
    a: 'Yes. We design websites for individual doctors, medical clinics, dental practices, healthcare centers, and hospitals of all sizes.',
  },
  {
    q: '3. Do you offer online appointment booking integration?',
    a: 'Yes. We can integrate appointment booking systems that allow patients to schedule consultations directly through your website.',
  },
  {
    q: '4. Will my healthcare website be mobile-friendly and SEO optimized?',
    a: 'Absolutely. Every website we build is fully responsive and optimized for search engines to help patients find your practice online.',
  },
  {
    q: '5. Can you add doctor profiles and patient inquiry forms?',
    a: 'Yes. We can create dedicated doctor profile pages, patient inquiry forms, contact forms, and other features to improve patient engagement.',
  },
  {
    q: '6. How long does it take to build a healthcare website?',
    a: 'Depending on the package and project requirements, healthcare websites are typically completed within 5-21 days.',
  },
];

function AnimatedCounter({ target, suffix = '+' }: { target: number; suffix?: string }) {
  const [value, setValue] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let started = false;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting && !started) {
          started = true;
          observer.disconnect();
          const start = performance.now();
          const duration = 1400;
          const step = (now: number) => {
            const progress = Math.min(1, (now - start) / duration);
            const eased = 1 - Math.pow(1 - progress, 3);
            setValue(Math.round(target * eased));
            if (progress < 1) requestAnimationFrame(step);
          };
          requestAnimationFrame(step);
        }
      },
      { threshold: 0.5 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [target]);

  return (
    <span ref={ref}>
      {value}
      {suffix}
    </span>
  );
}

export function DoctorsAndHospitalsScreen({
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
      {/* Top Scroll Progress Bar */}
      <div
        className="fixed top-0 left-0 z-50 h-[3px] bg-[var(--color-orange)] transition-[width] duration-75"
        style={{ width: `${scrollProgress}%` }}
      />

      {siteSetting && (
        <div className="sticky top-0 z-40 border-b border-[var(--color-border)] bg-white/90 backdrop-blur-md">
          <WalstarCompactHeader
            siteSetting={siteSetting}
            currentPath="/doctors-and-hospitals-websites"
          />
        </div>
      )}

      <main>
        {/* HERO SECTION - Distinct editorial split with interactive booking preview */}
        <section className="relative overflow-hidden pt-28 pb-20 md:pt-36 md:pb-28">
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
              <span className="section-pill">Healthcare Web Solutions</span>
              <h1 className="mt-2 font-[var(--font-heading)] text-[clamp(2.4rem,4.8vw,4.25rem)] font-bold leading-[1.08] tracking-[-0.025em] text-[var(--color-navy)]">
                Healthcare websites that earn patients' trust before the first visit.
              </h1>
              <p className="mt-6 max-w-[50ch] text-[1.08rem] leading-[1.7] text-[var(--color-body-text)]">
                We design and build secure, fast websites for doctors, clinics and hospitals, with
                online booking, SEO and WhatsApp built in.
              </p>

              <div className="mt-7 flex flex-wrap gap-2.5">
                {['Mobile responsive', 'Online appointments', 'SEO optimised', 'Secure hosting'].map(
                  (item) => (
                    <span
                      key={item}
                      className="inline-flex items-center gap-2 rounded-full border border-[var(--color-border)] bg-white px-4 py-1.5 text-[0.85rem] font-medium text-[var(--color-ink)] shadow-xs"
                    >
                      <span className="font-bold text-[var(--color-brand-blue)]">&#10003;</span>
                      {item}
                    </span>
                  )
                )}
              </div>

              <div className="mt-9 flex flex-wrap items-center gap-4">
                <a
                  href="#contact"
                  className="inline-flex items-center justify-center rounded-full bg-[var(--color-navy)] px-7 py-3.5 text-[0.95rem] font-semibold text-white transition hover:-translate-y-0.5 hover:bg-[var(--color-brand-blue)]"
                >
                  Speak with our team
                </a>
                <a
                  href="#work"
                  className="inline-flex items-center justify-center rounded-full border border-[var(--color-border)] bg-white px-7 py-3.5 text-[0.95rem] font-semibold text-[var(--color-ink)] transition hover:border-[var(--color-brand-blue)] hover:text-[var(--color-brand-blue)]"
                >
                  See our work
                </a>
              </div>
            </div>

            {/* Hero Visual */}
            <div className="overflow-hidden rounded-[24px] border border-[var(--color-border)] bg-white p-3 shadow-[0_24px_60px_-20px_rgba(0,26,51,0.18)]">
              <img
                src="https://walstartechnologies.com/wp-content/uploads/2026/05/Healthcare-11-1024x819.png"
                alt="Healthcare website design showcase"
                className="h-auto w-full rounded-[18px] object-cover"
              />
            </div>
          </div>
        </section>

        {/* INTRO / ABOUT SECTION - Sticky left column + animated stat rows */}
        <section
          id="about"
          className="border-y border-[var(--color-border)] bg-white py-[var(--section-py)]"
        >
          <div className="mx-auto grid w-[90%] max-w-[1440px] grid-cols-1 items-start gap-14 lg:grid-cols-2 lg:gap-20">
            <div className="lg:sticky lg:top-28">
              <span className="section-pill">Why Walstar</span>
              <h2 className="font-[var(--font-heading)] text-[clamp(2rem,3.4vw,3rem)] font-bold leading-[1.15] tracking-[-0.02em] text-[var(--color-navy)]">
                Reliable, secure, patient-friendly websites.
              </h2>
              <p className="mt-4 max-w-[54ch] text-[1rem] leading-[1.65] text-[var(--color-body-text)]">
                We build high-converting WordPress sites for clinics, hospitals, dental practices
                and healthcare professionals, with booking, SEO, WhatsApp and clear patient
                journeys.
              </p>

              <div className="mt-8 grid gap-5">
                <div className="border-l-2 border-[var(--color-brand-blue)] pl-4">
                  <div className="font-semibold text-[var(--color-navy)]">Appointment booking</div>
                  <div className="text-sm text-[var(--color-body-text)]">
                    Patients book in a few taps, you get the details instantly.
                  </div>
                </div>
                <div className="border-l-2 border-[var(--color-brand-blue)] pl-4">
                  <div className="font-semibold text-[var(--color-navy)]">
                    Doctor and staff profiles
                  </div>
                  <div className="text-sm text-[var(--color-body-text)]">
                    Credentials and specialities that build confidence.
                  </div>
                </div>
                <div className="border-l-2 border-[var(--color-brand-blue)] pl-4">
                  <div className="font-semibold text-[var(--color-navy)]">Secure and fast</div>
                  <div className="text-sm text-[var(--color-body-text)]">
                    Backups, hardening and quick loading on any phone.
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-8">
              <div className="relative grid grid-cols-2 gap-4">
                <img
                  src="https://walstartechnologies.com/wp-content/uploads/2026/05/realistic-scene-with-health-worker-taking-care-elderly-patient-768x1152.jpg"
                  alt="Health worker caring for elderly patient"
                  className="h-64 w-full rounded-[20px] object-cover shadow-md"
                />
                <img
                  src="https://walstartechnologies.com/wp-content/uploads/2026/05/patient-doctor-1024x683.jpg"
                  alt="Doctor consulting with patient"
                  className="mt-8 h-64 w-full rounded-[20px] object-cover shadow-md"
                />
              </div>
              <div className="border-t border-[var(--color-border)]">
              <div className="flex items-baseline justify-between border-b border-[var(--color-border)] py-8">
                <span className="font-[var(--font-heading)] text-[clamp(2.8rem,5vw,4.25rem)] font-bold tracking-[-0.03em] text-[var(--color-navy)]">
                  <AnimatedCounter target={100} suffix="+" />
                </span>
                <span className="text-base font-medium text-[var(--color-body-text)]">
                  Projects delivered
                </span>
              </div>
              <div className="flex items-baseline justify-between border-b border-[var(--color-border)] py-8">
                <span className="font-[var(--font-heading)] text-[clamp(2.8rem,5vw,4.25rem)] font-bold tracking-[-0.03em] text-[var(--color-navy)]">
                  <AnimatedCounter target={95} suffix="+" />
                </span>
                <span className="text-base font-medium text-[var(--color-body-text)]">
                  Happy clients
                </span>
              </div>
              <div className="flex items-baseline justify-between border-b border-[var(--color-border)] py-8">
                <span className="font-[var(--font-heading)] text-[clamp(2.8rem,5vw,4.25rem)] font-bold tracking-[-0.03em] text-[var(--color-navy)]">
                  <AnimatedCounter target={100} suffix="%" />
                </span>
                <span className="text-base font-medium text-[var(--color-body-text)]">
                  Mobile friendly
                </span>
              </div>
              </div>
            </div>
          </div>
        </section>

        {/* PORTFOLIO - Scroll-driven horizontal showcase */}
        <section
          id="work"
          ref={portfolioSectionRef}
          aria-label="Portfolio"
          className="relative py-20 md:h-[300vh] md:py-0"
        >
          <div className="md:sticky md:top-0 md:flex md:h-screen md:flex-col md:justify-center md:overflow-hidden">
            <div className="mx-auto mb-9 w-full max-w-[1215px] px-[var(--page-px)]">
              <span className="section-pill">Case Studies</span>
              <h2 className="font-[var(--font-heading)] text-[clamp(2rem,3.4vw,3rem)] font-bold leading-[1.15] tracking-[-0.02em] text-[var(--color-navy)]">
                Our healthcare portfolio
              </h2>
              <p className="mt-3 max-w-[54ch] text-[1rem] text-[var(--color-body-text)]">
                High-performing sites across specialities. Keep scrolling to move through them.
              </p>
            </div>

            <div
              ref={trackRef}
              className="flex snap-x snap-mandatory gap-6 overflow-x-auto px-[var(--page-px)] pb-4 md:overflow-visible md:pb-0 md:pl-[max(24px,calc((100vw-1215px)/2+24px))] md:will-change-transform"
              style={{ transform: `translateX(${portfolioTranslate}px)` }}
            >
              {PORTFOLIO_ITEMS.map((item) => (
                <div key={item.title} className="w-[min(410px,78vw)] shrink-0 snap-start">
                  <div className="relative flex h-[280px] flex-col justify-end overflow-hidden rounded-[20px] border border-[var(--color-border)] bg-[var(--color-navy)] p-6 text-white shadow-sm">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="absolute inset-0 h-full w-full object-cover object-top transition duration-500 hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#001a33]/90 via-[#001a33]/35 to-transparent" />
                    <p className="relative max-w-[18ch] font-[var(--font-heading)] text-xl font-semibold leading-tight">
                      {item.headline}
                    </p>
                  </div>
                  <h3 className="mt-4 text-lg font-semibold text-[var(--color-navy)]">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[var(--color-body-text)]">{item.subtitle}</p>
                </div>
              ))}
            </div>

            <div className="mx-auto mt-8 hidden w-full max-w-[1215px] px-[var(--page-px)] md:block">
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
        <section id="plans" className="py-[var(--section-py)]">
          <div className="mx-auto w-[90%] max-w-[1440px]">
            <span className="section-pill">Transparent Pricing</span>
            <h2 className="font-[var(--font-heading)] text-[clamp(2rem,3.4vw,3rem)] font-bold leading-[1.15] tracking-[-0.02em] text-[var(--color-navy)]">
              Packages that fit your practice.
            </h2>
            <p className="mt-3 max-w-[54ch] text-[1rem] text-[var(--color-body-text)]">
              Pick the scope that matches your clinic today. Upgrade whenever you grow.
            </p>

            <div className="mt-14 grid grid-cols-1 items-stretch gap-6 lg:grid-cols-3">
              {PACKAGES.map((pkg) => (
                <div
                  key={pkg.name}
                  className={`flex flex-col rounded-[24px] border p-8 transition ${
                    pkg.popular
                      ? 'border-[var(--color-navy)] bg-[var(--color-navy)] text-white shadow-xl lg:-translate-y-3'
                      : 'border-[var(--color-border)] bg-white text-[var(--color-ink)]'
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
                        : 'border border-[var(--color-border)] bg-transparent text-[var(--color-ink)] hover:border-[var(--color-brand-blue)] hover:text-[var(--color-brand-blue)]'
                    }`}
                  >
                    {pkg.cta}
                  </a>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* TESTIMONIAL SECTION */}
        <section className="py-10">
          <div className="mx-auto w-[90%] max-w-[1440px]">
            <div className="relative overflow-hidden rounded-[32px] bg-[var(--color-navy)] p-8 text-white md:p-16">
              <span
                aria-hidden
                className="pointer-events-none absolute right-8 -top-10 font-[var(--font-accent)] text-[14rem] leading-none text-white/[0.06]"
              >
                "
              </span>
              <blockquote className="relative max-w-[32ch] font-[var(--font-heading)] text-[clamp(1.4rem,2.6vw,2.2rem)] font-semibold leading-[1.35]">
                Walstar delivered a healthcare website that balanced functionality with a modern
                visual experience.
              </blockquote>
              <p className="relative mt-5 max-w-[60ch] text-[var(--color-text-on-dark)]">
                From online booking integration to page speed optimisation, every detail was
                handled professionally and delivered on schedule.
              </p>

              <div className="mt-8 flex items-center gap-3.5">
                <div className="h-12 w-12 rounded-full bg-gradient-to-br from-[var(--color-orange)] to-[#c35c10]" />
                <div>
                  <div className="font-semibold">Dr. Derek Ovadia</div>
                  <div className="text-sm text-[var(--color-text-on-dark)]">Client</div>
                </div>
              </div>

              <div className="mt-10 flex flex-wrap gap-8 border-t border-white/15 pt-6 text-sm text-[var(--color-text-on-dark)]">
                <span>
                  <strong className="text-white">Trustpilot</strong> 5.0
                </span>
                <span>
                  <strong className="text-white">Google</strong> 5.0
                </span>
                <span>
                  <strong className="text-white">Clutch</strong> 5.0
                </span>
                <span>
                  <strong className="text-white">GoodFirms</strong> 5.0
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ SECTION */}
        <section id="faq" className="py-[var(--section-py)]">
          <div className="mx-auto grid max-w-[1215px] grid-cols-1 gap-12 px-[var(--page-px)] lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
            <div>
              <span className="section-pill">FAQ</span>
              <h2 className="font-[var(--font-heading)] text-[clamp(2rem,3.4vw,3rem)] font-bold leading-[1.15] tracking-[-0.02em] text-[var(--color-navy)]">
                Questions we hear often.
              </h2>
              <p className="mt-3 text-[1rem] text-[var(--color-body-text)]">
                Still unsure? Our team replies within one working day.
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
                  Need a website that brings in more patients?
                </h2>
                <p className="mt-3 max-w-[44ch] text-[var(--color-text-on-dark)]">
                  Tell us about your practice and we'll send a plan within a day.
                </p>
              </div>
              <Link
                href="mailto:sales@walstartechnologies.com"
                className="inline-flex items-center justify-center rounded-full bg-[var(--color-orange)] px-8 py-4 text-base font-semibold text-white transition hover:-translate-y-0.5 hover:bg-[var(--color-orange-hover)]"
              >
                Book a free consultation
              </Link>
            </div>
          </div>
        </section>
      </main>

      <WalstarFooter />
    </div>
  );
}

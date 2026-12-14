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
      { label: '1 revision round | 7 days support', included: true },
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
      { label: '2 revision rounds | 15 days support', included: true },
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
      { label: '3 revision rounds | 30 days support', included: true },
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
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(maxScroll > 0 ? Math.min(100, (y / maxScroll) * 100) : 0);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-[var(--color-page-bg)] font-[var(--font-body)] text-[var(--color-ink)]">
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
        {/* LAYOUT 2 HERO: CLEAN SPLIT EDITORIAL WITH FLOATING STAT BADGE */}
        <section className="relative overflow-hidden py-16 md:py-24">
          <div
            aria-hidden
            className="pointer-events-none absolute -top-24 right-0 h-[520px] w-[720px] rounded-full opacity-40 blur-3xl"
            style={{
              background:
                'radial-gradient(circle, rgba(47,128,255,0.2) 0%, rgba(233,109,1,0.08) 55%, transparent 75%)',
            }}
          />

          <div className="mx-auto grid w-[90%] max-w-[1440px] grid-cols-1 items-center gap-12 lg:grid-cols-[1.08fr_0.92fr] lg:gap-16">
            <div>
              <span className="section-pill">Healthcare Web Solutions</span>
              <h1 className="mt-2 font-[var(--font-heading)] text-[clamp(2.4rem,4.6vw,4.15rem)] font-bold leading-[1.08] tracking-[-0.025em] text-[var(--color-navy)]">
                Healthcare websites that earn{' '}
                <span className="font-[var(--font-accent)] italic font-normal text-[var(--color-brand-blue)]">
                  patients&apos; trust
                </span>{' '}
                before the first visit.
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
                      <svg
                        className="h-3.5 w-3.5 text-[var(--color-brand-blue)]"
                        viewBox="0 0 20 20"
                        fill="currentColor"
                        aria-hidden="true"
                      >
                        <path
                          fillRule="evenodd"
                          d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                          clipRule="evenodd"
                        />
                      </svg>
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

            <div className="relative">
              <div className="overflow-hidden rounded-[28px] border border-[var(--color-border)] bg-white p-3 shadow-[0_28px_70px_-22px_rgba(0,26,51,0.2)]">
                <img
                  src="https://walstartechnologies.com/wp-content/uploads/2026/05/Healthcare-11-1024x819.png"
                  alt="Healthcare website design showcase"
                  className="h-auto w-full rounded-[20px] object-cover"
                />
              </div>

              <div className="mt-4 grid grid-cols-3 gap-3 rounded-2xl border border-[var(--color-border)] bg-white p-5 text-center shadow-sm">
                <div>
                  <div className="font-[var(--font-heading)] text-2xl font-bold text-[var(--color-navy)]">
                    <AnimatedCounter target={100} suffix="+" />
                  </div>
                  <div className="text-xs text-[var(--color-body-text)]">Projects delivered</div>
                </div>
                <div className="border-x border-[var(--color-border)]">
                  <div className="font-[var(--font-heading)] text-2xl font-bold text-[var(--color-navy)]">
                    <AnimatedCounter target={95} suffix="+" />
                  </div>
                  <div className="text-xs text-[var(--color-body-text)]">Happy clients</div>
                </div>
                <div>
                  <div className="font-[var(--font-heading)] text-2xl font-bold text-[var(--color-navy)]">
                    <AnimatedCounter target={100} suffix="%" />
                  </div>
                  <div className="text-xs text-[var(--color-body-text)]">Mobile friendly</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* LAYOUT 2 INTRO: DEEP NAVY 3-COLUMN PILLAR STRIP */}
        <section id="about" className="bg-[var(--color-navy)] py-[var(--section-py)] text-white">
          <div className="mx-auto w-[90%] max-w-[1440px]">
            <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-2">
              <div>
                <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-white">
                  Why Walstar
                </span>
                <h2 className="mt-4 font-[var(--font-heading)] text-[clamp(2rem,3.4vw,3rem)] font-bold leading-[1.15] tracking-[-0.02em]">
                  Reliable, secure,{' '}
                  <span className="font-[var(--font-accent)] italic font-normal text-[var(--color-orange)]">
                    patient-friendly
                  </span>{' '}
                  websites.
                </h2>
              </div>
              <p className="max-w-[54ch] text-[1rem] leading-[1.65] text-[var(--color-text-on-dark)]">
                We build high-converting WordPress sites for clinics, hospitals, dental practices
                and healthcare professionals, with booking, SEO, WhatsApp and clear patient
                journeys.
              </p>
            </div>

            <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
              <div className="rounded-2xl border border-white/15 bg-white/5 p-7 backdrop-blur-sm">
                <div className="font-[var(--font-heading)] text-sm font-bold text-[var(--color-orange)]">
                  01
                </div>
                <h3 className="mt-3 font-[var(--font-heading)] text-xl font-semibold">
                  Appointment booking
                </h3>
                <p className="mt-2 text-sm text-[var(--color-text-on-dark)]">
                  Patients book in a few taps, you get the details instantly.
                </p>
              </div>
              <div className="rounded-2xl border border-white/15 bg-white/5 p-7 backdrop-blur-sm">
                <div className="font-[var(--font-heading)] text-sm font-bold text-[var(--color-orange)]">
                  02
                </div>
                <h3 className="mt-3 font-[var(--font-heading)] text-xl font-semibold">
                  Doctor and staff profiles
                </h3>
                <p className="mt-2 text-sm text-[var(--color-text-on-dark)]">
                  Credentials and specialities that build confidence.
                </p>
              </div>
              <div className="rounded-2xl border border-white/15 bg-white/5 p-7 backdrop-blur-sm">
                <div className="font-[var(--font-heading)] text-sm font-bold text-[var(--color-orange)]">
                  03
                </div>
                <h3 className="mt-3 font-[var(--font-heading)] text-xl font-semibold">
                  Secure and fast
                </h3>
                <p className="mt-2 text-sm text-[var(--color-text-on-dark)]">
                  Backups, hardening and quick loading on any phone.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* LAYOUT 2 PORTFOLIO: 2-COLUMN BENTO GRID */}
        <section id="work" aria-label="Portfolio" className="bg-white py-[var(--section-py)]">
          <div className="mx-auto w-[90%] max-w-[1440px]">
            <span className="section-pill">Case Studies</span>
            <h2 className="section-heading text-[var(--color-navy)]">
              Our healthcare{' '}
              <span className="font-[var(--font-accent)] italic font-normal text-[var(--color-brand-blue)]">
                portfolio
              </span>
            </h2>
            <p className="section-lead mt-3 max-w-[58ch] text-[var(--color-body-text)]">
              High-performing sites across specialities built for trust and online bookings.
            </p>

            <div className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
              {PORTFOLIO_ITEMS.map((item) => (
                <div
                  key={item.title}
                  className="group overflow-hidden rounded-[22px] border border-[var(--color-border)] bg-[var(--color-page-bg)] transition duration-300 hover:-translate-y-1.5 hover:shadow-xl"
                >
                  <div className="relative h-[220px] overflow-hidden bg-[var(--color-navy)]">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="h-full w-full object-cover object-top transition duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#001a33]/80 via-transparent to-transparent" />
                    <p className="absolute bottom-4 left-5 right-5 font-[var(--font-heading)] text-base font-semibold text-white">
                      {item.headline}
                    </p>
                  </div>
                  <div className="p-5">
                    <h3 className="font-[var(--font-heading)] text-lg font-semibold text-[var(--color-navy)]">
                      {item.title}
                    </h3>
                    <p className="text-sm text-[var(--color-body-text)]">{item.subtitle}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* PACKAGES SECTION */}
        <section
          id="plans"
          className="border-t border-[var(--color-border)] bg-[#F3F4F6] py-[var(--section-py)]"
        >
          <div className="mx-auto w-[90%] max-w-[1440px]">
            <span className="section-pill">Transparent Pricing</span>
            <h2 className="section-heading text-[var(--color-navy)]">
              Packages that fit{' '}
              <span className="font-[var(--font-accent)] italic font-normal text-[var(--color-brand-blue)]">
                your practice.
              </span>
            </h2>
            <p className="section-lead mt-3 max-w-[54ch] text-[var(--color-body-text)]">
              Pick the scope that matches your clinic today. Upgrade whenever you grow.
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
                              <path
                                fillRule="evenodd"
                                d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                                clipRule="evenodd"
                              />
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

        {/* TESTIMONIAL */}
        <section className="py-[var(--section-py)]">
          <div className="mx-auto w-[90%] max-w-[1440px]">
            <div className="rounded-[32px] border border-[var(--color-border)] bg-white p-8 shadow-sm lg:p-14">
              <span className="section-pill">What Our Clients Say</span>
              <blockquote className="mt-4 max-w-[36ch] font-[var(--font-heading)] text-[clamp(1.45rem,2.4vw,2.15rem)] font-semibold leading-[1.35] text-[var(--color-navy)]">
                &ldquo;Walstar delivered a healthcare website that balanced functionality with a
                modern visual experience.&rdquo;
              </blockquote>
              <p className="mt-4 max-w-[62ch] text-[var(--color-body-text)]">
                From online booking integration to page speed optimisation, every detail was handled
                professionally and delivered on schedule.
              </p>

              <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--color-border)] pt-6">
                <div className="flex items-center gap-3.5">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-[var(--color-brand-blue)] to-[var(--color-navy)] font-[var(--font-heading)] font-bold text-white">
                    D
                  </div>
                  <div>
                    <div className="font-semibold text-[var(--color-navy)]">Dr. Derek Ovadia</div>
                    <div className="text-sm text-[var(--color-body-text)]">Client</div>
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
          </div>
        </section>

        {/* LAYOUT 2 FAQ: 2-COLUMN GRID ACCORDION */}
        <section id="faq" className="pb-[var(--section-py)]">
          <div className="mx-auto w-[90%] max-w-[1440px]">
            <div className="max-w-[54ch]">
              <span className="section-pill">FAQ</span>
              <h2 className="section-heading text-[var(--color-navy)]">
                Questions we hear{' '}
                <span className="font-[var(--font-accent)] italic font-normal text-[var(--color-brand-blue)]">
                  often.
                </span>
              </h2>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-4 lg:grid-cols-2">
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
                      className="flex w-full items-center justify-between gap-4 py-5 text-left font-[var(--font-heading)] text-base font-semibold text-[var(--color-navy)]"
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
                        <p className="text-sm leading-relaxed text-[var(--color-body-text)]">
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
                  Need a website that brings in more patients?
                </h2>
                <p className="mt-3 max-w-[44ch] text-[var(--color-text-on-dark)]">
                  Tell us about your practice and we&apos;ll send a plan within a day.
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

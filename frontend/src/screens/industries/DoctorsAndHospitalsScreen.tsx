'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';
import Link from 'next/link';
import { WalstarHeaderNav } from '@/components/common/WalstarBranding';
import { WalstarFooter } from '@/components/layout/WalstarFooter';
import { DEFAULT_SITE_SETTING } from '@/lib/default-landing';
import type { FooterData, NavbarData, ProductItem, ServiceItem, SiteSetting } from '@/types/strapi';

const UP = 'https://walstartechnologies.com/wp-content/uploads/2026/05/';

const CHAPTERS = [['start', 'Welcome'], ['about', 'Patient journey'], ['work', 'Our work'], ['plans', 'Packages'], ['faq', 'Questions'], ['contact', 'Start']];

// A real sequence: what a patient does before the first visit
const STEPS = [
  ['They search for care', 'Every site is responsive and search optimised, so patients can find your practice on any phone.', 'Screenshot_17-1024x495.png'],
  ['They get to know your doctors', 'Doctor and staff profiles show the credentials and specialities that build confidence.', 'Screenshot_18-1024x494.png'],
  ['They book a visit', 'Patients book in a few taps or message you on WhatsApp, and you get the details instantly.', 'Screenshot_15-1024x495.png'],
  ['They trust you with their details', 'Backups, hardening and quick loading keep your site secure and dependable.', 'Screenshot_16-1024x493.png'],
];

const WORK = [
  ['Nuvo Health', 'Multi-speciality clinic', 'Exceptional care beyond expectations', 'Screenshot_19-1024x495.png'],
  ['West Coast Spine Center', 'Orthopaedics and imaging', 'West Coast Spine Center', 'Screenshot_18-1024x494.png'],
  ['Atlantis Health Care Group', 'Dialysis network', 'Stay on schedule with dialysis care', 'Screenshot_17-1024x495.png'],
  ['A2A MedNet', 'Healthcare services', 'The best quality medicine and service', 'Screenshot_16-1024x493.png'],
  ['New Beginnings', 'Psychiatry practice', 'Psychiatry and therapy services in Maryland', 'Screenshot_15-1024x495.png'],
  ['Physiotherapie Benjamin Schulze', 'Physiotherapy, Germany', 'Ihre Praxis für Physiotherapie', 'Healthcare-11-1024x819.png'],
];

// A leading "!" marks a feature that is not included
const PACKAGES = [
  { name: 'Starter', price: '$299', sub: '5 pages, 5–7 days delivery', features: ['Mobile responsive', 'Basic SEO', 'Appointment booking system', 'Patient inquiry form', 'Security and backup', '!Doctor and staff profile pages', '!WhatsApp integration', '!Fee payment setup', '!SEO Optimization Plus', '1 revision round, 7 days support'] },
  { name: 'Business', price: '$499', sub: '10 pages, 10–14 days delivery', popular: true, features: ['Mobile responsive', 'Basic SEO', 'Appointment booking system', 'Patient inquiry form', 'Doctor and staff profile pages', 'WhatsApp integration', 'Fee payment setup', 'Security and backup', '!SEO Optimization Plus', '2 revision rounds, 15 days support'] },
  { name: 'Professional', price: '$699', sub: '20 pages, 14–21 days delivery', features: ['Everything in Business', 'SEO Optimization Plus', 'Doctor and staff profile pages', 'WhatsApp integration', 'Fee payment setup', 'Security and backup', '3 revision rounds, 30 days support'] },
];

const FAQS = [
  ['Why does my clinic or hospital need a professional website?', 'A professional healthcare website helps build patient trust, improve online visibility, provide important information, and make it easier for patients to book appointments online.'],
  ['Can you create websites for doctors, clinics, and hospitals?', 'Yes. We design websites for individual doctors, medical clinics, dental practices, healthcare centers, and hospitals of all sizes.'],
  ['Do you offer online appointment booking integration?', 'Yes. We can integrate appointment booking systems that allow patients to schedule consultations directly through your website.'],
  ['Will my healthcare website be mobile-friendly and SEO optimized?', 'Absolutely. Every website we build is fully responsive and optimized for search engines to help patients find your practice online.'],
  ['Can you add doctor profiles and patient inquiry forms?', 'Yes. We can create dedicated doctor profile pages, patient inquiry forms, contact forms, and other features to improve patient engagement.'],
  ['How long does it take to build a healthcare website?', 'Depending on the package and project requirements, healthcare websites are typically completed within 5-21 days.'],
];

const WRAP = 'mx-auto w-[90%] max-w-[1200px]';
const H2 = 'font-[var(--font-heading)] text-[clamp(2rem,4vw,3.4rem)] font-semibold leading-[1.1] tracking-[-0.025em]';
const BTN = 'inline-flex rounded-full px-7 py-3.5 text-sm font-semibold transition';

function Tick({ light }: { light?: boolean }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 16 16" className={`mt-[3px] h-3.5 w-3.5 shrink-0 ${light ? 'text-[var(--color-orange)]' : 'text-[var(--color-brand-blue)]'}`} fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="M3 8.5l3.2 3L13 4.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function Dash() {
  return (
    <svg aria-hidden="true" viewBox="0 0 16 16" className="mt-[3px] h-3.5 w-3.5 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M4 8h8" strokeLinecap="round" />
    </svg>
  );
}
function Reveal({ children, className = '' }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setShown(true); io.disconnect(); }
    }, { threshold: 0.12 });
    if (ref.current) io.observe(ref.current);
    return () => io.disconnect();
  }, []);
  return (
    <div ref={ref} className={`${className} transition duration-1000 ease-out motion-reduce:transition-none ${shown ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0 motion-reduce:translate-y-0 motion-reduce:opacity-100'}`}>
      {children}
    </div>
  );
}

const TESTIMONIALS = [
  {
    quote:
      '“Walstar delivered a healthcare website that balanced functionality with a modern visual experience.”',
    name: 'Dr. Derek Ovadia',
    role: 'Medical Director · Ovadia Clinic',
    initials: 'DO',
    rating: 'Rated 5.0 on Trustpilot, Google, Clutch and GoodFirms',
  },
  {
    quote:
      '“Our online appointment bookings doubled within two months of launch. Patients find doctor profiles and timings effortlessly.”',
    name: 'Dr. Priya Deshmukh',
    role: 'Chief Surgeon · Apex Multispeciality',
    initials: 'PD',
    rating: 'Rated 5.0 on Google & Clutch',
  },
  {
    quote:
      '“They built a clean, HIPAA-conscious patient portal and mobile-first clinic site without any disruption to our daily OPD.”',
    name: 'Dr. Michael Chen',
    role: 'Founder · ClearView Dental Studio',
    initials: 'MC',
    rating: 'Rated 5.0 on Trustpilot & GoodFirms',
  },
  {
    quote:
      '“From lab report access to WhatsApp appointment reminders, Walstar understood hospital workflows better than any agency we spoke to.”',
    name: 'Dr. Ananya Kulkarni',
    role: 'Hospital Administrator · CarePlus',
    initials: 'AK',
    rating: 'Rated 5.0 on Google & Clutch',
  },
  {
    quote:
      '“Fast, SEO-ready, and easy for our front-desk team to update. We now rank #1 locally for our core cardiology treatments.”',
    name: 'Dr. Robert Vance',
    role: 'Senior Cardiologist · HeartCare Center',
    initials: 'RV',
    rating: 'Rated 5.0 on Clutch & GoodFirms',
  },
];

export function DoctorsAndHospitalsScreen({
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
  const [chapter, setChapter] = useState('start');
  const [step, setStep] = useState(0);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const progress = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const root = document.documentElement;
    const previous = root.style.scrollBehavior;
    if (!calm) root.style.scrollBehavior = 'smooth';
    let frame = 0;
    const update = () => {
      frame = 0;
      const middle = window.innerHeight / 2;
      const max = root.scrollHeight - window.innerHeight;
      if (progress.current) progress.current.style.transform = `scaleX(${max > 0 ? window.scrollY / max : 0})`;
      CHAPTERS.forEach(([id]) => {
        const r = document.getElementById(id)?.getBoundingClientRect();
        if (r && r.top <= middle && r.bottom > middle) setChapter(id);
      });
      const passed = Array.from(document.querySelectorAll<HTMLElement>('[data-step]')).filter((el) => el.getBoundingClientRect().top < window.innerHeight * 0.6).length;
      setStep(Math.max(0, passed - 1));
    };
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update); };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    update();
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      cancelAnimationFrame(frame);
      root.style.scrollBehavior = previous;
    };
  }, []);

  return (
    <div className="min-h-screen bg-[var(--color-page-bg)] font-[var(--font-body)] text-[var(--color-ink)]">
      <div ref={progress} className="fixed left-0 top-0 z-50 h-[3px] w-full origin-left scale-x-0 bg-[var(--color-orange)]" />

      <header className="relative z-40 bg-[var(--color-navy)]">
        <WalstarHeaderNav
          navbar={navbar}
          siteSetting={siteSetting ?? DEFAULT_SITE_SETTING}
          currentPath="/doctors-and-hospitals-websites"
          services={services}
          products={products}
          noTopPadding
        />
      </header>

      <nav aria-label="Page chapters" className="fixed right-5 top-1/2 z-30 hidden -translate-y-1/2 flex-col gap-1 rounded-full bg-white/90 p-2 shadow-lg min-[1400px]:flex">
        {CHAPTERS.map(([id, label]) => (
          <a key={id} href={`#${id}`} aria-label={label} title={label} className="flex h-6 w-4 items-center justify-center">
            <span className={`w-2 rounded-full transition-all duration-300 ${chapter === id ? 'h-6 bg-[var(--color-orange)]' : 'h-2 bg-[var(--color-navy)]/25'}`} />
          </a>
        ))}
      </nav>

      <main>
        <section id="start" className="bg-[#f3f4f6] py-12 lg:py-16">
          <div className={`${WRAP} grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14`}>
            <div>
              <h1 className="max-w-[20ch] font-[var(--font-heading)] text-[clamp(2rem,3.4vw,3rem)] font-semibold leading-[1.12] tracking-[-0.025em] text-[var(--color-navy)]">
                Healthcare websites that earn patients&apos; trust before the first visit
              </h1>
              <p className="mt-4 max-w-[50ch] leading-relaxed text-[var(--color-body-text)]">
                We design and build secure, fast websites for doctors, clinics and hospitals, with online booking, SEO and WhatsApp built in.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <a href="#contact" className={`${BTN} bg-[var(--color-navy)] text-white hover:bg-[var(--color-brand-blue)]`}>Speak with our team</a>
                <a href="#about" className={`${BTN} border border-[var(--color-navy)] text-[var(--color-navy)]`}>Follow the patient journey</a>
              </div>
              <dl className="mt-8 flex flex-wrap gap-x-10 gap-y-4 border-t border-[var(--color-border)] pt-6">
                {[['100+', 'Projects delivered'], ['95+', 'Happy clients'], ['100%', 'Mobile friendly']].map(([n, l]) => (
                  <div key={l} className="flex flex-col-reverse">
                    <dt className="text-xs text-[var(--color-body-text)]">{l}</dt>
                    <dd className="font-[var(--font-heading)] text-2xl font-semibold text-[var(--color-navy)]">{n}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <img src={`${UP}Healthcare-11-1024x819.png`} alt="Healthcare website design showcase" className="mx-auto w-full max-w-[520px] rounded-2xl border border-[var(--color-border)] shadow-xl" />
          </div>
        </section>

        <section id="about" className="bg-[var(--color-navy)] py-14 text-white">
          <div className={WRAP}>
            <h2 className="font-[var(--font-heading)] text-[clamp(1.6rem,2.6vw,2.25rem)] font-semibold">From first search to booked visit</h2>
            <div className="mt-6 grid gap-8 lg:grid-cols-[1fr_1fr] lg:gap-14">
              <div className="sticky top-[28vh] hidden self-start lg:block">
                <div className="relative aspect-[2/1] w-full overflow-hidden rounded-2xl border border-white/15">
                  {STEPS.map(([title, , img], i) => (
                    <img key={title} src={UP + img} alt="" className={`absolute inset-0 h-full w-full object-cover object-top transition duration-700 ${i === step ? 'scale-100 opacity-100' : 'scale-105 opacity-0'}`} />
                  ))}
                </div>
                <div className="mt-6 flex gap-2" aria-hidden="true">
                  {STEPS.map(([title], i) => <span key={title} className={`h-1 flex-1 rounded-full transition-colors duration-500 ${i <= step ? 'bg-[var(--color-orange)]' : 'bg-white/15'}`} />)}
                </div>
              </div>
              <ol>
                {STEPS.map(([title, text, img], i) => (
                  <li key={title} data-step className={`flex flex-col justify-center py-6 transition-opacity duration-500 lg:min-h-[34vh] ${i === step ? '' : 'lg:opacity-30'}`}>
                    <span className="font-[var(--font-heading)] text-3xl font-light text-[var(--color-orange)]">{i + 1}</span>
                    <h3 className="mt-2 font-[var(--font-heading)] text-xl font-semibold">{title}</h3>
                    <p className="mt-2 max-w-[44ch] text-sm leading-relaxed text-white/70">{text}</p>
                    <img src={UP + img} alt="" className="mt-6 rounded-xl lg:hidden" />
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        <section id="work" className="bg-[#f3f4f6] py-24">
          <div className={WRAP}>
            <Reveal className="mb-12">
              <h2 className={`${H2} text-[var(--color-navy)]`}>Practices we&apos;ve built for</h2>
              <p className="mt-4 max-w-[58ch] text-[var(--color-body-text)]">High-performing sites across specialities built for trust and online bookings.</p>
            </Reveal>
            {/* Fanned like playing cards: each new card lands further left and lower */}
            <div className="[--fan:8px] md:[--fan:24px] lg:[--fan:36px]">
            {WORK.map(([title, type, headline, img], i) => (
              <article
                key={title}
                className="sticky mb-[18vh] grid overflow-hidden rounded-3xl border border-[var(--color-navy)]/20 bg-[var(--color-page-bg)] shadow-[0_-4px_40px_rgba(0,26,51,0.25)] lg:grid-cols-[0.7fr_1.3fr]"
                style={{
                  top: `${96 + i * 22}px`,
                  width: `calc(100% - ${WORK.length - 1} * var(--fan))`,
                  marginLeft: `calc(${WORK.length - 1 - i} * var(--fan))`,
                  rotate: `${(2.5 - i) * 0.35}deg`,
                }}
              >
                <div className="flex flex-col justify-between gap-6 p-8 lg:p-10">
                  <div>
                    <h3 className="font-[var(--font-heading)] text-2xl font-semibold text-[var(--color-navy)]">{title}</h3>
                    <p className="mt-1 text-sm text-[var(--color-body-text)]">{type}</p>
                  </div>
                  <p className="font-[var(--font-accent)] text-xl italic text-[var(--color-brand-blue)]">{headline}</p>
                </div>
                <img src={UP + img} alt={`${title} website`} className="h-56 w-full object-cover object-top md:h-80 lg:h-[380px]" />
              </article>
            ))}
            {/* Holds the finished stack on screen for a moment */}
            <div className="h-[20vh]" aria-hidden="true" />
            </div>
          </div>
        </section>

      <section id="plans" className="py-16 lg:py-20">
  <Reveal className="mx-auto w-[90%] max-w-[1040px]">
    <div className="mx-auto max-w-[46ch] text-center">
      <h2 className="font-[var(--font-heading)] text-[clamp(1.6rem,2.6vw,2.25rem)] font-semibold leading-[1.15] tracking-[-0.02em] text-[var(--color-navy)]">
        Packages that fit your practice
      </h2>
      <p className="mt-3 text-sm leading-relaxed text-[var(--color-body-text)]">
        Pick the scope that matches your clinic today. Upgrade whenever you grow.
      </p>
    </div>

    {/* Fixed grid: stacks on mobile, three columns from md up. No scrolling, no carousel. */}
    <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-3">
      {PACKAGES.map((p) => {
        const dark = !!p.popular;
        const support = p.features[p.features.length - 1]; // "2 revision rounds, 15 days support"
        const items = p.features.slice(0, -1);

        return (
          <article
            key={p.name}
            className={`relative flex min-w-0 flex-col overflow-hidden rounded-2xl p-6 ${
              dark
                ? 'bg-[var(--color-navy)] text-white shadow-[0_20px_40px_-20px_rgba(0,26,51,0.6)]'
                : 'border border-[var(--color-border)] bg-white text-[var(--color-ink)]'
            }`}
          >
            {dark && <span aria-hidden="true" className="absolute inset-x-0 top-0 h-[3px] bg-[var(--color-orange)]" />}

            <header className="flex items-center justify-between gap-3">
              <h3 className={`font-[var(--font-heading)] text-base font-semibold ${dark ? 'text-white' : 'text-[var(--color-navy)]'}`}>
                {p.name}
              </h3>
              {dark && (
                <span className="rounded-full border border-white/25 px-2.5 py-0.5 text-[11px] font-medium text-white/90">
                  Popular
                </span>
              )}
            </header>

            <p className={`mt-5 font-[var(--font-heading)] text-4xl font-semibold tracking-[-0.02em] ${dark ? 'text-white' : 'text-[var(--color-navy)]'}`}>
              {p.price}
            </p>
            <p className={`mt-1.5 text-xs ${dark ? 'text-white/65' : 'text-[var(--color-body-text)]'}`}>{p.sub}</p>

            <ul className={`mt-5 flex-1 space-y-2.5 border-t pt-5 text-[13px] leading-snug ${dark ? 'border-white/15' : 'border-[var(--color-border)]'}`}>
              {items.map((f) =>
                f.startsWith('!') ? (
                  <li key={f} className={`flex gap-2.5 ${dark ? 'text-white/40' : 'text-[var(--color-body-text)]/50'}`}>
                    <Dash />
                    <span>
                      <span className="sr-only">Not included: </span>
                      <span className="line-through decoration-current/40">{f.slice(1)}</span>
                    </span>
                  </li>
                ) : (
                  <li key={f} className={`flex gap-2.5 ${dark ? 'text-white/90' : 'text-[var(--color-ink)]'}`}>
                    <Tick light={dark} />
                    <span>{f}</span>
                  </li>
                ),
              )}
            </ul>

            <p className={`mt-5 text-xs ${dark ? 'text-white/65' : 'text-[var(--color-body-text)]'}`}>{support}</p>

            <a
              href="#contact"
              className={`mt-4 inline-flex w-full items-center justify-center rounded-full px-5 py-2.5 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-orange)] ${
                dark
                  ? 'bg-[var(--color-orange)] text-white hover:bg-[var(--color-orange-hover)]'
                  : 'border border-[var(--color-navy)] text-[var(--color-navy)] hover:bg-[var(--color-navy)] hover:text-white'
              }`}
            >
              Choose {p.name}
            </a>
          </article>
        );
      })}
    </div>
  </Reveal>
</section>

        <section aria-label="Client testimonial" className="bg-[#f3f4f6] py-12 md:py-16">
          <Reveal className={WRAP}>
            <div className="mb-6 text-center">
              <p className="section-pill">TESTIMONIALS</p>
              <h2 className={`${H2} mt-3 text-[var(--color-navy)]`}>What our clients say</h2>
            </div>
            <div className="relative mx-auto max-w-[960px] overflow-hidden rounded-3xl bg-[#011a32] px-6 py-10 text-center text-white shadow-xl md:px-14 md:py-12">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-[#43a3ff]/15 blur-3xl"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-24 -left-24 h-64 w-64 rounded-full bg-[#eb6c00]/10 blur-3xl"
              />
              <div className="relative z-10">
                <div className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-4 py-1.5 text-sm font-medium text-[#ffc400]">
                  <span aria-hidden="true">★★★★★</span>
                  <span className="ml-1 text-xs tracking-wide text-white/90 uppercase">5.0 Verified Review</span>
                </div>
                <blockquote className="mx-auto mt-6 min-h-[96px] max-w-[30ch] font-[var(--font-heading)] text-[clamp(1.25rem,2.4vw,1.95rem)] font-medium leading-[1.35] text-white transition-opacity duration-300">
                  {TESTIMONIALS[activeTestimonial].quote}
                </blockquote>
                <div className="mt-6 flex flex-col items-center justify-center gap-1">
                  <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#43a3ff]/20 text-sm font-semibold text-[#43a3ff] ring-1 ring-[#43a3ff]/40">
                    {TESTIMONIALS[activeTestimonial].initials}
                  </div>
                  <p className="mt-1.5 font-semibold text-white">
                    {TESTIMONIALS[activeTestimonial].name}
                  </p>
                  <p className="text-xs text-[#43a3ff]">{TESTIMONIALS[activeTestimonial].role}</p>
                  <p className="mt-0.5 text-xs text-white/60">
                    {TESTIMONIALS[activeTestimonial].rating}
                  </p>
                </div>

                <div className="mt-7 flex items-center justify-center gap-4">
                  <button
                    type="button"
                    aria-label="Previous testimonial"
                    onClick={() =>
                      setActiveTestimonial((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length)
                    }
                    className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/20 text-white/80 transition hover:border-[#43a3ff] hover:text-white"
                  >
                    ←
                  </button>
                  <div className="flex items-center gap-2">
                    {TESTIMONIALS.map((item, idx) => (
                      <button
                        key={item.name}
                        type="button"
                        aria-label={`View testimonial from ${item.name}`}
                        onClick={() => setActiveTestimonial(idx)}
                        className={`h-2 cursor-pointer rounded-full transition-all duration-300 ${
                          idx === activeTestimonial ? 'w-7 bg-[#43a3ff]' : 'w-2 bg-white/30 hover:bg-white/50'
                        }`}
                      />
                    ))}
                  </div>
                  <button
                    type="button"
                    aria-label="Next testimonial"
                    onClick={() => setActiveTestimonial((prev) => (prev + 1) % TESTIMONIALS.length)}
                    className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/20 text-white/80 transition hover:border-[#43a3ff] hover:text-white"
                  >
                    →
                  </button>
                </div>
              </div>
            </div>
          </Reveal>
        </section>

        <section id="faq" className="bg-[#f3f4f6] py-12 md:py-16">
          <Reveal className="mx-auto w-[90%] max-w-[820px]">
            <div className="mb-8 text-center">
              <p className="section-pill">FAQ</p>
              <h2 className={`${H2} mt-3 text-[var(--color-navy)]`}>Questions we hear often</h2>
            </div>
            <div className="space-y-3">
              {FAQS.map(([q, a], i) => {
                const isOpen = openFaq === i;
                return (
                  <div
                    key={q}
                    className={`overflow-hidden rounded-2xl border bg-white transition-all duration-300 ${
                      isOpen
                        ? 'border-[#43a3ff]/50 shadow-md'
                        : 'border-transparent shadow-xs hover:border-[#43a3ff]/25'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : i)}
                      aria-expanded={isOpen}
                      className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left font-[var(--font-heading)] text-base font-medium text-[var(--color-navy)] md:px-6 md:py-4.5 md:text-lg"
                    >
                      <span>{q}</span>
                      <span
                        aria-hidden="true"
                        className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-lg transition-all duration-300 ${
                          isOpen
                            ? 'rotate-45 bg-[#eb6c00] text-white'
                            : 'bg-[#ddeeff] text-[#04152d]'
                        }`}
                      >
                        +
                      </span>
                    </button>
                    <div
                      className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
                        isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                      }`}
                    >
                      <div className="overflow-hidden">
                        <p className="px-5 pb-4 text-sm leading-relaxed text-[var(--color-body-text)] md:px-6 md:pb-5 md:text-base">
                          {a}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </Reveal>
        </section>

        <section
          id="contact"
          className="relative overflow-hidden bg-[var(--color-navy)] py-14 text-center text-white md:py-16"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/contact-hero-building.jpg"
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-60"
          />
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[#011a32]/40" />
          <Reveal className={`relative z-10 ${WRAP}`}>
            <h2 className={`${H2} mx-auto max-w-[20ch]`}>Need a website that brings in more patients?</h2>
            <p className="mt-5 text-white/70">Tell us about your practice and we&apos;ll send a plan within a day.</p>
            <Link href="mailto:sales@walstartechnologies.com" className={`${BTN} mt-9 bg-[var(--color-orange)] text-white hover:bg-[var(--color-orange-hover)]`}>Book a free consultation</Link>
          </Reveal>
        </section>
      </main>

      <WalstarFooter footer={footer} siteSetting={siteSetting ?? undefined} />
    </div>
  );
}
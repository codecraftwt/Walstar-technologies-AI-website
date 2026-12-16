'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';
import Link from 'next/link';
import { WalstarCompactHeader } from '@/components/common/WalstarBranding';
import { WalstarFooter } from '@/components/layout/WalstarFooter';
import type { SiteSetting } from '@/types/strapi';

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

export function DoctorsAndHospitalsScreen({ siteSetting }: { siteSetting: SiteSetting | null }) {
  const [chapter, setChapter] = useState('start');
  const [step, setStep] = useState(0);
  const heroImage = useRef<HTMLDivElement>(null);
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
      if (heroImage.current && !calm) heroImage.current.style.transform = `scale(${0.88 + Math.min(1, window.scrollY / 500) * 0.12})`;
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

      {siteSetting && (
        <div className="sticky top-0 z-40 border-b border-[var(--color-border)] bg-white/90 backdrop-blur-md">
          <WalstarCompactHeader siteSetting={siteSetting} currentPath="/doctors-and-hospitals-websites" />
        </div>
      )}

      <nav aria-label="Page chapters" className="fixed right-5 top-1/2 z-30 hidden -translate-y-1/2 flex-col gap-1 rounded-full bg-white/90 p-2 shadow-lg min-[1400px]:flex">
        {CHAPTERS.map(([id, label]) => (
          <a key={id} href={`#${id}`} aria-label={label} title={label} className="flex h-6 w-4 items-center justify-center">
            <span className={`w-2 rounded-full transition-all duration-300 ${chapter === id ? 'h-6 bg-[var(--color-orange)]' : 'h-2 bg-[var(--color-navy)]/25'}`} />
          </a>
        ))}
      </nav>

      <main>
        <section id="start" className="pt-20 text-center md:pt-28">
          <div className={WRAP}>
            <h1 className="mx-auto max-w-[18ch] font-[var(--font-heading)] text-[clamp(2.5rem,6vw,5rem)] font-semibold leading-[1.05] tracking-[-0.035em] text-[var(--color-navy)]">
              Healthcare websites that earn patients&apos; trust before the first visit
            </h1>
            <p className="mx-auto mt-7 max-w-[54ch] text-lg leading-relaxed text-[var(--color-body-text)]">
              We design and build secure, fast websites for doctors, clinics and hospitals, with online booking, SEO and WhatsApp built in.
            </p>
            <div className="mt-9 flex flex-wrap justify-center gap-3">
              <a href="#contact" className={`${BTN} bg-[var(--color-navy)] text-white hover:bg-[var(--color-brand-blue)]`}>Speak with our team</a>
              <a href="#about" className={`${BTN} border border-[var(--color-navy)] text-[var(--color-navy)]`}>Follow the patient journey</a>
            </div>
            <div ref={heroImage} className="mt-16 origin-top overflow-hidden rounded-3xl shadow-2xl">
              <img src={`${UP}Healthcare-11-1024x819.png`} alt="Healthcare website design showcase" className="max-h-[640px] w-full object-cover object-top" />
            </div>
            <dl className="grid grid-cols-3 py-14">
              {[['100+', 'Projects delivered'], ['95+', 'Happy clients'], ['100%', 'Mobile friendly']].map(([n, l]) => (
                <div key={l} className="flex flex-col-reverse">
                  <dt className="text-sm text-[var(--color-body-text)]">{l}</dt>
                  <dd className="font-[var(--font-heading)] text-4xl font-semibold text-[var(--color-navy)]">{n}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section id="about" className="bg-[var(--color-navy)] py-24 text-white">
          <div className={WRAP}>
            <h2 className={`${H2} max-w-[20ch]`}>From first search to booked visit</h2>
            <div className="mt-10 grid gap-12 lg:grid-cols-[1.25fr_0.75fr] lg:gap-20">
              <div className="sticky top-32 hidden h-[60vh] self-start lg:block">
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
                  <li key={title} data-step className={`flex flex-col justify-center py-10 transition-opacity duration-500 lg:min-h-[60vh] ${i === step ? '' : 'lg:opacity-30'}`}>
                    <span className="font-[var(--font-heading)] text-5xl font-light text-[var(--color-orange)]">{i + 1}</span>
                    <h3 className="mt-4 font-[var(--font-heading)] text-2xl font-semibold">{title}</h3>
                    <p className="mt-3 leading-relaxed text-white/70">{text}</p>
                    <img src={UP + img} alt="" className="mt-6 rounded-xl lg:hidden" />
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        <section id="work" className="bg-white py-24">
          <div className={WRAP}>
            <Reveal className="mb-12">
              <h2 className={`${H2} text-[var(--color-navy)]`}>Practices we&apos;ve built for</h2>
              <p className="mt-4 max-w-[58ch] text-[var(--color-body-text)]">High-performing sites across specialities built for trust and online bookings.</p>
            </Reveal>
            {/* Cards stack on top of each other while scrolling */}
            {WORK.map(([title, type, headline, img], i) => (
              <article key={title} className="sticky mb-10 grid overflow-hidden rounded-3xl border border-[var(--color-border)] bg-[var(--color-page-bg)] shadow-xl lg:grid-cols-[0.7fr_1.3fr]" style={{ top: `${96 + i * 14}px` }}>
                <div className="flex flex-col justify-between gap-6 p-8 lg:p-10">
                  <div>
                    <h3 className="font-[var(--font-heading)] text-2xl font-semibold text-[var(--color-navy)]">{title}</h3>
                    <p className="mt-1 text-sm text-[var(--color-body-text)]">{type}</p>
                  </div>
                  <p className="font-[var(--font-accent)] text-xl italic text-[var(--color-brand-blue)]">{headline}</p>
                </div>
                <img src={UP + img} alt={`${title} website`} className="h-56 w-full object-cover object-top md:h-80 lg:h-[420px]" />
              </article>
            ))}
          </div>
        </section>

        <section id="plans" className="py-24">
          <Reveal className={WRAP}>
            <h2 className={`${H2} text-[var(--color-navy)]`}>Packages that fit your practice</h2>
            <p className="mt-4 text-[var(--color-body-text)]">Pick the scope that matches your clinic today. Upgrade whenever you grow.</p>
            <div className="mt-12 grid gap-5 lg:grid-cols-3">
              {PACKAGES.map((p) => (
                <div key={p.name} className={`flex flex-col rounded-3xl p-9 ${p.popular ? 'bg-[var(--color-navy)] text-white shadow-2xl' : 'border border-[var(--color-border)] bg-white'}`}>
                  <h3 className="font-[var(--font-heading)] font-semibold">{p.name}{p.popular && <span className="ml-3 rounded-full bg-[var(--color-orange)] px-3 py-1 text-xs text-white">Popular</span>}</h3>
                  <div className="mt-4 font-[var(--font-heading)] text-5xl font-semibold">{p.price}</div>
                  <p className="mt-2 text-sm opacity-70">{p.sub}</p>
                  <ul className="my-8 flex-1 space-y-3 text-sm">
                    {p.features.map((f) => f.startsWith('!')
                      ? <li key={f} className="opacity-40">– <span className="sr-only">Not included: </span>{f.slice(1)}</li>
                      : <li key={f}><span className="text-[var(--color-orange)]">✓</span> {f}</li>)}
                  </ul>
                  <a href="#contact" className={`${BTN} justify-center ${p.popular ? 'bg-[var(--color-orange)] text-white' : 'border border-[var(--color-navy)] text-[var(--color-navy)]'}`}>Choose {p.name}</a>
                </div>
              ))}
            </div>
          </Reveal>
        </section>

        <section aria-label="Client testimonial" className="bg-white py-28 text-center">
          <Reveal className={WRAP}>
            <blockquote className="mx-auto max-w-[28ch] font-[var(--font-heading)] text-[clamp(1.7rem,3.5vw,3rem)] font-medium leading-[1.3] text-[var(--color-navy)]">
              “Walstar delivered a healthcare website that balanced functionality with a modern visual experience.”
            </blockquote>
            <p className="mt-6 font-semibold text-[var(--color-navy)]">Dr. Derek Ovadia</p>
            <p className="mt-3 text-sm text-[var(--color-body-text)]">Rated 5.0 on Trustpilot, Google, Clutch and GoodFirms</p>
          </Reveal>
        </section>

        <section id="faq" className="py-24">
          <Reveal className="mx-auto w-[90%] max-w-[820px]">
            <h2 className={`${H2} mb-10 text-center text-[var(--color-navy)]`}>Questions we hear often</h2>
            {FAQS.map(([q, a], i) => (
              <details key={q} open={i === 0} className="group border-b border-[var(--color-border)]">
                <summary className="flex cursor-pointer list-none justify-between gap-6 py-6 font-[var(--font-heading)] text-lg font-medium text-[var(--color-navy)] [&::-webkit-details-marker]:hidden">
                  {q}<span aria-hidden="true" className="text-2xl text-[var(--color-orange)] transition group-open:rotate-45">+</span>
                </summary>
                <p className="pb-6 leading-relaxed text-[var(--color-body-text)]">{a}</p>
              </details>
            ))}
          </Reveal>
        </section>

        <section id="contact" className="bg-[var(--color-navy)] py-32 text-center text-white">
          <Reveal className={WRAP}>
            <h2 className={`${H2} mx-auto max-w-[20ch]`}>Need a website that brings in more patients?</h2>
            <p className="mt-5 text-white/70">Tell us about your practice and we&apos;ll send a plan within a day.</p>
            <Link href="mailto:sales@walstartechnologies.com" className={`${BTN} mt-9 bg-[var(--color-orange)] text-white hover:bg-[var(--color-orange-hover)]`}>Book a free consultation</Link>
          </Reveal>
        </section>
      </main>

      <WalstarFooter />
    </div>
  );
}
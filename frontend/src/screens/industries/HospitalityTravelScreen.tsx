'use client';

import { useState } from 'react';
import Link from 'next/link';
import { IndustryHero } from '@/components/industries/IndustryHero';
import { WalstarFooter } from '@/components/layout/WalstarFooter';
import type { FooterData, NavbarData, ProductItem, ServiceItem, SiteSetting } from '@/types/strapi';

const UP = 'https://walstartechnologies.com/wp-content/uploads/2026/05/';

const WORK = [
  ['Bloom Field Bali', 'Travel & Hospitality', 'bloomfieldbali-1024x491.png'],
  ['Rocky Point Owner Direct', 'Vacation Rentals', 'rockypointownerdirect-1024x491.png'],
  ['Clemonte Hotel', 'Hotel & Hospitality', 'clemonte-1024x491.png'],
  ['Ecos Travel', 'Travel Agency, WordPress', 'travel-trip-vacation-holiday-journey-tourism-1024x646.webp'],
  ['Etched By Travel', 'Travel & Tourism, WordPress', 'two-women-are-holding-map-while-waiting-train-tourism-concept-1024x683.webp'],
];

const STRENGTHS = [
  ['Destinations and itineraries', 'Rich destination pages and structured tour package layouts that inspire travelers to book.'],
  ['Booking and inquiries', 'Custom booking forms, WhatsApp chat, and lead capture built for high conversion.'],
  ['Fast, secure, SEO-ready', 'Optimized for search engines and mobile travelers worldwide.'],
];

// A leading "!" marks a feature that is not included
const PACKAGES = [
  {
    name: 'Starter', price: '$299', sub: '10 tour packages, delivered in 5–7 days',
    features: ['Mobile Responsive', 'Basic SEO', '10 Tour Packages Upload', '5 Destination Pages Setup', 'Basic Testimonials & Reviews', '1 Booking / Inquiry Form', 'Security & Backup', '!WhatsApp Integration', '!SEO Optimization Plus', '1 Revision Round, 7 Days Support'],
  },
  {
    name: 'Business', price: '$499', sub: '25 tour packages, delivered in 10–14 days', popular: true,
    features: ['Mobile Responsive', 'Basic SEO', '25 Tour Packages Upload', '15 Destination Pages Setup', 'Advanced Testimonials & Reviews', '5 Booking / Inquiry Forms', 'WhatsApp Integration', 'Security & Backup', '!SEO Optimization Plus', '2 Revision Rounds, 15 Days Support'],
  },
  {
    name: 'Professional', price: '$699', sub: '20+ tour packages, delivered in 14–21 days',
    features: ['Mobile Responsive', 'SEO Optimization Plus', '20+ Tour Packages Upload', '30 Destination Pages Setup', 'Premium Testimonials & Reviews', 'Unlimited Booking / Inquiry Forms', 'WhatsApp Integration', 'Security & Backup', '3 Revision Rounds, 30 Days Support'],
  },
];

const TESTIMONIALS = [
  ['Marco Rossi', 'Managing Director, Clemonte Hotel', 'Walstar transformed our resort website into a high-converting booking engine. Direct room inquiries doubled within the first two months.'],
  ['Putu Wijaya', 'Founder, Bloom Field Bali', 'Our Bali tour packages now look extraordinary on mobile. Travelers can browse itineraries and message our team on WhatsApp in seconds.'],
  ['Elena Vance', 'Operations Lead, Rocky Point Owner Direct', 'Clean design, fast loading, and seamless property inquiry forms. Walstar delivered our vacation rental platform ahead of schedule.'],
  ['Carlos Mendez', 'Director, Ecos Travel', 'From SEO structure to custom destination pages, every detail was handled with care. Our organic travel leads have grown steadily.'],
  ['Sophia Laurent', 'Co-Founder, Etched By Travel', 'The team understood our boutique travel brand immediately and built a WordPress experience that feels effortless for our clients.'],
];

const FAQS = [
  ['What types of travel and hospitality businesses do you build websites for?', 'We create websites for travel agencies, tour operators, hotels, resorts, vacation rental businesses, tourism companies, and hospitality brands.'],
  ['Can you showcase tour packages and travel destinations on the website?', 'Yes. We can create dedicated tour package pages and destination pages with detailed itineraries, images, pricing information, and booking options.'],
  ['Do you provide booking and inquiry form integration?', 'Absolutely. We can integrate custom booking forms, inquiry forms, and lead capture forms to help convert website visitors into customers.'],
  ['Will my travel website be mobile-friendly and SEO optimized?', 'Yes. Every website we build is fully responsive and optimized for search engines to help attract more travelers and improve online visibility.'],
  ['Can you add customer reviews and WhatsApp integration?', 'Yes. We can include testimonial and review sections, along with WhatsApp integration, to build trust and make it easier for travelers to contact your team.'],
];

const WRAP = 'mx-auto w-[90%] max-w-[1280px]';
const SECTION = 'py-6 lg:py-12';
const H2 = 'font-[var(--font-heading)] text-[clamp(2rem,3.6vw,3.25rem)] font-semibold leading-[1.1] tracking-[-0.025em]';
const BODY = 'leading-relaxed text-[var(--color-body-text)]';
const BTN = 'inline-flex items-center justify-center rounded-full px-7 py-3.5 text-sm font-semibold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-orange)]';

function Heading({ title, text }: { title: string; text: string }) {
  return (
    <div className="mb-12 grid items-end gap-5 lg:grid-cols-[1.2fr_0.8fr] lg:gap-20">
      <h2 className={`${H2} text-[var(--color-navy)]`}>{title}</h2>
      <p className={`${BODY} max-w-[52ch]`}>{text}</p>
    </div>
  );
}

export function HospitalityTravelScreen({
  siteSetting, navbar, services, products, footer,
}: {
  siteSetting: SiteSetting | null;
  navbar?: NavbarData | null;
  services?: ServiceItem[];
  products?: ProductItem[];
  footer?: FooterData | null;
}) {
  const [active, setActive] = useState(0);
  const [author, role, quote] = TESTIMONIALS[active];

  return (
    <div className="min-h-screen bg-[var(--color-page-bg)] font-[var(--font-body)] text-[var(--color-ink)]">
      <IndustryHero
        siteSetting={siteSetting}
        navbar={navbar}
        services={services}
        products={products}
        currentPath="/hospitality-and-travel-web-solution"
        badge="Hospitality & Travel Web Solutions"
        title="Hospitality & Travel Websites Designed to Increase Bookings & Build Traveler Trust"
        description="Attract more travelers, showcase your destinations, and grow your travel business with modern, fast, and conversion-focused travel websites built for agencies, tour operators, and hospitality brands."
        backgroundImage={`${UP}travel-trip-vacation-holiday-journey-tourism-2048x1293.webp`}
        primaryCtaLabel="Speak With Our Team"
        primaryCtaHref="#contact"
        secondaryCtaLabel="Explore Portfolio"
        secondaryCtaHref="#work"
        highlights={['Mobile Responsive Design', 'Online Booking Integration', 'SEO Optimized Travel Websites', 'Fast & Secure Hosting Support']}
      />

      <main className="relative z-10 bg-[var(--color-page-bg)]">
        <section id="about" className={`bg-white ${SECTION}`}>
          <div className={WRAP}>
            <Heading
              title="WordPress websites for the hospitality and travel industry"
              text="We design high-performance websites for travel agencies, tour operators, hotels, and travel brands, built to generate bookings, capture leads, and showcase destinations beautifully."
            />
            <div className="grid gap-4 md:grid-cols-[1.6fr_1fr]">
              <img src={`${UP}two-women-are-holding-map-while-waiting-train-tourism-concept-1024x683.webp`} alt="Tourists planning a route with a map" className="h-72 w-full rounded-2xl object-cover md:h-[440px]" />
              <img src={`${UP}couple-doing-selfie-street-768x1152.webp`} alt="Travelers exploring a destination" className="h-72 w-full rounded-2xl object-cover md:h-[440px]" />
            </div>
            <div className="mt-12 grid gap-8 md:grid-cols-3">
              {STRENGTHS.map(([title, text]) => (
                <div key={title} className="border-t-2 border-[var(--color-navy)] pt-5">
                  <h3 className="mb-2 font-[var(--font-heading)] text-lg font-semibold text-[var(--color-navy)]">{title}</h3>
                  <p className={`text-sm ${BODY}`}>{text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="work" className={SECTION}>
          <div className={WRAP}>
            <Heading title="Selected travel and hospitality work" text="Websites we've designed and developed for travel agencies, tour operators, and tourism businesses." />
            <div className="grid gap-x-6 gap-y-10 md:grid-cols-6">
              {WORK.map(([title, type, file], i) => (
                <figure key={title} className={`group ${i < 2 ? 'md:col-span-3' : 'md:col-span-2'}`}>
                  <div className="overflow-hidden rounded-2xl border border-[var(--color-border)] bg-white">
                    <div className="flex gap-1.5 border-b border-[var(--color-border)] px-4 py-3" aria-hidden="true">
                      {[0, 1, 2].map((d) => <span key={d} className="h-2 w-2 rounded-full bg-[var(--color-border)]" />)}
                    </div>
                    <img src={UP + file} alt={title} className={`w-full object-cover object-top transition duration-700 motion-safe:group-hover:scale-[1.03] ${i < 2 ? 'h-64 lg:h-80' : 'h-56'}`} />
                  </div>
                  <figcaption className="mt-4">
                    <div className="font-[var(--font-heading)] text-lg font-semibold text-[var(--color-navy)]">{title}</div>
                    <div className="text-sm text-[var(--color-body-text)]">{type}</div>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        <section id="plans" className={`bg-white ${SECTION}`}>
          <div className={WRAP}>
            <Heading title="Packages for every tour catalog" text="Pick the package that fits your destinations and tour catalog today." />
            <div className="grid gap-5 lg:grid-cols-3">
              {PACKAGES.map((p) => (
                <div key={p.name} className={`flex flex-col rounded-2xl p-8 lg:p-10 ${p.popular ? 'bg-[var(--color-navy)] text-white shadow-2xl' : 'border border-[var(--color-border)]'}`}>
                  <div className="flex items-center justify-between">
                    <h3 className="font-[var(--font-heading)] text-lg font-semibold">{p.name}</h3>
                    {p.popular && <span className="rounded-full bg-[var(--color-orange)] px-3 py-1 text-xs font-semibold text-white">Most popular</span>}
                  </div>
                  <div className="mt-5 font-[var(--font-heading)] text-6xl font-semibold tracking-[-0.04em]">{p.price}</div>
                  <p className="mt-2 text-sm opacity-70">{p.sub}</p>
                  <a href="#contact" className={`${BTN} mt-7 ${p.popular ? 'bg-[var(--color-orange)] text-white hover:bg-[var(--color-orange-hover)]' : 'border border-[var(--color-navy)] text-[var(--color-navy)] hover:bg-[var(--color-navy)] hover:text-white'}`}>
                    Choose {p.name}
                  </a>
                  <ul className={`mt-8 space-y-3 border-t pt-7 text-sm ${p.popular ? 'border-white/15' : 'border-[var(--color-border)]'}`}>
                    {p.features.map((f) => {
                      const off = f.startsWith('!');
                      return (
                        <li key={f} className={`flex gap-3 ${off ? 'opacity-40' : ''}`}>
                          <span aria-hidden="true" className="w-4 text-[var(--color-orange)]">{off ? '–' : '✓'}</span>
                          {off ? <><span className="sr-only">Not included: </span>{f.slice(1)}</> : f}
                        </li>
                      );
                    })}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section aria-label="Client testimonials" className={`bg-[var(--color-navy)] text-white ${SECTION}`}>
          <div className={WRAP}>
            <h2 className="text-sm font-medium text-white/60">What our clients say</h2>
            <blockquote aria-live="polite" className="mt-6 min-h-[7em] max-w-[30ch] font-[var(--font-heading)] text-[clamp(1.6rem,3.2vw,2.75rem)] font-medium leading-[1.3] tracking-[-0.015em]">
              “{quote}”
            </blockquote>
            <p className="mt-6 text-sm text-white/70"><strong className="text-white">{author}</strong>, {role}</p>
            <div className="mt-12 grid gap-x-4 sm:grid-cols-3 lg:grid-cols-5">
              {TESTIMONIALS.map(([name, r], i) => (
                <button key={name} type="button" aria-pressed={i === active} onClick={() => setActive(i)} className={`border-t-2 py-4 text-left transition ${i === active ? 'border-[var(--color-orange)]' : 'border-white/15 opacity-60 hover:opacity-100'}`}>
                  <span className="block text-sm font-semibold">{name}</span>
                  <span className="block text-xs text-white/70">{r}</span>
                </button>
              ))}
            </div>
            <p className="mt-8 text-xs text-white/60">Rated 5.0 on Trustpilot, Google, Clutch and GoodFirms</p>
          </div>
        </section>

        <section id="faq" className={`bg-white ${SECTION}`}>
          <div className={`${WRAP} grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20`}>
            <div>
              <h2 className={`${H2} text-[var(--color-navy)]`}>Questions we hear often</h2>
              <p className={`mt-5 max-w-[42ch] ${BODY}`}>Have a custom requirement for your travel or hospitality website? Reach out to our team.</p>
            </div>
            <div className="border-t border-[var(--color-border)]">
              {FAQS.map(([q, a], i) => (
                <details key={q} open={i === 0} className="group border-b border-[var(--color-border)]">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 font-[var(--font-heading)] text-lg font-medium text-[var(--color-navy)] [&::-webkit-details-marker]:hidden">
                    {q}
                    <span aria-hidden="true" className="text-2xl font-light text-[var(--color-orange)] transition group-open:rotate-45">+</span>
                  </summary>
                  <p className={`max-w-[62ch] pb-6 text-sm ${BODY}`}>{a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="bg-[#f3f4f6] pb-1">
          <div className={WRAP}>
            <div className="relative overflow-hidden rounded-3xl bg-[var(--color-navy)] px-8 py-16 text-center text-white lg:py-24">
              <img src={`${UP}travel-trip-vacation-holiday-journey-tourism-2048x1293.webp`} alt="" className="absolute inset-0 h-full w-full object-cover opacity-20" />
              <div className="relative">
                <h2 className={`${H2} mx-auto max-w-[20ch]`}>Ready to grow your travel and hospitality bookings?</h2>
                <p className="mx-auto mt-5 max-w-[48ch] text-white/75">Tell us about your destinations and goals, and we'll send a tailored plan within one business day.</p>
                <Link href="mailto:sales@walstartechnologies.com" className={`${BTN} mt-9 bg-[var(--color-orange)] text-white hover:bg-[var(--color-orange-hover)]`}>
                  Book a free consultation
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <div className="relative z-10 bg-[#f3f4f6] pt-2">
        <WalstarFooter footer={footer ?? undefined} siteSetting={siteSetting ?? undefined} />
      </div>
    </div>
  );
}
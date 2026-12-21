'use client';

import { useState } from 'react';
import Link from 'next/link';
import { IndustryHero } from '@/components/industries/IndustryHero';
import { WalstarFooter } from '@/components/layout/WalstarFooter';
import type { FooterData, NavbarData, ProductItem, ServiceItem, SiteSetting } from '@/types/strapi';

const UP = 'https://walstartechnologies.com/wp-content/uploads/2026/05/';

/* ----------------------------- CONTENT ----------------------------- */

const STATS = [
  ['2017', 'Building digital products since'],
  ['12', 'Industries served'],
  ['02', 'ISO quality certifications'],
  ['5/5', 'Rated on Clutch, Google & GoodFirms'],
];

const STRENGTHS = [
  ['Destinations & itineraries', 'Rich destination pages and structured tour package layouts that inspire travelers to book.'],
  ['Booking & inquiries', 'Custom booking forms, WhatsApp chat, and lead capture built for high conversion.'],
  ['Fast, secure, SEO-ready', 'Optimized for search engines and mobile travelers worldwide.'],
];

// [tag, title, text]
const CAPABILITIES = [
  ['Inspire', 'Tour Package Pages', 'Itineraries, galleries, inclusions and pricing laid out so travelers can compare and book with confidence.'],
  ['Showcase', 'Destination Pages', 'Editorial-quality destination pages that rank on search and move visitors toward a package.'],
  ['Convert', 'Booking & Inquiry Forms', 'Custom booking, inquiry and lead-capture forms that turn visits into real conversations.'],
  ['Connect', 'WhatsApp Integration', 'One-tap chat so travelers can reach your team the moment they have a question.'],
  ['Build trust', 'Reviews & Testimonials', 'Social proof sections that put real traveler feedback right where decisions are made.'],
  ['Get found', 'SEO & Performance', 'Fast loading, mobile-first pages with search-friendly structure from day one.'],
];

const PROCESS = [
  ['Strategy & Planning', 'Define your destinations, audience and booking goals, then map a roadmap for measurable growth.'],
  ['Design & Architecture', 'Create user flows, wireframes and a responsive, brand-aligned travel experience.'],
  ['Development & Testing', 'Build with clean code and continuous feedback, tested across devices and browsers.'],
  ['Deploy & Scale', 'Launch securely, optimize performance, and keep improving to grow bookings.'],
];

const WORK = [
  ['Bloom Field Bali', 'Travel & Hospitality', 'bloomfieldbali-1024x491.png'],
  ['Rocky Point Owner Direct', 'Vacation Rentals', 'rockypointownerdirect-1024x491.png'],
  ['Clemonte Hotel', 'Hotel & Hospitality', 'clemonte-1024x491.png'],
  ['Ecos Travel', 'Travel Agency, WordPress', 'travel-trip-vacation-holiday-journey-tourism-1024x646.webp'],
  ['Etched By Travel', 'Travel & Tourism, WordPress', 'two-women-are-holding-map-while-waiting-train-tourism-concept-1024x683.webp'],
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

/* ----------------------------- STYLES ------------------------------ */

const WRAP = 'mx-auto w-[90%] max-w-[1280px]';
const SECTION = 'py-16 lg:py-24';
const H2 = 'font-[var(--font-heading)] text-[clamp(2rem,3.6vw,3.25rem)] font-semibold leading-[1.1] tracking-[-0.025em]';
const BODY = 'leading-relaxed text-[var(--color-body-text)]';
const BTN = 'inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-orange)]';
const CARD = 'rounded-3xl border border-[var(--color-border)] bg-white transition duration-300';

/* --------------------------- SMALL PARTS --------------------------- */

function Eyebrow({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return (
    <span className={`inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] ${light ? 'text-white/70' : 'text-[var(--color-orange)]'}`}>
      <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[var(--color-orange)]" />
      {children}
    </span>
  );
}

function Heading({ eyebrow, title, text, center = false }: { eyebrow: string; title: string; text?: string; center?: boolean }) {
  return (
    <div className={`mb-12 lg:mb-16 ${center ? 'mx-auto max-w-[780px] text-center' : 'grid items-end gap-5 lg:grid-cols-[1.2fr_0.8fr] lg:gap-20'}`}>
      <div>
        <Eyebrow>{eyebrow}</Eyebrow>
        <h2 className={`${H2} mt-4 text-[var(--color-navy)]`}>{title}</h2>
      </div>
      {text && <p className={`${BODY} ${center ? 'mt-5' : 'max-w-[52ch]'}`}>{text}</p>}
    </div>
  );
}

function Arrow() {
  return (
    <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" fill="none">
      <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function initials(name: string) {
  return name.split(' ').map((n) => n[0]).join('').slice(0, 2);
}

/* ----------------------------- SCREEN ------------------------------ */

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
        {/* ------------------------- STATS ------------------------- */}
        <section aria-label="Walstar at a glance" className="relative z-20 -mt-10 pb-4 lg:-mt-14">
          <div className={WRAP}>
            <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-[var(--color-border)] bg-[var(--color-border)] shadow-xl lg:grid-cols-4">
              {STATS.map(([value, label]) => (
                <div key={label} className="bg-white px-6 py-7 text-center lg:py-9">
                  <dt className="font-[var(--font-heading)] text-4xl font-semibold tracking-[-0.03em] text-[var(--color-navy)] lg:text-5xl">{value}</dt>
                  <dd className="mt-2 text-xs text-[var(--color-body-text)] lg:text-sm">{label}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* ------------------------- ABOUT ------------------------- */}
        <section id="about" className={SECTION}>
          <div className={WRAP}>
            <Heading
              eyebrow="About this solution"
              title="WordPress websites for the hospitality and travel industry"
              text="We design high-performance websites for travel agencies, tour operators, hotels, and travel brands, built to generate bookings, capture leads, and showcase destinations beautifully."
            />

            <div className="grid items-stretch gap-5 lg:grid-cols-[1.5fr_1fr]">
              <div className="relative overflow-hidden rounded-3xl">
                <img src={`${UP}two-women-are-holding-map-while-waiting-train-tourism-concept-1024x683.webp`} alt="Tourists planning a route with a map" className="h-80 w-full object-cover lg:h-full lg:min-h-[480px]" />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/60 to-transparent p-6 text-white lg:p-8">
                  <p className="font-[var(--font-heading)] text-xl font-semibold">Built to make travelers say “book now”.</p>
                </div>
              </div>
              <div className="relative overflow-hidden rounded-3xl">
                <img src={`${UP}couple-doing-selfie-street-768x1152.webp`} alt="Travelers exploring a destination" className="h-80 w-full object-cover lg:h-full lg:min-h-[480px]" />
                <div className="absolute left-5 top-5 rounded-full bg-white px-4 py-2 text-xs font-semibold text-[var(--color-navy)] shadow-lg">
                  ★ 5.0 client rating
                </div>
              </div>
            </div>

            <div className="mt-8 grid gap-5 md:grid-cols-3">
              {STRENGTHS.map(([title, text], i) => (
                <div key={title} className={`${CARD} p-7 hover:-translate-y-1 hover:shadow-xl`}>
                  <span className="font-[var(--font-heading)] text-sm font-semibold text-[var(--color-orange)]">0{i + 1}</span>
                  <h3 className="mb-2 mt-3 font-[var(--font-heading)] text-xl font-semibold text-[var(--color-navy)]">{title}</h3>
                  <p className={`text-sm ${BODY}`}>{text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ---------------------- CAPABILITIES --------------------- */}
        <section id="capabilities" className={`bg-white ${SECTION}`}>
          <div className={WRAP}>
            <Heading
              eyebrow="Capabilities"
              title="Everything a travel website needs to turn visitors into bookings"
              text="From tour catalogs to WhatsApp chat, every feature is designed around how travelers actually research and book."
            />
            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {CAPABILITIES.map(([tag, title, text]) => (
                <article key={title} className={`${CARD} group bg-[var(--color-page-bg)] p-8 hover:-translate-y-1 hover:border-[var(--color-orange)] hover:shadow-xl`}>
                  <span className="inline-block rounded-full bg-[var(--color-navy)] px-3 py-1 text-xs font-semibold text-white">{tag}</span>
                  <h3 className="mb-3 mt-6 font-[var(--font-heading)] text-xl font-semibold text-[var(--color-navy)]">{title}</h3>
                  <p className={`text-sm ${BODY}`}>{text}</p>
                  <span aria-hidden="true" className="mt-6 inline-flex text-[var(--color-orange)] transition group-hover:translate-x-1"><Arrow /></span>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ------------------------ PROCESS ------------------------ */}
        <section id="process" className={`bg-[var(--color-navy)] text-white ${SECTION}`}>
          <div className={WRAP}>
            <div className="mb-12 grid items-end gap-5 lg:mb-16 lg:grid-cols-[1.2fr_0.8fr] lg:gap-20">
              <div>
                <Eyebrow light>Our process</Eyebrow>
                <h2 className={`${H2} mt-4`}>From idea to a live travel website</h2>
              </div>
              <p className="max-w-[52ch] leading-relaxed text-white/70">A clear four-step approach keeps your launch on schedule and your goals front and center.</p>
            </div>
            <ol className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
              {PROCESS.map(([title, text], i) => (
                <li key={title} className="relative rounded-3xl border border-white/15 bg-white/[0.04] p-7 transition hover:bg-white/[0.08]">
                  <span className="font-[var(--font-heading)] text-5xl font-semibold tracking-[-0.04em] text-[var(--color-orange)]">0{i + 1}</span>
                  <h3 className="mb-3 mt-6 font-[var(--font-heading)] text-lg font-semibold">{title}</h3>
                  <p className="text-sm leading-relaxed text-white/70">{text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* -------------------------- WORK ------------------------- */}
        <section id="work" className={SECTION}>
          <div className={WRAP}>
            <Heading
              eyebrow="Case studies"
              title="Real travel projects. Measurable booking results."
              text="Websites we've designed and developed for travel agencies, tour operators, and tourism businesses."
            />
            <div className="grid gap-6 md:grid-cols-6">
              {WORK.map(([title, type, file], i) => (
                <figure key={title} className={`group ${CARD} overflow-hidden hover:shadow-2xl ${i < 2 ? 'md:col-span-3' : 'md:col-span-2'}`}>
                  <div className="overflow-hidden bg-[var(--color-page-bg)]">
                    <div className="flex gap-1.5 border-b border-[var(--color-border)] bg-white px-4 py-3" aria-hidden="true">
                      {[0, 1, 2].map((d) => <span key={d} className="h-2 w-2 rounded-full bg-[var(--color-border)]" />)}
                    </div>
                    <img src={UP + file} alt={title} className={`w-full object-cover object-top transition duration-700 motion-safe:group-hover:scale-[1.04] ${i < 2 ? 'h-64 lg:h-80' : 'h-56'}`} />
                  </div>
                  <figcaption className="flex items-center justify-between gap-4 p-6">
                    <div>
                      <div className="font-[var(--font-heading)] text-lg font-semibold text-[var(--color-navy)]">{title}</div>
                      <div className="mt-1 text-sm text-[var(--color-body-text)]">{type}</div>
                    </div>
                    <span aria-hidden="true" className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[var(--color-border)] text-[var(--color-navy)] transition group-hover:border-[var(--color-orange)] group-hover:bg-[var(--color-orange)] group-hover:text-white">
                      <Arrow />
                    </span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* ------------------------ PACKAGES ----------------------- */}
        <section id="plans" className={`bg-white ${SECTION}`}>
          <div className={WRAP}>
            <Heading
              eyebrow="Packages"
              title="Transparent packages for every tour catalog"
              text="Pick the package that fits your destinations and tour catalog today, and upgrade as you grow."
              center
            />
            <div className="grid items-stretch gap-5 lg:grid-cols-3">
              {PACKAGES.map((p) => (
                <div key={p.name} className={`flex flex-col rounded-3xl p-8 lg:p-10 ${p.popular ? 'bg-[var(--color-navy)] text-white shadow-2xl lg:-my-4' : 'border border-[var(--color-border)] bg-[var(--color-page-bg)]'}`}>
                  <div className="flex items-center justify-between">
                    <h3 className="font-[var(--font-heading)] text-xl font-semibold">{p.name}</h3>
                    {p.popular && <span className="rounded-full bg-[var(--color-orange)] px-3 py-1 text-xs font-semibold text-white">Most popular</span>}
                  </div>
                  <div className="mt-6 font-[var(--font-heading)] text-6xl font-semibold tracking-[-0.04em]">{p.price}</div>
                  <p className="mt-2 text-sm opacity-70">{p.sub}</p>
                  <a href="#contact" className={`${BTN} mt-7 ${p.popular ? 'bg-[var(--color-orange)] text-white hover:bg-[var(--color-orange-hover)]' : 'border border-[var(--color-navy)] text-[var(--color-navy)] hover:bg-[var(--color-navy)] hover:text-white'}`}>
                    Choose {p.name} <Arrow />
                  </a>
                  <ul className={`mt-8 space-y-3 border-t pt-7 text-sm ${p.popular ? 'border-white/15' : 'border-[var(--color-border)]'}`}>
                    {p.features.map((f) => {
                      const off = f.startsWith('!');
                      return (
                        <li key={f} className={`flex gap-3 ${off ? 'opacity-40' : ''}`}>
                          <span aria-hidden="true" className="w-4 shrink-0 text-[var(--color-orange)]">{off ? '–' : '✓'}</span>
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

        {/* ---------------------- TESTIMONIALS --------------------- */}
        <section aria-label="Client testimonials" className={SECTION}>
          <div className={WRAP}>
            <Heading
              eyebrow="Honest clients"
              title="What our clients say about working with Walstar"
              text="Real feedback from travel and hospitality businesses that trust us with their digital presence."
            />
            <div className="grid gap-5 lg:grid-cols-[1.3fr_1fr]">
              <div className="flex flex-col justify-between rounded-3xl bg-[var(--color-navy)] p-8 text-white lg:p-12">
                <span aria-hidden="true" className="font-[var(--font-heading)] text-7xl leading-none text-[var(--color-orange)]">“</span>
                <blockquote aria-live="polite" className="min-h-[9em] font-[var(--font-heading)] text-[clamp(1.35rem,2.4vw,2rem)] font-medium leading-[1.35] tracking-[-0.01em]">
                  {quote}
                </blockquote>
                <div className="mt-8 flex items-center gap-4 border-t border-white/15 pt-6">
                  <span aria-hidden="true" className="flex h-12 w-12 items-center justify-center rounded-full bg-[var(--color-orange)] text-sm font-semibold">{initials(author)}</span>
                  <p className="text-sm text-white/70"><strong className="block text-base text-white">{author}</strong>{role}</p>
                </div>
                <p className="mt-6 text-xs text-white/60">★★★★★ Rated 5.0 on Trustpilot, Google, Clutch and GoodFirms</p>
              </div>

              <div className="grid gap-3">
                {TESTIMONIALS.map(([name, r], i) => (
                  <button
                    key={name}
                    type="button"
                    aria-pressed={i === active}
                    onClick={() => setActive(i)}
                    className={`flex items-center gap-4 rounded-2xl border p-4 text-left transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-orange)] ${i === active ? 'border-[var(--color-orange)] bg-white shadow-lg' : 'border-[var(--color-border)] bg-white/60 hover:bg-white'}`}
                  >
                    <span aria-hidden="true" className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-sm font-semibold ${i === active ? 'bg-[var(--color-orange)] text-white' : 'bg-[var(--color-navy)] text-white'}`}>{initials(name)}</span>
                    <span>
                      <span className="block text-sm font-semibold text-[var(--color-navy)]">{name}</span>
                      <span className="block text-xs text-[var(--color-body-text)]">{r}</span>
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* -------------------------- FAQ -------------------------- */}
        <section id="faq" className={`bg-white ${SECTION}`}>
          <div className={`${WRAP} grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20`}>
            <div className="lg:sticky lg:top-28 lg:self-start">
              <Eyebrow>FAQ</Eyebrow>
              <h2 className={`${H2} mt-4 text-[var(--color-navy)]`}>Common questions about working with Walstar</h2>
              <p className={`mt-5 max-w-[42ch] ${BODY}`}>Have a custom requirement for your travel or hospitality website? Reach out to our team.</p>
              <a href="mailto:sales@walstartechnologies.com" className={`${BTN} mt-8 bg-[var(--color-navy)] text-white hover:bg-[var(--color-orange)]`}>
                Ask our team <Arrow />
              </a>
            </div>
            <div className="space-y-3">
              {FAQS.map(([q, a], i) => (
                <details key={q} open={i === 0} className="group rounded-2xl border border-[var(--color-border)] bg-[var(--color-page-bg)] px-6 transition open:bg-white open:shadow-lg">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 font-[var(--font-heading)] text-lg font-medium text-[var(--color-navy)] [&::-webkit-details-marker]:hidden">
                    {q}
                    <span aria-hidden="true" className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[var(--color-navy)] text-lg font-light text-white transition group-open:rotate-45 group-open:bg-[var(--color-orange)]">+</span>
                  </summary>
                  <p className={`max-w-[62ch] pb-6 text-sm ${BODY}`}>{a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* ------------------------ CONTACT ------------------------ */}
        <section id="contact" className="bg-[#f3f4f6] py-16 lg:py-24">
          <div className={WRAP}>
            <div className="relative overflow-hidden rounded-[2rem] bg-[var(--color-navy)] px-8 py-16 text-white lg:px-16 lg:py-24">
              <img src={`${UP}travel-trip-vacation-holiday-journey-tourism-2048x1293.webp`} alt="" className="absolute inset-0 h-full w-full object-cover opacity-20" />
              <div aria-hidden="true" className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[var(--color-orange)] opacity-30 blur-3xl" />
              <div className="relative grid items-center gap-10 lg:grid-cols-[1.3fr_0.7fr]">
                <div>
                  <Eyebrow light>Let’s talk</Eyebrow>
                  <h2 className={`${H2} mt-4 max-w-[18ch]`}>Ready to grow your travel and hospitality bookings?</h2>
                  <p className="mt-5 max-w-[48ch] text-white/75">Tell us about your destinations and goals, and we’ll send a tailored plan within one business day.</p>
                </div>
                <div className="flex flex-col gap-3">
                  <a href="mailto:sales@walstartechnologies.com" className={`${BTN} bg-[var(--color-orange)] text-white hover:bg-[var(--color-orange-hover)]`}>
                    Book a free consultation <Arrow />
                  </a>
                  <Link href="/services" className={`${BTN} border border-white/30 text-white hover:bg-white hover:text-[var(--color-navy)]`}>
                    Explore all services
                  </Link>
                  <p className="mt-2 text-center text-xs text-white/60">sales@walstartechnologies.com</p>
                </div>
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
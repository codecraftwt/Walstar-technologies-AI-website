'use client';

import { useEffect, useState } from 'react';
import { renderHeadingParts } from '@/components/common/SectionPrimitives';
import { renderNamedSvgIcon } from '@/components/services/ServiceIcons';
import { WalstarTopbar } from '@/components/common/WalstarBranding';
import { WalstarButton } from '@/components/common/WalstarButton';
import { PartnershipPopupModal } from '@/components/contact/PartnershipPopupModal';
import { Navbar } from '@/components/layout/Navbar';
import { WalstarFooter } from '@/components/layout/WalstarFooter';
import { DEFAULT_NAVBAR } from '@/lib/default-landing';
import { getStrapiMediaUrl } from '@/lib/strapi';
import type {
  AgencyCardItem,
  AgencyPartnersSection,
  FooterData,
  NavbarData,
  ProductItem,
  ServiceItem,
  SiteSetting,
} from '@/types/strapi';

const IMG_BASE = 'https://walstartechnologies.com/wp-content/uploads/2026/05/';

const ORBIT_REASONS = [
  {
    title: 'Instant Execution Power',
    desc: 'Start projects faster. Deliver without delays.',
    img: `${IMG_BASE}Screenshot_2.png`,
  },
  {
    title: '100% White-Label',
    desc: 'Fully white-label. Your brand owns everything.',
    img: `${IMG_BASE}Screenshot_3.png`,
  },
  {
    title: 'Scale Without Hiring',
    desc: 'Expand capacity instantly—no overhead, no risk.',
    img: `${IMG_BASE}Screenshot_4.png`,
  },
  {
    title: 'Seamless Team Integration',
    desc: 'We plug into your workflow like your internal team.',
    img: `${IMG_BASE}Screenshot_5.png`,
  },
  {
    title: 'AI-Driven Delivery',
    desc: 'From automation to optimization, we use AI to reduce time, improve output, and increase efficiency.',
    img: `${IMG_BASE}Screenshot_6.png`,
  },
];

const CAPABILITIES = [
  {
    title: 'Web & Product Development',
    desc: 'High-performance websites, SaaS platforms, and scalable apps.',
    img: `${IMG_BASE}Screenshot_10.png`,
  },
  {
    title: 'AI & Automation Systems',
    desc: 'Chatbots, WhatsApp automation, and intelligent workflows.',
    img: `${IMG_BASE}Screenshot_9.png`,
  },
  {
    title: 'UI/UX & Conversion Design',
    desc: 'Modern, user-first interfaces that drive engagement.',
    img: `${IMG_BASE}Screenshot_8.png`,
  },
  {
    title: 'Growth & Performance',
    desc: 'SEO, speed optimization, analytics, and CRO strategies.',
    img: `${IMG_BASE}Screenshot_7.png`,
  },
];

const PROCESS_STEPS = [
  {
    num: '01',
    title: 'Share The Opportunity',
    desc: 'Send us your scope, goals, and timeline.',
    img: `${IMG_BASE}Screenshot_12-1.png`,
  },
  {
    num: '02',
    title: 'We Execute With Intelligence',
    desc: 'AI-assisted workflows + expert team = faster delivery.',
    img: `${IMG_BASE}Screenshot_13-1.png`,
  },
  {
    num: '03',
    title: 'You Win The Client',
    desc: 'Deliver confidently, impress clients, and scale revenue.',
    img: `${IMG_BASE}Screenshot_14-1.png`,
  },
];

const AGENCY_BENEFITS = [
  'Take on bigger projects without hesitation',
  'Deliver faster with consistent quality',
  'Increase profit margins without scaling your team',
  'Focus on closing deals, not managing execution',
];

const ENGAGEMENT_MODELS = [
  {
    title: 'Project-Based',
    desc: 'Fixed scope. Clear timelines. Reliable delivery.',
    img: `${IMG_BASE}cropped_circle_image-2.png`,
  },
  {
    title: 'On-Demand Execution',
    desc: 'Extra bandwidth when you need it most.',
    img: `${IMG_BASE}cropped_circle_image-3.png`,
    featured: true,
  },
  {
    title: 'Dedicated Partnership',
    desc: 'Ongoing support with priority access and consistent output.',
    img: `${IMG_BASE}cropped_circle_image-4.png`,
  },
];

const SOCIAL_PROOF = [
  { num: '01', title: 'Consistent Delivery Across Industries' },
  { num: '02', title: 'Experience With Global Clients' },
  { num: '03', title: 'Built For Long-Term Partnerships' },
];

const TRUST_PILLARS = [
  {
    num: '01',
    title: 'Confidential By Default',
    desc: 'Your clients, your brand—always protected.',
    img: `${IMG_BASE}cropped_circle_image-5.png`,
  },
  {
    num: '02',
    title: 'Quality Without Compromise',
    desc: 'Every delivery meets high performance and design standards.',
    img: `${IMG_BASE}cropped_circle_image-7.png`,
  },
  {
    num: '03',
    title: 'Clear, Fast Communication',
    desc: 'No gaps. No delays. Just smooth execution.',
    img: `${IMG_BASE}cropped_circle_image-6.png`,
  },
];

function resolveMediaOrUrl(
  media?: { url?: string | null } | null,
  url?: string | null,
  fallback?: string
): string | undefined {
  return getStrapiMediaUrl(media?.url) || url?.trim() || fallback;
}

export function AgencyPartnersScreen({
  section,
  navbar,
  footer,
  siteSetting,
  services,
  products,
}: {
  section?: AgencyPartnersSection | null;
  navbar?: NavbarData | null;
  footer?: FooterData | null;
  siteSetting?: SiteSetting;
  services?: ServiceItem[];
  products?: ProductItem[];
}) {
  const [isConsultOpen, setIsConsultOpen] = useState(false);

  const orbitReasons: AgencyCardItem[] =
    section?.orbitReasons?.length
      ? section.orbitReasons
      : ORBIT_REASONS.map((r) => ({ title: r.title, description: r.desc, iconUrl: r.img }));

  const capabilities: AgencyCardItem[] =
    section?.capabilities?.length
      ? section.capabilities
      : CAPABILITIES.map((c) => ({ title: c.title, description: c.desc, imageUrl: c.img }));

  const processSteps: AgencyCardItem[] =
    section?.processSteps?.length
      ? section.processSteps
      : PROCESS_STEPS.map((s) => ({ num: s.num, title: s.title, description: s.desc, iconUrl: s.img }));

  const benefits: AgencyCardItem[] =
    section?.benefits?.length
      ? section.benefits
      : AGENCY_BENEFITS.map((b) => ({ title: b }));

  const engagementModels: AgencyCardItem[] =
    section?.engagementModels?.length
      ? section.engagementModels
      : ENGAGEMENT_MODELS.map((m) => ({
          title: m.title,
          description: m.desc,
          iconUrl: m.img,
          featured: m.featured,
        }));

  const socialProofItems: AgencyCardItem[] =
    section?.socialProofItems?.length
      ? section.socialProofItems
      : SOCIAL_PROOF.map((p) => ({ num: p.num, title: p.title }));

  const trustPillars: AgencyCardItem[] =
    section?.trustPillars?.length
      ? section.trustPillars
      : TRUST_PILLARS.map((t) => ({
          num: t.num,
          title: t.title,
          description: t.desc,
          iconUrl: t.img,
        }));

  const centerStarUrl = resolveMediaOrUrl(
    section?.centerStarImage,
    section?.centerStarImageUrl,
    'https://strapicrm.walstartechnologies.com/uploads/star_c0a2891fe0.gif'
  );
  const benefitsImageUrl = resolveMediaOrUrl(
    section?.benefitsImage,
    section?.benefitsImageUrl,
    `${IMG_BASE}Screenshot_15-1.png`
  );
  const benefitsTickUrl = resolveMediaOrUrl(
    section?.benefitsTickIcon,
    section?.benefitsTickIconUrl,
    `${IMG_BASE}Screenshot_16-1.png`
  );
  const socialProofIconUrl = resolveMediaOrUrl(
    section?.socialProofIcon,
    section?.socialProofIconUrl,
    'https://strapicrm.walstartechnologies.com/uploads/half_star_6f4f9fd8fe.png'
  );
  const heroBadges: string[] = section?.heroBadges?.length
    ? section.heroBadges.map((b) => b.title).filter(Boolean)
    : ['100% White-Label', 'AI-Driven Delivery', 'Scale Without Hiring'];

  useEffect(() => {
    const els = document.querySelectorAll('.ap-reveal');
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('ap-in');
          }
        });
      },
      { threshold: 0.12 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <>
      <style jsx global>{`
        .ap-reveal {
          opacity: 0;
          transition: opacity 0.6s ease-out;
        }
        .ap-reveal.ap-in {
          opacity: 1;
        }
        @media (prefers-reduced-motion: reduce) {
          .ap-reveal { opacity: 1; transition: none; }
        }
      `}</style>

      <WalstarTopbar siteSetting={siteSetting} />

      <div className="bg-white">
        <div className="bg-[#001a33]">
          <Navbar
            data={navbar ?? DEFAULT_NAVBAR}
            initialPath="/agency-partners"
            services={services}
            products={products}
            noTopPadding={true}
          />
        </div>

        {/* Light, Centered Sober Hero */}
        <section className="relative overflow-hidden bg-[#DDEFFF] py-16 text-center sm:py-24">
          <div className="section-container-80 flex flex-col items-center">
            <span className="section-pill">
              {section?.heroPill || 'Agency Partners'}
            </span>

            <h1 className="mt-5 max-w-4xl font-[var(--font-body)] text-3xl font-semibold leading-[1.15] tracking-tight text-[#0b1d36] sm:text-5xl lg:text-[52px]">
              {section?.heroHeadlinePrefix || 'Build capacity. Deliver intelligence.'}{' '}
              <span className="block font-[var(--font-serif)] font-normal italic text-[#2B92F3]">
                {section?.heroHeadlineSerif || 'Scale without limits.'}
              </span>
            </h1>

            <p className="mt-5 text-base font-medium text-[#334155] sm:text-lg">
              {section?.heroSubtitle ||
                "Modern agencies don't just need execution. They need speed, flexibility, and intelligent delivery."}
            </p>
            <p className="section-description mt-2 max-w-2xl text-center">
              {section?.heroDescription ||
                'Walstar Technologies becomes your AI-powered execution layer helping you deliver faster, smarter, and at scale—without hiring.'}
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <WalstarButton
                variant="orange"
                onClick={() => setIsConsultOpen(true)}
              >
                {section?.heroPrimaryCtaLabel || 'Start Partnership'}
              </WalstarButton>
            </div>

            <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
              {heroBadges.map((badge) => (
                <span
                  key={badge}
                  className="ap-float rounded-full bg-white px-5 py-2 text-xs font-semibold text-[#0b1d36] shadow-[0_10px_25px_-8px_rgba(42,88,178,0.28)]"
                >
                  {badge}
                </span>
              ))}
            </div>
          </div>
        </section>
      </div>

      <main className="w-full bg-white">
        {/* Why Smart Agencies Choose Walstar */}
        <section className="py-6 md:py-10">
          <div className="section-container-80">
            <div className="ap-reveal mb-12 flex flex-col items-center text-center">
              <span className="section-pill">
                {section?.orbitPill || 'Who Can Benefit From Walstar Technologies?'}
              </span>
              <h2 className="section-heading mt-3 text-center">
                {renderHeadingParts(
                  section?.orbitHeadingPrefix || 'Why Smart Agencies ',
                  section?.orbitHeadingSerif || 'Choose Walstar'
                )}
              </h2>
            </div>
            <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-[1fr_300px_1fr]">
              {/* Left 2 */}
              <div className="space-y-5">
                {orbitReasons.slice(0, 2).map((item, idx) => {
                  const uploadedIcon = getStrapiMediaUrl(item.icon?.url);
                  return (
                    <article
                      key={item.title}
                      style={{ transitionDelay: `${idx * 100}ms` }}
                      className="ap-reveal group rounded-2xl border border-[#e2e8f0] bg-white p-6 text-left shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#2B92F3]/50 hover:bg-[#EDF6FF]/35 hover:shadow-[0_20px_40px_-15px_rgba(43,146,243,0.18)]"
                    >
                      <div className="flex items-center gap-4">
                        <div
                          className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-[#001a33] text-white transition-colors duration-300 group-hover:bg-[#2B92F3] [&>svg]:h-6 [&>svg]:w-6"
                          aria-hidden="true"
                        >
                          {uploadedIcon ? (
                            <img src={uploadedIcon} alt="" className="h-6 w-6 object-contain" />
                          ) : (
                            renderNamedSvgIcon(item.iconName ?? undefined, idx, item.title)
                          )}
                        </div>
                        <h3 className="text-lg font-semibold text-[#0b1d36]">
                          {item.title}
                        </h3>
                      </div>
                      <p className="section-description mt-3">{item.description}</p>
                    </article>
                  );
                })}
              </div>

              {/* Center Animated Orbit Hub */}
              <div className="ap-reveal relative mx-auto flex aspect-square w-60 items-center justify-center rounded-full border border-[#2B92F3]/30 bg-gradient-to-br from-[#EDF6FF] to-white shadow-[0_20px_50px_-20px_rgba(43,146,243,0.35)] sm:w-68">
                <div
                  className="pointer-events-none absolute -inset-3 animate-[spin_25s_linear_infinite] rounded-full border-2 border-dashed border-[#2B92F3]/40"
                  aria-hidden="true"
                />
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={centerStarUrl}
                  alt="Walstar star"
                  className="h-32 w-32 object-contain"
                />
              </div>

              {/* Right 2 */}
              <div className="space-y-5">
                {orbitReasons.slice(2, 4).map((item, idx) => {
                  const uploadedIcon = getStrapiMediaUrl(item.icon?.url);
                  return (
                    <article
                      key={item.title}
                      style={{ transitionDelay: `${(idx + 2) * 100}ms` }}
                      className="ap-reveal group rounded-2xl border border-[#e2e8f0] bg-white p-6 text-left shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#2B92F3]/50 hover:bg-[#EDF6FF]/35 hover:shadow-[0_20px_40px_-15px_rgba(43,146,243,0.18)]"
                    >
                      <div className="flex items-center gap-4">
                        <div
                          className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-[#001a33] text-white transition-colors duration-300 group-hover:bg-[#2B92F3] [&>svg]:h-6 [&>svg]:w-6"
                          aria-hidden="true"
                        >
                          {uploadedIcon ? (
                            <img src={uploadedIcon} alt="" className="h-6 w-6 object-contain" />
                          ) : (
                            renderNamedSvgIcon(item.iconName ?? undefined, idx + 2, item.title)
                          )}
                        </div>
                        <h3 className="text-lg font-semibold text-[#0b1d36]">
                          {item.title}
                        </h3>
                      </div>
                      <p className="section-description mt-3">{item.description}</p>
                    </article>
                  );
                })}
              </div>
            </div>

            {/* Bottom Center 5th Item */}
            {orbitReasons[4] ? (
              <div className="mx-auto mt-6 max-w-lg">
                <article
                  style={{ transitionDelay: '400ms' }}
                  className="ap-reveal group rounded-2xl border border-[#e2e8f0] bg-white p-6 text-left shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#2B92F3]/50 hover:bg-[#EDF6FF]/35 hover:shadow-[0_20px_40px_-15px_rgba(43,146,243,0.18)]"
                >
                  <div className="flex items-center gap-4">
                    <div
                      className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-[#001a33] text-white transition-colors duration-300 group-hover:bg-[#2B92F3] [&>svg]:h-6 [&>svg]:w-6"
                      aria-hidden="true"
                    >
                      {getStrapiMediaUrl(orbitReasons[4].icon?.url) ? (
                        <img
                          src={getStrapiMediaUrl(orbitReasons[4].icon?.url) || undefined}
                          alt=""
                          className="h-6 w-6 object-contain"
                        />
                      ) : (
                        renderNamedSvgIcon(
                          orbitReasons[4].iconName ?? undefined,
                          4,
                          orbitReasons[4].title
                        )
                      )}
                    </div>
                    <h3 className="text-lg font-semibold text-[#0b1d36]">
                      {orbitReasons[4].title}
                    </h3>
                  </div>
                  <p className="section-description mt-3">
                    {orbitReasons[4].description}
                  </p>
                </article>
              </div>
            ) : null}
          </div>
        </section>

        {/* Capabilities */}
        <section className="bg-[#F3F4F6] py-6 md:py-10">
          <div className="section-container-80">
            <div className="ap-reveal mb-12 flex flex-col items-center text-center">
              <span className="section-pill">
                {section?.capabilitiesPill || 'Core Capabilities'}
              </span>
              <h2 className="section-heading mt-3 text-center">
                {renderHeadingParts(
                  section?.capabilitiesHeadingPrefix || 'What We Deliver ',
                  section?.capabilitiesHeadingSerif || 'Under Your Brand'
                )}
              </h2>
            </div>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {capabilities.map((item) => {
                const capImg = resolveMediaOrUrl(item.image, item.imageUrl);
                return (
                  <article
                    key={item.title}
                    className="ap-reveal group flex flex-col rounded-2xl border border-[#e3edf8] bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-[#2B92F3]/40 hover:shadow-[0_20px_40px_-15px_rgba(11,29,54,0.12)]"
                  >
                    <div className="mb-5 flex h-40 w-full items-center justify-center overflow-hidden rounded-xl bg-[#EDF6FF]/70 p-4">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={capImg}
                        alt={item.title}
                        className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-105"
                      />
                    </div>
                    <h3 className="text-lg font-semibold text-[#0b1d36] transition-colors group-hover:text-[#0073DE]">
                      {item.title}
                    </h3>
                    <p className="section-description mt-2">{item.description}</p>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section className="py-6 md:py-10">
          <div className="section-container-80">
            <div className="ap-reveal mb-12 flex flex-col items-center text-center">
              <span className="section-pill">
                {section?.processPill || 'The Process'}
              </span>
            </div>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {processSteps.map((step, idx) => {
                const uploadedIcon = getStrapiMediaUrl(step.icon?.url);
                return (
                  <article
                    key={step.num || step.title}
                    className="ap-reveal group relative overflow-hidden rounded-2xl border border-dashed border-[#9cc8ee] bg-[#f8fafc] p-7 text-center transition-all duration-300 hover:-translate-y-2 hover:border-solid hover:bg-[#f1f9fd]"
                  >
                    <span
                      className="pointer-events-none absolute -bottom-3 right-3 select-none text-7xl font-bold leading-none text-[#0073DE]/15 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                      aria-hidden="true"
                    >
                      {step.num}
                    </span>
                    <div
                      className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-[#001a33] text-white [&>svg]:h-6 [&>svg]:w-6"
                      aria-hidden="true"
                    >
                      {uploadedIcon ? (
                        <img src={uploadedIcon} alt="" className="h-6 w-6 object-contain" />
                      ) : (
                        renderNamedSvgIcon(step.iconName ?? undefined, idx, step.title)
                      )}
                    </div>
                    <h3 className="relative z-10 mt-4 text-lg font-semibold text-[#0b1d36]">
                      {step.title}
                    </h3>
                    <p className="section-description relative z-10 mt-2">{step.description}</p>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* Agency Benefits */}
        <section className="bg-[#DDEFFF] py-6 md:py-10">
          <div className="section-container-80 grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="ap-reveal lg:col-span-6">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={benefitsImageUrl}
                alt="Team reviewing growth"
                className="ap-float mx-auto w-full max-w-md rounded-2xl object-contain"
              />
            </div>
            <ul className="space-y-4 lg:col-span-6">
              {benefits.map((benefit) => (
                <li
                  key={benefit.title}
                  className="ap-reveal flex items-center gap-4 rounded-xl bg-white p-4 font-medium text-[#0b1d36] shadow-[0_8px_22px_-14px_rgba(42,88,178,0.55)] transition-transform duration-300 hover:translate-x-2"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={resolveMediaOrUrl(benefit.icon, benefit.iconUrl, benefitsTickUrl)}
                    alt=""
                    className="h-10 w-10 shrink-0 rounded-full object-cover"
                  />
                  <span>{benefit.title}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Flexible Engagement Models */}
        <section className="bg-[#2B92F3] py-16 text-white sm:py-20">
          <div className="section-container-80">
            <div className="ap-reveal mb-12 flex flex-col items-center text-center">
              <span className="section-pill">
                {section?.modelsPill || 'Flexible Models'}
              </span>
              <h2 className="mt-3 font-[var(--font-body)] text-3xl font-semibold text-white sm:text-4xl">
                {section?.modelsHeading || 'Flexible Engagement Models'}
              </h2>
            </div>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {engagementModels.map((model, idx) => {
                const uploadedIcon = getStrapiMediaUrl(model.icon?.url);
                return (
                  <article
                    key={model.title}
                    className={`ap-reveal rounded-2xl bg-white p-7 text-center text-[#0b1d36] transition-transform duration-300 hover:-translate-y-2 ${
                      model.featured
                        ? 'shadow-[0_30px_50px_-20px_rgba(8,31,77,0.6)] md:scale-105'
                        : 'shadow-md'
                    }`}
                  >
                    <div
                      className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-[#001a33] text-white [&>svg]:h-6 [&>svg]:w-6"
                      aria-hidden="true"
                    >
                      {uploadedIcon ? (
                        <img src={uploadedIcon} alt="" className="h-6 w-6 object-contain" />
                      ) : (
                        renderNamedSvgIcon(model.iconName ?? undefined, idx, model.title)
                      )}
                    </div>
                    <h3 className="mt-4 text-xl font-semibold text-[#0b1d36]">
                      {model.title}
                    </h3>
                    <p className="section-description mt-2">{model.description}</p>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* Social Proof */}
        <section className="py-6 md:py-10">
          <div className="section-container-80">
            <div className="ap-reveal mb-12 flex flex-col items-center text-center">
              <span className="section-pill">
                {section?.socialProofPill || 'Social Proof'}
              </span>
              <h2 className="section-heading mt-3 text-center">
                {renderHeadingParts(
                  section?.socialProofHeadingPrefix || 'Trusted Execution. ',
                  section?.socialProofHeadingSerif || 'Proven Reliability.'
                )}
              </h2>
              <p className="section-description mt-2 max-w-xl text-center">
                {section?.socialProofDescription ||
                  'Agencies partner with Walstar because we deliver when it matters most.'}
              </p>
            </div>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {socialProofItems.map((proof) => (
                <article
                  key={proof.num || proof.title}
                  className="ap-reveal relative flex flex-col justify-between overflow-hidden rounded-2xl border border-[#e3edf8] border-t-4 border-t-[#0a66d0] bg-white p-7 text-left shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-md"
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-3xl font-bold leading-none text-[#0a66d0]">
                      {proof.num}
                    </span>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={resolveMediaOrUrl(proof.icon, proof.iconUrl, socialProofIconUrl)}
                      alt=""
                      className="h-9 w-9 object-contain"
                    />
                  </div>
                  <h3 className="mt-4 text-lg font-semibold leading-snug text-[#0b1d36]">
                    {proof.title}
                  </h3>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Trust & Quality */}
        <section className="bg-[#F3F4F6] py-6 md:py-10">
          <div className="section-container-80">
            <div className="ap-reveal mb-12 flex flex-col items-center text-center">
              <span className="section-pill">
                {section?.trustPill || 'Trust & Quality'}
              </span>
              <h2 className="section-heading mt-3 text-center">
                {renderHeadingParts(
                  section?.trustHeadingPrefix || 'Built On Trust. ',
                  section?.trustHeadingSerif || 'Backed By Execution.'
                )}
              </h2>
            </div>
            <div className="relative mx-auto max-w-3xl space-y-14 md:space-y-24">
              <div
                className="pointer-events-none absolute left-1/2 top-8 bottom-8 hidden w-0.5 -translate-x-1/2 bg-gradient-to-b from-[#F4691F] to-[#2B92F3] md:block"
                aria-hidden="true"
              />
              {trustPillars.map((item, idx) => {
                const isEven = idx % 2 === 1;
                const uploadedIcon = getStrapiMediaUrl(item.icon?.url);
                return (
                  <article
                    key={item.num || item.title}
                    style={{ transitionDelay: `${idx * 150}ms` }}
                    className="ap-reveal relative grid grid-cols-1 items-center gap-6 rounded-2xl bg-white p-6 shadow-sm md:grid-cols-[1fr_90px_1fr] md:bg-transparent md:p-0 md:shadow-none"
                  >
                    <div
                      className={`${
                        isEven
                          ? 'md:col-start-3 md:text-left'
                          : 'md:col-start-1 md:text-right'
                      }`}
                    >
                      <h3 className="text-lg font-semibold text-[#0b1d36]">
                        {item.title}
                      </h3>
                      <p className="section-description mt-1.5">{item.description}</p>
                    </div>

                    <div className="relative z-10 mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#F3F4F6] text-3xl font-bold text-[#F4691F] md:col-start-2 md:row-start-1">
                      {item.num}
                    </div>

                    <div
                      className={`mx-auto grid h-14 w-14 place-items-center rounded-full bg-[#001a33] text-white md:row-start-1 [&>svg]:h-6 [&>svg]:w-6 ${
                        isEven
                          ? 'md:col-start-1 md:mr-0 md:ml-auto'
                          : 'md:col-start-3 md:ml-0 md:mr-auto'
                      }`}
                      aria-hidden="true"
                    >
                      {uploadedIcon ? (
                        <img src={uploadedIcon} alt="" className="h-6 w-6 object-contain" />
                      ) : (
                        renderNamedSvgIcon(item.iconName ?? undefined, idx, item.title)
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="py-6 md:py-10">
          <div className="section-container-80">
            <div className="ap-reveal mb-10 text-center">
              <h2 className="section-heading text-center">
                {renderHeadingParts(
                  section?.ctaIntroHeadingPrefix || 'More Than A Vendor, ',
                  section?.ctaIntroHeadingSerif || 'Your Execution Engine'
                )}
              </h2>
              <p className="mt-2 text-sm font-medium text-[#F4691F]">
                {section?.ctaIntroTagline || "We Don't Just Support Your Agency."}
              </p>
              <p className="section-description mx-auto mt-2 max-w-2xl text-center">
                {section?.ctaIntroDescription ||
                  'We Become Your Behind-The-Scenes Growth Infrastructure Aligned, Responsive, And Built To Scale With You.'}
              </p>
            </div>

            <div className="ap-reveal rounded-2xl bg-[#001a33] p-8 text-center text-white sm:p-14">
              <p className="text-xs font-medium uppercase tracking-widest text-white/90">
                {section?.ctaIntroTagline || "We Don't Just Support Your Agency"}
              </p>
              <h2 className="mt-3 font-[var(--font-body)] text-2xl font-semibold text-white sm:text-4xl">
                {section?.ctaHeading || 'Ready To Scale Without Limits?'}
              </h2>
              <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-white/90 sm:text-base">
                {section?.ctaDescription ||
                  'More deals. Faster delivery. Higher margins. Powered by AI. Delivered by experts.'}
              </p>
              <div className="mt-7 flex flex-wrap justify-center gap-4">
                <WalstarButton
                  variant="orange"
                  onClick={() => setIsConsultOpen(true)}
                >
                  {section?.ctaPrimaryLabel || 'Start Your Partnership'}
                </WalstarButton>
                <WalstarButton
                  variant="blue"
                  href={section?.ctaSecondaryHref || '/contact'}
                >
                  {section?.ctaSecondaryLabel || 'Talk To Our Team'}
                </WalstarButton>
              </div>
            </div>
          </div>
        </section>
      </main>

      <WalstarFooter footer={footer} siteSetting={siteSetting} />

      <PartnershipPopupModal
        open={isConsultOpen}
        onClose={() => setIsConsultOpen(false)}
      />
    </>
  );
}

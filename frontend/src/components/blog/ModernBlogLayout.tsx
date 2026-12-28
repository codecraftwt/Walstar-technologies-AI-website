'use client';

import { useEffect, useState } from 'react';
import { HeroBlock } from '@/components/common/HeroBlock';
import { WalstarTopbar } from '@/components/common/WalstarBranding';
import { WalstarButton } from '@/components/common/WalstarButton';
import { ConsultationPopupModal } from '@/components/contact/ConsultationPopupModal';
import { WalstarFooter } from '@/components/layout/WalstarFooter';
import { DEFAULT_SITE_SETTING } from '@/lib/default-landing';
import type {
  FooterData,
  HeroSection,
  NavbarData,
  ProductItem,
  ServiceItem,
  SiteSetting,
} from '@/types/strapi';

export interface ModernBlogSection {
  id: string;
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
  highlights?: { title: string; text: string }[];
  callout?: string;
  imageUrl?: string;
}

export interface ModernBlogFaq {
  question: string;
  answer: string;
}

export interface ModernBlogContent {
  currentPath: string;
  category: string;
  title: string;
  headlinePrefix: string;
  headlineSerif: string;
  excerpt: string;
  publishedAt: string;
  readTime: string;
  author: string;
  heroBannerUrl: string;
  featuredImageUrl: string;
  featuredImageAlt: string;
  hero?: Partial<HeroSection>;
  sections: ModernBlogSection[];
  faqs?: ModernBlogFaq[];
  ctaHeading: string;
  ctaDescription: string;
  ctaButtonLabel?: string;
  tocTitle?: string;
  faqHeading?: string;
}

export function ModernBlogLayout({
  content,
  navbar,
  footer,
  siteSetting,
  services,
  products,
}: {
  content: ModernBlogContent;
  navbar?: NavbarData | null;
  footer?: FooterData | null;
  siteSetting?: SiteSetting;
  services?: ServiceItem[];
  products?: ProductItem[];
}) {
  const [activeId, setActiveId] = useState(content.sections[0]?.id || '');
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [isConsultOpen, setIsConsultOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const offsets = content.sections
        .map((s) => {
          const el = document.getElementById(s.id);
          return el ? { id: s.id, top: el.getBoundingClientRect().top } : null;
        })
        .filter((x): x is { id: string; top: number } => x !== null);
      const current = offsets.filter((x) => x.top <= 160).pop();
      if (current) setActiveId(current.id);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [content.sections]);

  const heroSection: HeroSection = {
    id: 0,
    __component: 'sections.hero',
    variant: content.hero?.variant || 'compact',
    chip: content.hero?.chip || content.category,
    headlinePrefix: content.hero?.headlinePrefix ?? content.headlinePrefix,
    headlineSerif: content.hero?.headlineSerif ?? content.headlineSerif,
    headlineSuffix: content.hero?.headlineSuffix ?? '',
    description: content.hero?.description ?? content.excerpt,
    primaryCtaLabel: content.hero?.primaryCtaLabel,
    primaryCtaHref: content.hero?.primaryCtaHref,
    secondaryCtaLabel: content.hero?.secondaryCtaLabel,
    secondaryCtaHref: content.hero?.secondaryCtaHref,
    backgroundVideo: content.hero?.backgroundVideo,
    backgroundVideoUrl: content.hero?.backgroundVideoUrl,
    backgroundImage: content.hero?.backgroundImage?.url
      ? content.hero.backgroundImage
      : {
          id: 0,
          url: content.heroBannerUrl,
          alternativeText: content.featuredImageAlt,
        },
  };

  return (
    <>
      <WalstarTopbar siteSetting={siteSetting} />

      <HeroBlock
        section={heroSection}
        navbar={navbar}
        siteSetting={siteSetting ?? DEFAULT_SITE_SETTING}
        includeNavbar={true}
        currentPath={content.currentPath}
        pageType="blog"
        services={services}
        products={products}
      />

      <main className="w-full bg-white py-12 sm:py-16">
        <div className="section-container-80">
          {/* Editorial Meta Header */}
          <div className="mb-10 flex flex-wrap items-center justify-between gap-3 border-b border-[#e2e8f0] pb-5">
            <div className="inline-flex items-center gap-2.5 rounded-full bg-[#EDF6FF] px-4 py-1.5 text-xs font-medium text-[#0073DE]">
              <span>{content.category}</span>
              <span aria-hidden="true">·</span>
              <span>{content.readTime}</span>
            </div>
            <p className="text-xs text-[#64748b] sm:text-sm">
              By <span className="font-medium text-[#0b1d36]">{content.author}</span> · {content.publishedAt}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
            {/* Main Editorial Article */}
            <article className="lg:col-span-8">
              <div className="mb-6">
                <span className="section-pill">{content.category}</span>
                <h1 className="mt-3 font-[var(--font-body)] text-3xl font-semibold leading-[1.15] tracking-tight text-[#0b1d36] sm:text-4xl lg:text-[42px]">
                  {content.title}
                </h1>
              </div>

              <div className="mb-10 overflow-hidden rounded-2xl bg-[#f8fafc] shadow-[0_8px_24px_rgba(11,29,54,0.06)]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={content.featuredImageUrl}
                  alt={content.featuredImageAlt}
                  className="h-auto max-h-[560px] w-full object-contain"
                />
              </div>

              <div className="space-y-10">
                {content.sections.map((sec) => (
                  <section key={sec.id} id={sec.id} className="scroll-mt-24">
                    <h2 className="section-heading !text-[26px] sm:!text-[34px] mb-4 text-left">
                      {sec.heading}
                    </h2>

                    {sec.paragraphs && sec.paragraphs.length > 0 ? (
                      <div className="space-y-4">
                        {sec.paragraphs.map((p, idx) => (
                          <p key={idx} className="section-description">
                            {p}
                          </p>
                        ))}
                      </div>
                    ) : null}

                    {sec.bullets && sec.bullets.length > 0 ? (
                      <ul className="mt-5 space-y-2.5 rounded-xl border border-[#e2e8f0] bg-[#f8fafc] p-5 sm:p-6">
                        {sec.bullets.map((b, idx) => (
                          <li
                            key={idx}
                            className="flex items-start gap-3 text-[15px] leading-relaxed text-[#334155]"
                          >
                            <span
                              className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0073DE]"
                              aria-hidden="true"
                            />
                            <span>{b}</span>
                          </li>
                        ))}
                      </ul>
                    ) : null}

                    {sec.highlights && sec.highlights.length > 0 ? (
                      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                        {sec.highlights.map((h, idx) => (
                          <div
                            key={idx}
                            className="rounded-xl border border-[#e2e8f0] bg-white p-5 shadow-[0_2px_10px_rgba(11,29,54,0.03)]"
                          >
                            <h3 className="text-sm font-semibold text-[#0b1d36]">
                              {h.title}
                            </h3>
                            <p className="mt-1.5 text-sm leading-relaxed text-[#475569]">
                              {h.text}
                            </p>
                          </div>
                        ))}
                      </div>
                    ) : null}

                    {sec.callout ? (
                      <blockquote className="mt-5 border-l-2 border-[#0073DE] pl-4 text-sm italic leading-relaxed text-[#475569]">
                        {sec.callout}
                      </blockquote>
                    ) : null}

                    {sec.imageUrl ? (
                      <div className="mt-6 overflow-hidden rounded-xl bg-[#f8fafc]">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={sec.imageUrl}
                          alt={sec.heading}
                          className="h-auto max-h-[460px] w-full object-contain"
                        />
                      </div>
                    ) : null}
                  </section>
                ))}
              </div>

              {/* FAQs */}
              {content.faqs && content.faqs.length > 0 ? (
                <section
                  id="faqs"
                  className="mt-14 border-t border-[#e2e8f0] pt-10 scroll-mt-24"
                >
                  <h2 className="section-heading !text-[26px] sm:!text-[34px] mb-6 text-left">
                    {content.faqHeading || 'Frequently Asked Questions'}
                  </h2>
                  <div className="divide-y divide-[#e2e8f0] rounded-xl border border-[#e2e8f0] bg-white">
                    {content.faqs.map((faq, idx) => {
                      const isOpen = openFaq === idx;
                      return (
                        <div key={idx} className="p-5">
                          <button
                            type="button"
                            onClick={() => setOpenFaq(isOpen ? null : idx)}
                            className="flex w-full items-center justify-between gap-4 text-left text-[15px] font-medium text-[#0b1d36]"
                          >
                            <span>{faq.question}</span>
                            <span className="text-lg text-[#0073DE]">
                              {isOpen ? '−' : '+'}
                            </span>
                          </button>
                          {isOpen ? (
                            <p className="mt-3 text-sm leading-relaxed text-[#475569]">
                              {faq.answer}
                            </p>
                          ) : null}
                        </div>
                      );
                    })}
                  </div>
                </section>
              ) : null}
            </article>

            {/* Sticky Sidebar */}
            <aside className="lg:col-span-4">
              <div className="sticky top-24 space-y-6">
                <div className="border-l border-[#e2e8f0] pl-5">
                  <h3 className="mb-3 text-xs font-semibold uppercase tracking-wider text-[#64748b]">
                    {content.tocTitle || 'In This Article'}
                  </h3>
                  <nav aria-label="Table of contents">
                    <ul className="space-y-2.5">
                      {content.sections.map((sec) => (
                        <li key={sec.id}>
                          <a
                            href={`#${sec.id}`}
                            className={`block text-[13px] leading-snug transition-colors ${
                              activeId === sec.id
                                ? 'font-medium text-[#0073DE]'
                                : 'text-[#64748b] hover:text-[#0b1d36]'
                            }`}
                          >
                            {sec.heading}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </nav>
                </div>

                <div className="rounded-xl bg-[#001a33] p-6 text-white">
                  <h3 className="text-lg font-semibold leading-snug text-white">
                    {content.ctaHeading}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/75">
                    {content.ctaDescription}
                  </p>
                  <div className="mt-5">
                    <WalstarButton
                      variant="orange"
                      onClick={() => setIsConsultOpen(true)}
                    >
                      {content.ctaButtonLabel || 'Get Free Consultation'}
                    </WalstarButton>
                  </div>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </main>

      <WalstarFooter footer={footer} siteSetting={siteSetting} />

      <ConsultationPopupModal
        isOpen={isConsultOpen}
        onClose={() => setIsConsultOpen(false)}
      />
    </>
  );
}

'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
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

export interface BlogArticleSection {
  id: string;
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  callout?: {
    title?: string;
    text: string;
  };
  imageUrl?: string;
  imageAlt?: string;
  imageCaption?: string;
}

export interface BlogRelatedPost {
  title: string;
  href: string;
  category?: string;
  readTime?: string;
}

export interface BlogPostContent {
  currentPath: string;
  category: string;
  title: string;
  headlinePrefix?: string;
  headlineSerif?: string;
  headlineSuffix?: string;
  excerpt: string;
  publishedAt: string;
  readTime: string;
  author: {
    name: string;
    role: string;
  };
  heroBannerUrl?: string;
  featuredImageUrl: string;
  featuredImageAlt: string;
  sections: BlogArticleSection[];
  keyTakeaways?: string[];
  cta?: {
    pill?: string;
    heading?: string;
    description?: string;
    buttonLabel?: string;
    buttonHref?: string;
  };
  relatedPosts?: BlogRelatedPost[];
}

export function BlogEditorialLayout({
  content,
  navbar,
  footer,
  siteSetting,
  services,
  products,
}: {
  content: BlogPostContent;
  navbar?: NavbarData | null;
  footer?: FooterData | null;
  siteSetting?: SiteSetting;
  services?: ServiceItem[];
  products?: ProductItem[];
}) {
  const [progress, setProgress] = useState(0);
  const [activeId, setActiveId] = useState<string>(
    content.sections[0]?.id || ''
  );
  const [isConsultOpen, setIsConsultOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight > 0) {
        setProgress(Math.min(100, Math.max(0, (window.scrollY / docHeight) * 100)));
      }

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
    variant: 'compact',
    chip: content.category,
    headlinePrefix: content.headlinePrefix ?? content.title,
    headlineSerif: content.headlineSerif ?? '',
    headlineSuffix: content.headlineSuffix ?? '',
    description: content.excerpt,
    backgroundImage: {
      id: 0,
      url: content.heroBannerUrl || content.featuredImageUrl,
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
          {/* Clean Article Meta Bar */}
          <div className="mb-10 flex flex-wrap items-center justify-between gap-3 border-b border-[#e2e8f0] pb-5 text-xs text-[#64748b] sm:text-sm">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="font-medium text-[#0073DE]">
                {content.category}
              </span>
              <span aria-hidden="true">·</span>
              <span>{content.publishedAt}</span>
              <span aria-hidden="true">·</span>
              <span>{content.readTime}</span>
            </div>
            <div>
              <span className="font-medium text-[#0b1d36]">
                {content.author.name}
              </span>
              <span className="text-[#64748b]"> · {content.author.role}</span>
            </div>
          </div>

          {/* 2-Column Editorial Grid */}
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
            {/* Main Article */}
            <article className="lg:col-span-8">
              <h1 className="mb-6 font-[var(--font-body)] text-3xl font-semibold leading-[1.15] tracking-tight text-[#0b1d36] sm:text-4xl lg:text-[42px]">
                {content.title}
              </h1>

              {content.featuredImageUrl ? (
                <div className="mb-10 overflow-hidden rounded-xl bg-[#f8fafc]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={content.featuredImageUrl}
                    alt={content.featuredImageAlt}
                    className="aspect-[16/9] w-full object-cover"
                  />
                </div>
              ) : null}

              <div className="space-y-9">
                {content.sections.map((sec) => (
                  <section key={sec.id} id={sec.id} className="scroll-mt-24">
                    <h2 className="mb-3.5 font-[var(--font-body)] text-xl font-semibold leading-snug text-[#0b1d36] sm:text-2xl">
                      {sec.heading}
                    </h2>

                    <div className="space-y-4 font-[var(--font-body)] text-[15px] leading-[1.75] text-[#475569] sm:text-[16px]">
                      {sec.paragraphs.map((p, idx) => (
                        <p key={idx}>{p}</p>
                      ))}
                    </div>

                    {sec.bullets && sec.bullets.length > 0 ? (
                      <ul className="mt-4 space-y-2 pl-4">
                        {sec.bullets.map((b, idx) => (
                          <li
                            key={idx}
                            className="list-disc text-[15px] leading-relaxed text-[#475569]"
                          >
                            {b}
                          </li>
                        ))}
                      </ul>
                    ) : null}

                    {sec.callout ? (
                      <div className="mt-5 rounded-xl border-l-2 border-[#0073DE] bg-[#f8fafc] px-5 py-4">
                        {sec.callout.title ? (
                          <p className="mb-1 text-sm font-semibold text-[#0b1d36]">
                            {sec.callout.title}
                          </p>
                        ) : null}
                        <p className="text-sm leading-relaxed text-[#475569]">
                          {sec.callout.text}
                        </p>
                      </div>
                    ) : null}

                    {sec.imageUrl ? (
                      <figure className="mt-6 overflow-hidden rounded-xl bg-[#f8fafc]">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={sec.imageUrl}
                          alt={sec.imageAlt || sec.heading}
                          className="w-full object-cover"
                        />
                        {sec.imageCaption ? (
                          <figcaption className="px-4 py-2.5 text-xs text-[#64748b]">
                            {sec.imageCaption}
                          </figcaption>
                        ) : null}
                      </figure>
                    ) : null}
                  </section>
                ))}
              </div>

              {/* Key Takeaways */}
              {content.keyTakeaways && content.keyTakeaways.length > 0 ? (
                <div className="mt-12 rounded-xl border border-[#e2e8f0] bg-[#f8fafc] p-6 sm:p-7">
                  <h3 className="mb-3 text-sm font-semibold uppercase tracking-wider text-[#0b1d36]">
                    Key Takeaways
                  </h3>
                  <ul className="space-y-2 pl-4">
                    {content.keyTakeaways.map((item, idx) => (
                      <li
                        key={idx}
                        className="list-disc text-sm leading-relaxed text-[#475569] sm:text-[15px]"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}
            </article>

            {/* Minimal Sticky Sidebar */}
            <aside className="lg:col-span-4">
              <div className="sticky top-24 space-y-6">
                <div className="border-l border-[#e2e8f0] pl-5">
                  <h3 className="mb-3 text-xs font-semibold uppercase tracking-wider text-[#64748b]">
                    On This Page
                  </h3>
                  <nav aria-label="Table of contents">
                    <ul className="space-y-2">
                      {content.sections.map((sec) => {
                        const isActive = activeId === sec.id;
                        return (
                          <li key={sec.id}>
                            <a
                              href={`#${sec.id}`}
                              className={`block text-[13px] leading-snug transition-colors ${
                                isActive
                                  ? 'font-medium text-[#0073DE]'
                                  : 'text-[#64748b] hover:text-[#0b1d36]'
                              }`}
                            >
                              {sec.heading}
                            </a>
                          </li>
                        );
                      })}
                    </ul>
                  </nav>
                </div>

                <div className="rounded-xl bg-[#001a33] p-6 text-white">
                  <h3 className="text-lg font-semibold leading-snug text-white">
                    {content.cta?.heading ||
                      'Ready to Build Your Next Project?'}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/75">
                    {content.cta?.description ||
                      'Talk to our engineering team about your goals.'}
                  </p>
                  <div className="mt-5">
                    {content.cta?.buttonHref ? (
                      <WalstarButton
                        variant="orange"
                        href={content.cta.buttonHref}
                      >
                        {content.cta.buttonLabel || 'Get Free Consultation'}
                      </WalstarButton>
                    ) : (
                      <WalstarButton
                        variant="orange"
                        onClick={() => setIsConsultOpen(true)}
                      >
                        {content.cta?.buttonLabel || 'Get Free Consultation'}
                      </WalstarButton>
                    )}
                  </div>
                </div>

                {content.relatedPosts && content.relatedPosts.length > 0 ? (
                  <div className="border-t border-[#e2e8f0] pt-5">
                    <h3 className="mb-3 text-xs font-semibold uppercase tracking-wider text-[#64748b]">
                      Related Articles
                    </h3>
                    <div className="space-y-3">
                      {content.relatedPosts.map((post) => (
                        <Link
                          key={post.href}
                          href={post.href}
                          className="group block"
                        >
                          <p className="text-sm font-medium leading-snug text-[#0b1d36] transition-colors group-hover:text-[#0073DE]">
                            {post.title}
                          </p>
                        </Link>
                      ))}
                    </div>
                  </div>
                ) : null}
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

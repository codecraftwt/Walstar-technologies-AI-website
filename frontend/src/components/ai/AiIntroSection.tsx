'use client';

import { useState } from 'react';
import Image from 'next/image';
import {
  cleanPill,
  renderHeadingParts,
  renderMultilineText,
} from '@/components/common/SectionPrimitives';
import { WalstarButton } from '@/components/common/WalstarButton';
import { ServiceQuotePopupModal } from '@/components/services/ServiceQuotePopupModal';
import { getStrapiMediaUrl } from '@/lib/strapi';
import type { SvcIntroSection } from '@/types/strapi';

const DEFAULT_AI_IMAGE =
  'https://res.cloudinary.com/dwwykeft2/image/upload/v1794897929/Collaborative_AI_in_a_Modern_Office_1_59e5ed1401.png';

/**
 * Tailwind-styled Service Intro section for the AI Solutions screen.
 */
export function AiIntroSection({
  section,
  modalTitle,
  ctaHref,
  secondaryCtaLabel,
  secondaryCtaHref,
}: {
  section: SvcIntroSection;
  modalTitle?: string;
  ctaHref?: string;
  secondaryCtaLabel?: string;
  secondaryCtaHref?: string;
}) {
  const [quoteOpen, setQuoteOpen] = useState(false);
  const imageUrl = getStrapiMediaUrl(section.image?.url) || DEFAULT_AI_IMAGE;
  const altText =
    section.image?.alternativeText ||
    section.headingPrefix ||
    'AI Solutions & Business Automation';

  const pillLabel = cleanPill(section.pill) || 'AI Solutions & Business Automation';
  const prefix = section.headingPrefix?.trim()
    ? section.headingPrefix
    : 'AI Agents and Automation that cut';
  const serif = section.headingSerif?.trim()
    ? section.headingSerif
    : 'Manual Work';
  const hasCustomHeading = Boolean(section.headingPrefix?.trim() || section.headingSerif?.trim());
  const suffix = section.headingSuffix?.trim()
    ? section.headingSuffix
    : hasCustomHeading
      ? ''
      : 'and bring in more Leads';

  return (
    <section className="w-full bg-[#F3F4F6] py-6 md:py-12">
      <div className="section-container-80 grid grid-cols-1 items-center gap-9 lg:grid-cols-[minmax(320px,490px)_1fr] lg:gap-12">
        <div
          className="group relative w-full overflow-hidden rounded-[24px] bg-[#edf6ff] shadow-[0_12px_32px_rgba(0,25,48,0.07)] transition-all duration-500 ease-out [perspective:1000px] hover:-translate-y-1.5 hover:shadow-[0_24px_48px_rgba(0,25,48,0.14)]"
          role="img"
          aria-label={altText}
        >
          <Image
            src={imageUrl}
            alt={altText}
            width={800}
            height={600}
            sizes="(max-width: 1024px) 100vw, 45vw"
            className="h-auto max-h-[460px] w-full object-contain transition-transform duration-500 ease-out group-hover:[transform:rotateX(2deg)_rotateY(-2deg)_scale(1.03)]"
            priority
          />
        </div>

        <div className="flex flex-col items-start gap-4">
          <span className="section-pill">{pillLabel}</span>
          <h2 className="section-heading text-left">
            {renderHeadingParts(prefix, serif, suffix)}
          </h2>
          {section.description ? (
            <p className="section-description max-w-[620px]">
              {renderMultilineText(section.description)}
            </p>
          ) : null}
          <div className="mt-1 flex flex-wrap items-center gap-3">
            {section.ctaLabel ? (
              ctaHref ? (
                <WalstarButton
                  variant="orange"
                  href={ctaHref}
                  onClick={(e) => {
                    if (ctaHref.startsWith('#')) {
                      e.preventDefault();
                      document
                        .getElementById(ctaHref.slice(1))
                        ?.scrollIntoView({ behavior: 'smooth' });
                    }
                  }}
                >
                  {section.ctaLabel}
                </WalstarButton>
              ) : (
                <WalstarButton variant="orange" onClick={() => setQuoteOpen(true)}>
                  {section.ctaLabel}
                </WalstarButton>
              )
            ) : null}
            {(section as any).secondaryCtaLabel || secondaryCtaLabel ? (
              <WalstarButton
                variant="blue"
                href={(section as any).secondaryCtaHref || secondaryCtaHref || '#lets-connect'}
                className="!border !border-[#F97316] !bg-transparent !text-[#F97316] hover:!bg-transparent"
              >
                {(section as any).secondaryCtaLabel || secondaryCtaLabel}
              </WalstarButton>
            ) : null}
          </div>
        </div>
      </div>

      <ServiceQuotePopupModal
        isOpen={quoteOpen}
        onClose={() => setQuoteOpen(false)}
        title={modalTitle}
      />
    </section>
  );
}

'use client';

import { useState } from 'react';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import {
  cleanPill,
  renderHeadingParts,
  renderMultilineText,
} from '@/components/common/SectionPrimitives';
import { WalstarButton } from '@/components/common/WalstarButton';
import { ServiceQuotePopupModal } from '@/components/services/ServiceQuotePopupModal';
import { ProductQuotePopupModal } from '@/components/products/ProductQuotePopupModal';
import { getStrapiMediaUrl, STRAPI_IMAGE_PLACEHOLDER } from '@/lib/strapi';
import type { SvcIntroSection } from '@/types/strapi';

export interface ServiceIntroDefaults {
  pill?: string;
  headingPrefix?: string;
  headingSerif?: string;
  headingSuffix?: string;
  description?: string;
  image?: string;
  alt?: string;
}

/**
 * Shared Tailwind-styled Service Intro section usable across service screens.
 */
export function ServiceIntroSection({
  section,
  defaults,
  reverse = false,
  bgClassName = 'bg-[#F3F4F6]',
}: {
  section: SvcIntroSection;
  defaults?: ServiceIntroDefaults;
  reverse?: boolean;
  bgClassName?: string;
}) {
  const [quoteOpen, setQuoteOpen] = useState(false);
  const pathname = usePathname();
  const isProductPage = /^\/products?(\/|$)/i.test(pathname || '');
  const imageUrl =
    getStrapiMediaUrl(section.image?.url) ||
    defaults?.image ||
    STRAPI_IMAGE_PLACEHOLDER;
  const altText =
    section.image?.alternativeText ||
    section.headingPrefix ||
    defaults?.alt ||
    'Walstar Service';

  const pillLabel = cleanPill(section.pill) || defaults?.pill || 'Service Overview';
  const prefix = section.headingPrefix?.trim()
    ? section.headingPrefix
    : defaults?.headingPrefix || '';
  const serif = section.headingSerif?.trim()
    ? section.headingSerif
    : defaults?.headingSerif || '';
  const suffix = section.headingSuffix?.trim()
    ? section.headingSuffix
    : defaults?.headingSuffix;
  const description = section.description?.trim()
    ? section.description
    : defaults?.description;

  return (
    <section className={`w-full py-6 sm:py-12 ${bgClassName}`}>
      <div
        className={`section-container-80 grid grid-cols-1 items-center gap-9 lg:gap-16 ${
          reverse
            ? 'lg:grid-cols-[1fr_minmax(320px,490px)]'
            : 'lg:grid-cols-[minmax(320px,490px)_1fr]'
        }`}
      >
        <div
          className={`group relative w-full overflow-hidden rounded-[24px] bg-[#edf6ff] shadow-[0_12px_32px_rgba(0,25,48,0.07)] transition-all duration-500 ease-out [perspective:1000px] hover:-translate-y-1.5 hover:shadow-[0_24px_48px_rgba(0,25,48,0.14)] ${
            reverse ? 'lg:order-2' : ''
          }`}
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

        <div className={`flex flex-col items-start gap-4 ${reverse ? 'lg:order-1' : ''}`}>
          <p className="section-pill">{pillLabel}</p>
          <h2 className="section-heading text-left">
            {renderHeadingParts(prefix, serif, suffix)}
          </h2>
          {description ? (
            <p className="section-description max-w-[620px]">
              {renderMultilineText(description)}
            </p>
          ) : null}
          {section.ctaLabel || section.secondaryCtaLabel ? (
            <div className="flex flex-wrap items-center gap-3">
              {section.ctaLabel ? (() => {
                const primaryHref = section.ctaHref?.trim() || '';
                const isExternal = /^https?:\/\//i.test(primaryHref);
                return isExternal ? (
                  <WalstarButton
                    variant="orange"
                    href={primaryHref}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {section.ctaLabel}
                  </WalstarButton>
                ) : (
                  <WalstarButton
                    type="button"
                    variant="orange"
                    onClick={() => setQuoteOpen(true)}
                  >
                    {section.ctaLabel}
                  </WalstarButton>
                );
              })() : null}
              {section.secondaryCtaLabel ? (() => {
                const secondaryHref = section.secondaryCtaHref || '#contact';
                const isExternal = /^https?:\/\//i.test(secondaryHref);
                return (
                  <WalstarButton
                    variant="blue"
                    href={secondaryHref}
                    target={isExternal ? '_blank' : undefined}
                    rel={isExternal ? 'noopener noreferrer' : undefined}
                    className="!border !border-[#F97316] !bg-transparent !text-[#F97316] hover:!bg-transparent"
                  >
                    {section.secondaryCtaLabel}
                  </WalstarButton>
                );
              })() : null}
            </div>
          ) : null}
        </div>
      </div>
      {isProductPage ? (
        <ProductQuotePopupModal
          isOpen={quoteOpen}
          onClose={() => setQuoteOpen(false)}
        />
      ) : (
        <ServiceQuotePopupModal
          isOpen={quoteOpen}
          onClose={() => setQuoteOpen(false)}
        />
      )}
    </section>
  );
}

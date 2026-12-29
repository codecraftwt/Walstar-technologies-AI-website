'use client';

import { useState } from 'react';
import { usePathname } from 'next/navigation';
import {
  cleanPill,
  renderHeadingParts,
  renderMultilineText,
  resolveHeadingText,
} from '@/components/common/SectionPrimitives';
import { WalstarButton } from '@/components/common/WalstarButton';
import { ProductQuotePopupModal } from '@/components/products/ProductQuotePopupModal';
import { ServiceQuotePopupModal } from '@/components/services/ServiceQuotePopupModal';
import type { SvcCtaSection } from '@/types/strapi';

export interface LetsTalkDefaults {
  pill?: string;
  headingPrefix?: string;
  headingSerif?: string;
  headingSuffix?: string;
  description1?: string;
  description2?: string;
  btn1Label?: string;
  btn1Href?: string;
  btn2Label?: string;
  btn2Href?: string;
}

/**
 * Reusable Tailwind-styled Let's Talk CTA banner section for service and landing screens.
 */
export function LetsTalkSection({
  section,
  defaults,
  className = '',
  onBtn1Click,
}: {
  section: SvcCtaSection;
  defaults?: LetsTalkDefaults;
  className?: string;
  onBtn1Click?: () => void;
}) {
  const [popupOpen, setPopupOpen] = useState(false);
  const pathname = usePathname();
  const isProductPage = /^\/products?(\/|$)/i.test(pathname || '');
  const isServicePage = /^\/services?(\/|$)/i.test(pathname || '');
  const opensPopup = isProductPage || isServicePage;
  const rawPill = cleanPill(section.pill) || defaults?.pill || "Let's Talk";
  const pillText = /^lets\s+talk$/i.test(rawPill) ? "Let's Talk" : rawPill;
  const prefix = resolveHeadingText(section.headingPrefix, defaults?.headingPrefix ?? 'Ready to Make Your');
  const serif = resolveHeadingText(section.headingSerif, defaults?.headingSerif ?? 'Business Smarter?');
  const suffix = resolveHeadingText(section.headingSuffix, defaults?.headingSuffix);
  const description1 = section.description1?.trim()
    ? section.description1
    : section.bodyOne?.trim()
      ? section.bodyOne
      : defaults?.description1;
  const description2 = section.description2?.trim()
    ? section.description2
    : section.bodyTwo?.trim()
      ? section.bodyTwo
      : defaults?.description2;
  const btn1Label = section.btn1Label?.trim() || section.ctaLabel?.trim() || defaults?.btn1Label;
  const btn1Href = section.btn1Href ?? section.ctaHref ?? defaults?.btn1Href ?? '#contact-form';
  const btn2Label = section.btn2Label?.trim() || section.secondaryCtaLabel?.trim() || defaults?.btn2Label;
  const btn2Href = section.btn2Href ?? section.secondaryCtaHref ?? defaults?.btn2Href ?? '#contact';

  return (
    <section className={`my-4 w-full md:my-6 ${className}`.trim()} id="cta">
      <div className="section-container-90 rounded-[20px] bg-[#2B92F3] text-center text-white shadow-[0_12px_36px_rgba(43,146,243,0.22)] sm:rounded-[24px]">
        <div className="mx-auto flex flex-col items-center px-5 py-10 sm:px-8 sm:py-14 md:px-12 md:py-20">
          <span className="section-pill !bg-white/80 !text-[#001930]">{pillText}</span>
          <h2 className="my-4 font-[Urbanist,Poppins,system-ui,sans-serif] text-[clamp(24px,4.2vw,46px)] font-semibold leading-[1.2] text-[#001930] sm:my-5 [&_.section-heading-serif]:!text-white">
            {renderHeadingParts(prefix, serif, suffix)}
          </h2>
          {description1 ? (
            <p className="max-w-[900px] text-center text-[14px] leading-relaxed text-[#eaf3ff] sm:text-[15px]">
              {renderMultilineText(description1)}
            </p>
          ) : null}
          {description2 ? (
            <p className="mt-2.5 max-w-[900px] text-center text-[14px] leading-relaxed text-[#eaf3ff] sm:text-[15px]">
              {renderMultilineText(description2)}
            </p>
          ) : null}
          {btn1Label || btn2Label ? (
            <div className="mt-6 flex w-full flex-col items-center justify-center gap-3 sm:w-auto sm:flex-row sm:flex-wrap sm:gap-4">
              {btn1Label ? (
                onBtn1Click ? (
                  <WalstarButton
                    type="button"
                    variant="orange"
                    onClick={onBtn1Click}
                    className="w-full justify-center sm:w-auto"
                  >
                    {btn1Label}
                  </WalstarButton>
                ) : opensPopup ? (
                  <WalstarButton
                    type="button"
                    variant="orange"
                    onClick={() => setPopupOpen(true)}
                    className="w-full justify-center sm:w-auto"
                  >
                    {btn1Label}
                  </WalstarButton>
                ) : (
                  <WalstarButton variant="orange" href={btn1Href} className="w-full justify-center sm:w-auto">
                    {btn1Label}
                  </WalstarButton>
                )
              ) : null}
            </div>
          ) : null}
        </div>
      </div>
      {isProductPage ? (
        <ProductQuotePopupModal
          isOpen={popupOpen}
          onClose={() => setPopupOpen(false)}
        />
      ) : isServicePage ? (
        <ServiceQuotePopupModal
          isOpen={popupOpen}
          onClose={() => setPopupOpen(false)}
        />
      ) : null}
    </section>
  );
}

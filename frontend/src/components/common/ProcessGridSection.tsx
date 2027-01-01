'use client';

import { useState } from 'react';
import {
  cleanPill,
  renderHeadingParts,
  renderTextWithBreaks,
} from '@/components/common/SectionPrimitives';
import { WalstarButton } from '@/components/common/WalstarButton';
import { ServiceQuotePopupModal } from '@/components/services/ServiceQuotePopupModal';
import type { SvcProcessSection } from '@/types/strapi';

export interface ProcessGridDefaults {
  pill?: string;
  headingPrefix?: string;
  headingSerif?: string;
  headingSuffix?: string;
  steps?: SvcProcessSection['steps'];
}

export interface ProcessGridCtaCard {
  title: string;
  description?: string;
  ctaLabel: string;
  ctaHref?: string;
  openQuotePopup?: boolean;
}

const STEP_ALIGN_CLASS: Record<'left' | 'center' | 'right', string> = {
  left: 'items-start text-left',
  center: 'items-center text-center',
  right: 'items-end text-right',
};

/**
 * Reusable Tailwind-styled Process Grid section (3 or 4 columns) inside a rounded sky-blue panel.
 */
export function ProcessGridSection({
  section,
  defaults,
  columns = 3,
  ctaCard,
}: {
  section: SvcProcessSection;
  defaults?: ProcessGridDefaults;
  columns?: 3 | 4;
  ctaCard?: ProcessGridCtaCard;
}) {
  const [quoteOpen, setQuoteOpen] = useState(false);
  const steps = section.steps?.length ? section.steps : defaults?.steps ?? [];
  const pillText = cleanPill(section.pill) || defaults?.pill || 'Process';
  const layoutVariant = (section as any).layoutVariant || 'default';

  if (layoutVariant === 'split_grid') {
    return (
      <section className="w-full bg-[#F3F4F6] py-6 sm:py-10">
        <div className="section-container-80">
          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-5">
              <span className="section-pill">{pillText}</span>
              <h2 className="section-heading mt-3">
                {renderHeadingParts(
                  section.headingPrefix || defaults?.headingPrefix,
                  section.headingSerif || defaults?.headingSerif,
                  section.headingSuffix || defaults?.headingSuffix
                )}
              </h2>
              {section.description ? (
                <p className="mt-3 text-[15px] text-[#4B5563]">
                  {renderTextWithBreaks(section.description)}
                </p>
              ) : null}
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
              {steps.map((step, idx) => {
                const num =
                  (step as any).stepNumber?.trim() ||
                  (step as any).number?.trim() ||
                  String(idx + 1).padStart(2, '0');
                return (
                  <div
                    key={step.id ?? idx}
                    className="rounded-[20px] bg-white p-6 shadow-sm sm:p-7"
                  >
                    <span className="block font-serif text-2xl italic text-[#F97316]">
                      {num}
                    </span>
                    <h3 className="mt-3 text-[16px] font-semibold leading-snug text-[#001930]">
                      {step.title}
                    </h3>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    );
  }

  const prefix = section.headingPrefix?.trim()
    ? section.headingPrefix
    : defaults?.headingPrefix || 'Our Custom Software\n';
  const serif = section.headingSerif?.trim()
    ? section.headingSerif
    : defaults?.headingSerif || 'Development Process';
  const suffix = section.headingSuffix?.trim()
    ? section.headingSuffix
    : defaults?.headingSuffix;

  const gridColsClass =
    columns === 4
      ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4'
      : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3';

  return (
    <section className="w-full bg-[#F3F4F6] pt-4 sm:pt-1">
      <div className="section-container-90 rounded-sm py-6 md:rounded-sm md:py-14">
        <div className="section-container-80">
          <header className="flex flex-col items-center text-center">
            <p className="section-pill">{pillText}</p>
            <h2 className="section-heading mt-2 text-center">
              {renderHeadingParts(prefix, serif, suffix)}
            </h2>
            {section.description ? (
              <p className="section-description mt-3 max-w-2xl text-center">
                {renderTextWithBreaks(section.description)}
              </p>
            ) : null}
          </header>

          {steps.length > 0 ? (
            <div className={`mt-9 grid gap-[19px] ${gridColsClass}`}>
              {steps.map((step, idx) => (
                <article
                  key={`${step.number}-${step.id ?? idx}`}
                  className="flex min-h-[241px] flex-col items-start rounded-[16px] bg-white px-6 py-7 text-left shadow-[0_4px_14px_rgba(0,25,48,0.03)] transition-all duration-200 hover:-translate-y-[3px] hover:shadow-[0_10px_24px_rgba(0,25,48,0.08)] md:px-[34px] md:py-8"
                >
                    <p className="mb-[18px] text-center font-[Georgia,serif] text-[40px] font-normal italic leading-none tracking-normal text-[#e8700a]">
                      {step.number}
                    </p>
                    <h3 className="mb-2.5 w-full font-[family-name:var(--font-heading)] text-xl font-medium leading-[25px] text-[#000000]">
                      {step.title.replace(/\s+/g, ' ').trim()}
                    </h3>
                    {step.description ? (
                      <p className="m-0 w-full font-[family-name:var(--font-body)] text-sm leading-[20px] text-[#666666]">
                        {step.description.replace(/\s+/g, ' ').trim()}
                      </p>
                    ) : null}
                  </article>
              ))}

              {ctaCard ? (
                <article className="flex min-h-[241px] flex-col items-start justify-between rounded-[16px] bg-[#001930] px-6 py-7 text-white shadow-[0_10px_28px_rgba(0,25,48,0.16)] md:px-[30px] md:py-8">
                  <div className="w-full">
                    <h3 className="mb-2.5 w-full font-[family-name:var(--font-heading)] text-[20px] font-medium leading-[26px] text-white">
                      {ctaCard.title.replace(/\s+/g, ' ').trim()}
                    </h3>
                    {ctaCard.description ? (
                      <p className="m-0 w-full font-[family-name:var(--font-body)] text-[13px] leading-[20px] text-[#cfd3f5]">
                        {ctaCard.description.replace(/\s+/g, ' ').trim()}
                      </p>
                    ) : null}
                  </div>
                  {ctaCard.openQuotePopup ? (
                    <WalstarButton
                      variant="orange"
                      onClick={() => setQuoteOpen(true)}
                      className="mt-5 !min-w-0 !px-5 !py-3 !text-[13px]"
                    >
                      {ctaCard.ctaLabel}
                    </WalstarButton>
                  ) : (
                    <WalstarButton
                      variant="orange"
                      href={ctaCard.ctaHref}
                      className="mt-5 !min-w-0 !px-5 !py-3 !text-[13px]"
                    >
                      {ctaCard.ctaLabel}
                    </WalstarButton>
                  )}
                  {ctaCard.openQuotePopup ? (
                    <ServiceQuotePopupModal
                      isOpen={quoteOpen}
                      onClose={() => setQuoteOpen(false)}
                      defaultService="Mobile App Development"
                      source="service-mobile-app-development"
                    />
                  ) : null}
                </article>
              ) : null}
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}

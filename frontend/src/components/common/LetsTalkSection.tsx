import Link from 'next/link';
import {
  cleanPill,
  renderHeadingParts,
  renderMultilineText,
  resolveHeadingText,
} from '@/components/common/SectionPrimitives';
import { WalstarButton } from '@/components/common/WalstarButton';
import type { SvcCtaSection } from '@/types/strapi';

/**
 * Reusable Tailwind-styled Let's Talk CTA banner section for service and landing screens.
 */
export function LetsTalkSection({
  section,
  className = '',
}: {
  section: SvcCtaSection;
  className?: string;
}) {
  const pillText = cleanPill(section.pill) || "Let's Talk";
  const prefix = resolveHeadingText(section.headingPrefix, 'Ready to Make Your');
  const serif = resolveHeadingText(section.headingSerif, 'Business Smarter?');
  const suffix = resolveHeadingText(section.headingSuffix);
  const description1 = section.description1 ?? section.bodyOne;
  const description2 = section.description2 ?? section.bodyTwo;
  const btn1Label = section.btn1Label ?? section.ctaLabel;
  const btn1Href = section.btn1Href ?? section.ctaHref ?? '#contact-form';
  const btn2Label = section.btn2Label ?? section.secondaryCtaLabel;
  const btn2Href = section.btn2Href ?? section.secondaryCtaHref ?? '#contact';

  return (
    <section className={`my-2 w-full px-0 sm:px-6 md:my-2 md:px-0 ${className}`.trim()} id="cta">
      <div className="section-container-90 rounded-[24px] bg-[#2B92F3] px-5 py-12 text-center text-white shadow-[0_12px_36px_rgba(43,146,243,0.22)] sm:px-8 md:px-12 md:py-20">
        <div className="mx-auto flex max-w-[680px] flex-col items-center px-3 sm:px-0">
          <span className="section-pill !bg-white/80 !text-[#001930]">{pillText}</span>
          <h2 className="my-5 font-[Urbanist,Poppins,system-ui,sans-serif] text-[clamp(28px,3.2vw,42px)] font-medium leading-[1.2] text-[#001930] [&_.section-heading-serif]:!text-white">
            {renderHeadingParts(prefix, serif, suffix)}
          </h2>
          {description1 ? (
            <p className="max-w-[640px] text-center text-[15px] leading-relaxed text-[#eaf3ff]">
              {renderMultilineText(description1)}
            </p>
          ) : null}
          {description2 ? (
            <p className="mt-2.5 max-w-[640px] text-center text-[15px] leading-relaxed text-[#eaf3ff]">
              {renderMultilineText(description2)}
            </p>
          ) : null}
          {btn1Label || btn2Label ? (
            <div className="mt-6 flex flex-wrap items-center justify-center gap-4">
              {btn1Label ? (
                <WalstarButton variant="orange" href={btn1Href}>
                  {btn1Label}
                </WalstarButton>
              ) : null}
              {btn2Label ? (
                <Link
                  href={btn2Href}
                  className="inline-flex items-center justify-center rounded-full border border-white/80 px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-white/15"
                >
                  {btn2Label}
                </Link>
              ) : null}
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}

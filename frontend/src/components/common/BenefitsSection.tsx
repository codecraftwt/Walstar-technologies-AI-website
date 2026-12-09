import Image from 'next/image';
import {
  cleanPill,
  renderHeadingParts,
  renderMultilineText,
  renderTextWithBreaks,
} from '@/components/common/SectionPrimitives';
import { renderNamedSvgIcon } from '@/components/services/ServiceIcons';
import { getStrapiMediaUrl } from '@/lib/strapi';
import type { SvcBenefitsSection } from '@/types/strapi';

const CARD_ALIGN_CLASS: Record<'left' | 'center' | 'right', string> = {
  left: 'items-start text-left',
  center: 'items-center text-center',
  right: 'items-end text-right',
};

/**
 * Reusable Tailwind-styled 5-column Benefits section for service and landing screens.
 */
export function BenefitsSection({ section }: { section: SvcBenefitsSection }) {
  const items = section.benefitItems ?? section.benefitCards ?? [];
  const pillText = cleanPill(section.pill) || 'Benefits';

  return (
    <section className="w-full bg-[#f5f6f8] py-6 sm:py-12">
      <div className="mx-auto w-[92%] max-w-[96rem] sm:w-[88%] lg:w-[80%]">
        <div className="mb-9 flex flex-col items-center text-center md:mb-12">
          <span className="section-pill">{pillText}</span>
          <h2 className="section-heading text-center">
            {renderHeadingParts(
              section.headingPrefix?.trim()
                ? section.headingPrefix
                : 'What an AI Automation do',
              section.headingSerif?.trim()
                ? section.headingSerif
                : '\nfor Your Business?',
              section.headingSuffix
            )}
          </h2>
          {section.description ? (
            <p className="section-description mt-3 max-w-2xl text-center">
              {renderMultilineText(section.description)}
            </p>
          ) : null}
        </div>

        {items.length > 0 ? (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-5">
            {items.map((item, idx) => {
              const uploadedIconUrl = getStrapiMediaUrl(item.iconImage?.url);
              const alignClass =
                CARD_ALIGN_CLASS[item.contentAlignment || 'center'];
              return (
                <article
                  key={`${item.title}-${item.id ?? idx}`}
                  className={`group flex w-full cursor-pointer flex-col rounded-2xl border border-[#e2e8f0] bg-[#f8fafc] p-5 transition-all duration-300 hover:-translate-y-1.5 hover:border-[#001930] hover:bg-[#001930] hover:shadow-[0_18px_40px_rgba(0,25,48,0.22)] md:min-h-[300px] ${alignClass}`}
                >
                  <div
                    className="mb-5 flex h-12 w-full shrink-0 items-center justify-center rounded-lg border border-[#C3E0FC] bg-[#DDEFFF] text-[#2B8AEF] transition-colors duration-300 group-hover:border-[#1E4468] group-hover:bg-[#102E4A] group-hover:text-white [&_svg]:h-6 [&_svg]:w-6 [&_svg]:stroke-current"
                    aria-hidden="true"
                  >
                    {uploadedIconUrl ? (
                      <Image
                        src={uploadedIconUrl}
                        alt=""
                        width={24}
                        height={24}
                        className="h-6 w-6 object-contain transition-all duration-300 group-hover:brightness-0 group-hover:invert"
                      />
                    ) : (
                      renderNamedSvgIcon(item.icon, idx, item.title)
                    )}
                  </div>
                  <h4 className="mb-2.5 text-[18px] font-medium leading-snug text-[#001930] transition-colors duration-300 group-hover:text-white">
                    {renderTextWithBreaks(item.title)}
                  </h4>
                  {item.description ? (
                    <p className="text-[14px] leading-[1.6] text-[#666666] transition-colors duration-300 group-hover:text-[#cbd5e1]">
                      {renderMultilineText(item.description)}
                    </p>
                  ) : null}
                </article>
              );
            })}
          </div>
        ) : null}
      </div>
    </section>
  );
}

import Image from 'next/image';
import {
  cleanPill,
  renderHeadingParts,
  renderMultilineText,
  renderTextWithBreaks,
} from '@/components/common/SectionPrimitives';
import { renderNamedSvgIcon } from '@/components/services/ServiceIcons';
import { getStrapiMediaUrl } from '@/lib/strapi';
import type { SvcBenefitItem, SvcBenefitsSection } from '@/types/strapi';

export interface BenefitGridDefaults {
  pill?: string;
  headingPrefix?: string;
  headingSerif?: string;
  headingSuffix?: string;
  items?: SvcBenefitItem[];
}

const CARD_ALIGN_CLASS: Record<'left' | 'center' | 'right', string> = {
  left: 'items-start text-left',
  center: 'items-center text-center',
  right: 'items-end text-right',
};

/**
 * Reusable Tailwind-styled split Benefit Grid section (left heading, right 2-column
 * benefit cards with full-width dark highlight card for `isDark` items).
 */
export function BenefitGridSection({
  section,
  defaults,
  lastCardFullWidth = false,
}: {
  section: SvcBenefitsSection;
  defaults?: BenefitGridDefaults;
  lastCardFullWidth?: boolean;
}) {
  const rawItems = section.benefitItems ?? section.benefitCards ?? [];
  const items = rawItems.length > 0 ? rawItems : defaults?.items ?? [];
  const pillText = cleanPill(section.pill) || defaults?.pill || 'Benefits';
  const regularItems = items.filter((it) => !it.isDark);
  const darkItems = items.filter((it) => it.isDark);

  const prefix = section.headingPrefix?.trim()
    ? section.headingPrefix
    : defaults?.headingPrefix || 'How Custom Software\n';
  const serif = section.headingSerif?.trim()
    ? section.headingSerif
    : defaults?.headingSerif || 'Helps Your Business';
  const suffix = section.headingSuffix?.trim()
    ? section.headingSuffix
    : defaults?.headingSuffix;

  return (
    <section className="w-full bg-[#F3F4F6] py-6 sm:py-12">
      <div className="section-container-80 grid grid-cols-1 items-start gap-[30px] lg:grid-cols-[46fr_54fr]">
        <div className="flex flex-col items-start lg:sticky lg:top-8 lg:self-start">
          <p className="section-pill">{pillText}</p>
          <h2 className="section-heading mt-3 text-left">
            {renderHeadingParts(prefix, serif, suffix)}
          </h2>
          {section.description ? (
            <p className="section-description mt-4 max-w-[480px]">
              {renderMultilineText(section.description)}
            </p>
          ) : null}
        </div>

        {items.length > 0 ? (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {regularItems.map((item, idx) => {
              const uploadedIconUrl = getStrapiMediaUrl(item.iconImage?.url);
              const alignClass =
                CARD_ALIGN_CLASS[item.contentAlignment || 'left'];
              const isFullWidth =
                lastCardFullWidth &&
                idx === regularItems.length - 1 &&
                regularItems.length % 2 === 1;
              return (
                <article
                  key={`${item.title}-${item.id ?? idx}`}
                  className={
                    isFullWidth
                      ? 'flex flex-col items-start gap-[18px] rounded-[14px] border border-[#e3e8f2] bg-white px-[22px] py-6 shadow-[0_4px_14px_rgba(0,25,48,0.03)] transition-all duration-200 hover:-translate-y-[3px] hover:shadow-[0_10px_24px_rgba(0,25,48,0.07)] sm:col-span-2 sm:flex-row sm:items-center'
                      : `flex min-h-[207px] flex-col rounded-[14px] border border-[#e3e8f2] bg-white px-[22px] pt-4 pb-5 shadow-[0_4px_14px_rgba(0,25,48,0.03)] transition-all duration-200 hover:-translate-y-[3px] hover:shadow-[0_10px_24px_rgba(0,25,48,0.07)] ${alignClass}`
                  }
                >
                  <div
                    className={`${isFullWidth ? '' : 'mb-5 '}grid h-12 w-12 shrink-0 place-items-center rounded-full bg-[#cfe6ff] text-[#1e7be0] [&>svg]:h-6 [&>svg]:w-6`}
                    aria-hidden="true"
                  >
                    {uploadedIconUrl ? (
                      <Image
                        src={uploadedIconUrl}
                        alt=""
                        width={24}
                        height={24}
                        className="h-6 w-6 object-contain"
                      />
                    ) : (
                      renderNamedSvgIcon(item.icon, idx, item.title)
                    )}
                  </div>
                  <div className={isFullWidth ? 'flex flex-col gap-1' : undefined}>
                    <h3
                      className={`${isFullWidth ? 'mb-1' : 'mb-2.5'} text-xl font-medium leading-[24px] text-[#000000]`}
                    >
                      {item.title.replace(/\s+/g, ' ').trim()}
                    </h3>
                    {item.description ? (
                      <p className="m-0 text-sm leading-[19px] text-[#666666]">
                        {item.description.replace(/\s+/g, ' ').trim()}
                      </p>
                    ) : null}
                  </div>
                </article>
              );
            })}

            {darkItems.map((darkItem, idx) => {
              const uploadedIconUrl = getStrapiMediaUrl(darkItem.iconImage?.url);
              return (
                <article
                  key={`${darkItem.title}-${darkItem.id ?? `dark-${idx}`}`}
                  className="flex min-h-[154px] flex-col items-start gap-[18px] rounded-[14px] bg-[#001a33] px-[22px] py-[34px] text-white sm:col-span-2 sm:flex-row sm:items-center"
                >
                  <div
                    className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-[#cfe6ff] text-[#1e7be0] [&>svg]:h-6 [&>svg]:w-6"
                    aria-hidden="true"
                  >
                    {uploadedIconUrl ? (
                      <Image
                        src={uploadedIconUrl}
                        alt=""
                        width={24}
                        height={24}
                        className="h-6 w-6 object-contain"
                      />
                    ) : (
                      renderNamedSvgIcon(
                        darkItem.icon || 'net',
                        99 + idx,
                        darkItem.title
                      )
                    )}
                  </div>
                  <div>
                    <h3 className="mb-1.5 text-[17px] font-normal leading-snug text-white">
                      {darkItem.title.replace(/\s+/g, ' ').trim()}
                    </h3>
                    {darkItem.description ? (
                      <p className="m-0 text-[12.5px] leading-[19px] text-[#cfd3f5]">
                        {darkItem.description.replace(/\s+/g, ' ').trim()}
                      </p>
                    ) : null}
                  </div>
                </article>
              );
            })}
          </div>
        ) : null}
      </div>
    </section>
  );
}

import Image from 'next/image';
import {
  cleanPill,
  renderHeadingParts,
  renderMultilineText,
} from '@/components/common/SectionPrimitives';
import { getStrapiMediaUrl } from '@/lib/strapi';
import type { SvcApproachSection } from '@/types/strapi';

export interface ServiceApproachDefaults {
  pill?: string;
  headingPrefix?: string;
  headingSerif?: string;
  headingSuffix?: string;
}

/**
 * Shared Tailwind-styled Approach & Deliverables split section usable across service screens.
 */
export function ServiceApproachSection({
  section,
  defaults,
}: {
  section: SvcApproachSection;
  defaults?: ServiceApproachDefaults;
}) {
  const questionTitle = section.question ?? section.getBoxTitle;
  const questionPoints = section.questionPoints ?? section.getBoxItems ?? [];
  const description1 = section.description1 ?? section.bodyOne;
  const description2 = section.description2 ?? section.bodyTwo;
  const pillText = cleanPill(section.pill) || defaults?.pill || 'Our Approach';

  return (
    <section className="w-full bg-[#F3F4F6] py-12 md:py-16">
      <div className="section-container-80 grid grid-cols-1 items-start gap-9 lg:grid-cols-2 lg:gap-16">
        <div className="flex flex-col items-start gap-4">
          <p className="section-pill">{pillText}</p>
          <h2 className="section-heading text-left">
            {renderHeadingParts(
              section.headingPrefix?.trim()
                ? section.headingPrefix
                : defaults?.headingPrefix || '',
              section.headingSerif?.trim()
                ? section.headingSerif
                : defaults?.headingSerif || '',
              section.headingSuffix?.trim()
                ? section.headingSuffix
                : defaults?.headingSuffix
            )}
          </h2>
          {description1 ? (
            <p className="section-description max-w-[620px]">
              {renderMultilineText(description1)}
            </p>
          ) : null}
          {description2 ? (
            <p className="section-description max-w-[620px]">
              {renderMultilineText(description2)}
            </p>
          ) : null}
        </div>

        {questionTitle || questionPoints.length > 0 ? (
          <div className="rounded-[24px] bg-[#001930] p-8 text-white shadow-[0_10px_30px_rgba(0,25,48,0.1)] lg:p-11">
            {questionTitle ? (
              <h3 className="mb-5 text-[20px] font-semibold text-white">
                {questionTitle}
              </h3>
            ) : null}
            <div>
              {questionPoints.map((item, idx) => {
                const uploadedIconUrl = getStrapiMediaUrl(item.iconImage?.url);
                return (
                  <div
                    key={`${item.label}-${item.id ?? idx}`}
                    className="flex items-center gap-3.5 border-b border-[#12385E] py-3.5 text-[14px] leading-snug text-[#E8EEF8] last:border-b-0 last:pb-1"
                  >
                    <div
                      className="grid h-[22px] w-[22px] shrink-0 place-items-center overflow-hidden rounded-full bg-[#0077ed] text-[12px] font-bold text-white"
                      aria-hidden="true"
                    >
                      {uploadedIconUrl ? (
                        <Image
                          src={uploadedIconUrl}
                          alt=""
                          width={14}
                          height={14}
                          className="h-3.5 w-3.5 object-contain"
                        />
                      ) : (
                        item.icon || '✓'
                      )}
                    </div>
                    <p className="m-0">{item.label}</p>
                  </div>
                );
              })}
            </div>
          </div>
        ) : null}
      </div>
    </section>
  );
}

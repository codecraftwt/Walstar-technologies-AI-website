import Image from 'next/image';
import {
  cleanPill,
  renderHeadingParts,
  renderMultilineText,
} from '@/components/common/SectionPrimitives';
import { renderNamedSvgIcon } from '@/components/services/ServiceIcons';
import { getStrapiMediaUrl, STRAPI_IMAGE_PLACEHOLDER } from '@/lib/strapi';
import type { SvcApproachGridSection } from '@/types/strapi';

/**
 * Product-specific split Approach section:
 * Left: pill, heading, description, and stacked white highlight cards.
 * Right: rounded feature image.
 */
export function ProductApproachSection({
  section,
  imageUrl,
  imageAlt,
}: {
  section: SvcApproachGridSection;
  imageUrl?: string | null;
  imageAlt?: string | null;
}) {
  const pillText = cleanPill(section.pill) || 'Why Us';
  const cards = section.cards ?? [];
  const resolvedImageUrl = imageUrl || STRAPI_IMAGE_PLACEHOLDER;
  const resolvedAlt =
    imageAlt || section.headingPrefix?.trim() || 'Product highlights';

  return (
    <section className="w-full bg-[#f5f6f8] py-8 sm:py-12">
      <div className="section-container-90 rounded-[28px] bg-[#DDEFFF] py-10 md:rounded-[36px] md:py-14">
        <div className="section-container-80 grid grid-cols-1 items-center gap-9 lg:grid-cols-[1.1fr_1fr] lg:gap-14">
          <div className="flex flex-col items-start gap-4">
            <span className="section-pill">{pillText}</span>
            <h2 className="section-heading text-left">
              {renderHeadingParts(
                section.headingPrefix || '',
                section.headingSerif || '',
                section.headingSuffix
              )}
            </h2>
            {section.description ? (
              <p className="section-description max-w-[580px]">
                {renderMultilineText(section.description)}
              </p>
            ) : null}

            {cards.length > 0 ? (
              <div className="mt-2 flex w-full flex-col gap-3">
                {cards.map((item, idx) => {
                  const uploadedIconUrl = getStrapiMediaUrl(item.iconImage?.url);
                  return (
                    <div
                      key={`${item.title}-${item.id ?? idx}`}
                      className="flex min-h-[56px] items-center gap-3.5 rounded-[10px] bg-white px-4 py-3 text-[14.5px] font-medium text-[#0b1d36] shadow-[0_2px_8px_rgba(0,25,48,0.04)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_6px_14px_rgba(0,25,48,0.08)]"
                    >
                      <span
                        className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-[#D9EDFF] text-[#0073DE] [&>svg]:h-4 [&>svg]:w-4"
                        aria-hidden="true"
                      >
                        {uploadedIconUrl ? (
                          <img
                            src={uploadedIconUrl}
                            alt=""
                            className="h-4 w-4 object-contain"
                          />
                        ) : (
                          renderNamedSvgIcon(item.icon, idx, item.title)
                        )}
                      </span>
                      <span className="leading-snug">{item.title}</span>
                    </div>
                  );
                })}
              </div>
            ) : null}
          </div>

          <div
            className="group relative w-full overflow-hidden rounded-[24px] bg-[#edf6ff] shadow-[0_12px_32px_rgba(0,25,48,0.08)] transition-all duration-500 ease-out [perspective:1000px] hover:-translate-y-1.5 hover:shadow-[0_24px_48px_rgba(0,25,48,0.14)]"
            role="img"
            aria-label={resolvedAlt}
          >
            <Image
              src={resolvedImageUrl}
              alt={resolvedAlt}
              width={800}
              height={600}
              sizes="(max-width: 1024px) 100vw, 45vw"
              className="h-auto max-h-[460px] w-full object-contain transition-transform duration-500 ease-out group-hover:[transform:rotateX(2deg)_rotateY(-2deg)_scale(1.03)]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

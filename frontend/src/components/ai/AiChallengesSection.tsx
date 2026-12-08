import {
  cleanPill,
  renderHeadingParts,
  renderMultilineText,
} from '@/components/common/SectionPrimitives';
import { renderChallengeIcon } from '@/components/services/ServiceIcons';
import { getStrapiMediaUrl } from '@/lib/strapi';
import type { SvcChallengesSection } from '@/types/strapi';

/**
 * Tailwind-styled Challenges split section for the AI Solutions screen.
 */
export function AiChallengesSection({ section }: { section: SvcChallengesSection }) {
  const items = section.challengeItems ?? [];
  const pillText = cleanPill(section.pill) || 'AI Solutions & Business Automation';
  const prefix = section.headingPrefix?.trim()
    ? section.headingPrefix
    : 'Turn everyday Business challenges';
  const serif = section.headingSerif?.trim()
    ? section.headingSerif
    : 'Intelligent Solutions';
  const suffix = section.headingSuffix?.trim() ? section.headingSuffix : undefined;
  const description1 = section.description1 ?? section.bodyOne;
  const description2 = section.description2 ?? section.bodyTwo;

  return (
    <section className="w-full py-1">
      <div className="section-container-80 grid grid-cols-1 items-start gap-9 lg:grid-cols-[1.15fr_1fr] lg:gap-16 pb-8">
        <div className="flex flex-col items-start gap-4">
          <span className="section-pill">{pillText}</span>
          <h2 className="section-heading text-left">
            {renderHeadingParts(prefix, serif, suffix)}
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

        {items.length > 0 ? (
          <div className="flex flex-col gap-3 rounded-sm bg-[#DDEFFF] p-4 sm:p-5 lg:p-6">
            {items.map((item, idx) => {
              const uploadedIconUrl = getStrapiMediaUrl(item.iconImage?.url);
              return (
                <div
                  key={`${item.title}-${item.id ?? idx}`}
                  className="flex min-h-[72px] items-center gap-4 rounded-sm  bg-white p-3 shadow-[0_4px_16px_rgba(0,25,48,0.05)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_8px_20px_rgba(0,25,48,0.08)] sm:px-5 sm:py-4"
                >
                  <div
                    className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-[#D9EDFF] text-[#0073DE] sm:h-14 sm:w-14 [&>svg]:h-6 [&>svg]:w-6"
                    aria-hidden="true"
                  >
                    {uploadedIconUrl ? (
                      <img
                        src={uploadedIconUrl}
                        alt=""
                        className="h-6 w-6 object-contain"
                      />
                    ) : (
                      renderChallengeIcon(item.icon, idx)
                    )}
                  </div>
                  <div className="flex flex-col gap-1">
                    <b className="text-[16px] font-medium leading-snug text-[#001930] sm:text-[18px]">
                      {item.title}
                    </b>
                    {item.description ? (
                      <span className="text-[14px] leading-snug text-[#666666] sm:text-[15px]">
                        {renderMultilineText(item.description)}
                      </span>
                    ) : null}
                  </div>
                </div>
              );
            })}
          </div>
        ) : null}
      </div>
    </section>
  );
}

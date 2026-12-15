import Image from 'next/image';
import {
  cleanPill,
  renderHeadingParts,
  renderTextWithBreaks,
} from '@/components/common/SectionPrimitives';
import { renderNamedSvgIcon } from '@/components/services/ServiceIcons';
import { getStrapiMediaUrl } from '@/lib/strapi';
import type { SvcFlexibilitySection } from '@/types/strapi';

export interface FlexibilityDefaults {
  pill?: string;
  headingPrefix?: string;
  headingSerif?: string;
  headingSuffix?: string;
  description?: string;
  cards?: SvcFlexibilitySection['cards'];
}

/**
 * Reusable Tailwind-styled Flexibility / Engagement Models section
 * (centered header + 2-column grid of white cards with circular icon,
 * title, description, and optional bulleted `point1`–`point5` list).
 */
export function FlexibilitySection({
  section,
  defaults,
}: {
  section: SvcFlexibilitySection;
  defaults?: FlexibilityDefaults;
}) {
  const cards = section.cards?.length ? section.cards : defaults?.cards ?? [];
  const pillText = cleanPill(section.pill) || defaults?.pill || 'Flexibility';

  const prefix = section.headingPrefix?.trim()
    ? section.headingPrefix
    : defaults?.headingPrefix || 'Flexible Engagement\nModels for ';
  const serif = section.headingSerif?.trim()
    ? section.headingSerif
    : defaults?.headingSerif || 'Your Business';
  const suffix = section.headingSuffix?.trim()
    ? section.headingSuffix
    : defaults?.headingSuffix;

  return (
    <section className="w-full bg-[#DCEEFF] py-14 md:py-20">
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

        {cards.length > 0 ? (
          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
            {cards.map((card, idx) => {
              const uploadedIconUrl = getStrapiMediaUrl(card.iconImage?.url);
              const points = [
                card.point1,
                card.point2,
                card.point3,
                card.point4,
                card.point5,
              ]
                .map((p) => p?.trim())
                .filter((p): p is string => Boolean(p));

              return (
                <article
                  key={`${card.title}-${card.id ?? idx}`}
                  className="flex flex-col items-start rounded-2xl bg-white p-6 text-left shadow-[0_4px_16px_rgba(0,25,48,0.04)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_12px_28px_rgba(0,25,48,0.08)] md:p-8"
                >
                  <div
                    className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-[#cfe6ff] text-[#1e7be0] [&>svg]:h-5 [&>svg]:w-5"
                    aria-hidden="true"
                  >
                    {uploadedIconUrl ? (
                      <Image
                        src={uploadedIconUrl}
                        alt=""
                        width={22}
                        height={22}
                        className="h-[22px] w-[22px] object-contain"
                      />
                    ) : (
                      renderNamedSvgIcon(card.icon, idx, card.title)
                    )}
                  </div>
                  <h3 className="mt-4 mb-0 text-[18px] font-semibold leading-snug text-[#001930]">
                    {renderTextWithBreaks(card.title)}
                  </h3>
                  {card.description ? (
                    <p className="mt-2 mb-0 text-[13.5px] leading-relaxed text-[#5d6478]">
                      {card.description.replace(/\s+/g, ' ').trim()}
                    </p>
                  ) : null}
                  {points.length > 0 ? (
                    <ul className="mt-3 mb-0 list-disc space-y-1.5 pl-4 text-[13px] leading-relaxed text-[#5d6478]">
                      {points.map((pt, i) => (
                        <li key={i}>{pt}</li>
                      ))}
                    </ul>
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

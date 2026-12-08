import {
  cleanPill,
  renderHeadingParts,
  renderTextWithBreaks,
} from '@/components/common/SectionPrimitives';
import { renderNamedSvgIcon } from '@/components/services/ServiceIcons';
import { getStrapiMediaUrl } from '@/lib/strapi';
import type { SvcApproachGridSection } from '@/types/strapi';

export function KeyCapabilitiesGrid({
  section,
}: {
  section: SvcApproachGridSection;
}) {
  const pillText = cleanPill(section.pill) || 'KEY CAPABILITIES';
  const cards = section.cards ?? [];

  return (
    <section className="w-full bg-[#f5f6f8] py-8 sm:py-12">
      <div className="section-container-90 rounded-[28px] bg-[#DCEEFF] py-12 md:rounded-[36px] md:py-16">
        <div className="section-container-80">
          <header className="mb-9 flex flex-col items-center text-center">
            <span className="section-pill">{pillText}</span>
            <h2 className="section-heading mt-2 text-center">
              {renderHeadingParts(
                section.headingPrefix || '',
                section.headingSerif || '',
                section.headingSuffix
              )}
            </h2>
          </header>

          {cards.length > 0 ? (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {cards.map((item, idx) => {
                const uploadedIconUrl = getStrapiMediaUrl(item.iconImage?.url);
                return (
                  <article
                    key={`${item.title}-${item.id ?? idx}`}
                    className="flex min-h-[64px] items-center gap-3.5 rounded-xl bg-white px-4 py-3.5 shadow-[0_2px_10px_rgba(0,25,48,0.04)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_6px_16px_rgba(0,25,48,0.08)]"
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
                    <span className="text-[13.5px] font-medium leading-snug text-[#0b1d36]">
                      {item.title}
                    </span>
                  </article>
                );
              })}
            </div>
          ) : null}

          {section.description ? (
            <p className="mx-auto mt-8 max-w-[780px] text-center text-[13.5px] leading-relaxed text-[#4A5A70]">
              {renderTextWithBreaks(section.description)}
            </p>
          ) : null}
        </div>
      </div>
    </section>
  );
}

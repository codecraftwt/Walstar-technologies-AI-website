import {
  cleanPill,
  renderHeadingParts,
  renderTextWithBreaks,
} from '@/components/common/SectionPrimitives';
import { renderNamedSvgIcon } from '@/components/services/ServiceIcons';
import { getStrapiMediaUrl } from '@/lib/strapi';
import type { StrapiMedia } from '@/types/strapi';

export interface ClientOverviewCardItem {
  title: string;
  description?: string | null;
  icon?: string | null;
  iconImage?: StrapiMedia | null;
}

export function ClientOverviewSection({
  pill = 'CLIENT',
  headingPrefix = 'Client ',
  headingSerif = 'Overview',
  cards,
}: {
  pill?: string;
  headingPrefix?: string;
  headingSerif?: string;
  cards: ClientOverviewCardItem[];
}) {
  return (
    <section className="w-full bg-[#DDEFFF] py-12 sm:py-16">
      <div className="section-container-80 grid grid-cols-1 items-center gap-8 lg:grid-cols-[0.85fr_1.4fr] lg:gap-12">
        <div className="flex flex-col items-start gap-3">
          <span className="section-pill">{cleanPill(pill) || 'CLIENT'}</span>
          <h2 className="section-heading text-left">
            {renderHeadingParts(headingPrefix, headingSerif)}
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          {cards.map((card, idx) => {
            const uploadedIconUrl = getStrapiMediaUrl(card.iconImage?.url);
            return (
              <article
                key={`${card.title}-${idx}`}
                className="flex flex-col items-start gap-3 rounded-2xl bg-white p-6 shadow-[0_6px_20px_rgba(0,25,48,0.05)]"
              >
                <span
                  className="grid h-10 w-10 place-items-center rounded-xl bg-[#D9EDFF] text-[#0073DE] [&>svg]:h-5 [&>svg]:w-5"
                  aria-hidden="true"
                >
                  {uploadedIconUrl ? (
                    <img
                      src={uploadedIconUrl}
                      alt=""
                      className="h-5 w-5 object-contain"
                    />
                  ) : (
                    renderNamedSvgIcon(card.icon, idx, card.title)
                  )}
                </span>
                <h3 className="text-[17px] font-semibold text-[#001930]">
                  {card.title}
                </h3>
                {card.description ? (
                  <p className="text-[13.5px] leading-relaxed text-[#5c6473]">
                    {renderTextWithBreaks(card.description)}
                  </p>
                ) : null}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

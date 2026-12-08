import {
  cleanPill,
  renderHeadingParts,
  renderTextWithBreaks,
} from '@/components/common/SectionPrimitives';
import { renderNamedSvgIcon } from '@/components/services/ServiceIcons';

export interface ClientOverviewCardItem {
  title: string;
  description: string;
  icon?: string;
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
          {cards.map((card, idx) => (
            <article
              key={`${card.title}-${idx}`}
              className="flex flex-col items-start gap-3 rounded-2xl bg-white p-6 shadow-[0_6px_20px_rgba(0,25,48,0.05)]"
            >
              <span
                className="grid h-10 w-10 place-items-center rounded-xl bg-[#D9EDFF] text-[#0073DE] [&>svg]:h-5 [&>svg]:w-5"
                aria-hidden="true"
              >
                {renderNamedSvgIcon(card.icon, idx, card.title)}
              </span>
              <h3 className="text-[17px] font-semibold text-[#001930]">
                {card.title}
              </h3>
              <p className="text-[13.5px] leading-relaxed text-[#5c6473]">
                {renderTextWithBreaks(card.description)}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

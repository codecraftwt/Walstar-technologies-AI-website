import { cleanPill, renderHeadingParts } from '@/components/common/SectionPrimitives';
import { renderNamedSvgIcon } from '@/components/services/ServiceIcons';

export interface CaseStudyOverviewCard {
  title?: string;
  description: string;
  tag?: string;
}

export function CaseStudyClientOverview({
  pill = 'OVERVIEW',
  headingPrefix = 'Client ',
  headingSerif = 'Overview',
  cards,
}: {
  pill?: string;
  headingPrefix?: string;
  headingSerif?: string;
  cards: CaseStudyOverviewCard[];
}) {
  if (!cards || cards.length === 0) return null;

  const gridColsClass =
    cards.length === 1
      ? 'grid-cols-1 max-w-3xl mx-auto'
      : cards.length === 2
        ? 'grid-cols-1 md:grid-cols-2'
        : cards.length === 4
          ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4'
          : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3';

  return (
    <section className="w-full bg-[#f5f6f8] py-14 sm:py-20">
      <div className="section-container-80">
        <header className="mb-12 flex flex-col items-center text-center">
          <span className="section-pill">{cleanPill(pill)}</span>
          <h2 className="section-heading mt-3 text-center">
            {renderHeadingParts(headingPrefix, headingSerif)}
          </h2>
        </header>

        <div className={`grid gap-6 ${gridColsClass}`}>
          {cards.map((card, idx) => (
            <div
              key={`${card.description.slice(0, 20)}-${idx}`}
              className="group relative flex flex-col justify-between overflow-hidden rounded-[24px] border border-[#dce4f0] bg-white p-8 text-[#0b1d36] shadow-[0_10px_30px_rgba(0,25,48,0.05)] transition-all duration-300 hover:-translate-y-1.5 hover:border-[#41A3FF]/40 hover:shadow-[0_20px_44px_rgba(0,25,48,0.1)] sm:p-9"
            >
              {/* Subtle top-right glow */}
              <div
                className="pointer-events-none absolute -right-12 -top-12 h-36 w-36 rounded-full bg-[#41A3FF]/[0.06] blur-2xl transition-colors duration-300 group-hover:bg-[#41A3FF]/[0.12]"
                aria-hidden="true"
              />

              {/* Big serial number watermark on hover */}
              <span
                className="pointer-events-none absolute -bottom-5 right-4 select-none font-['Georgia',serif] lining-nums tabular-nums text-[148px] font-bold leading-none text-[#41A3FF]/0 transition-all duration-500 group-hover:-translate-y-2 group-hover:text-[#41A3FF]/[0.09]"
                aria-hidden="true"
              >
                0{idx + 1}
              </span>

              {/* Top architectural rule */}
              <div className="relative z-10 flex items-center justify-between border-b border-[#e8edf5] pb-5">
                <div
                  className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#edf6ff] text-[#41A3FF] transition-colors duration-300 group-hover:bg-[#41A3FF] group-hover:text-white [&>svg]:h-5 [&>svg]:w-5"
                  aria-hidden="true"
                >
                  {renderNamedSvgIcon(undefined, idx, card.title || card.description)}
                </div>

                <span className="font-['Georgia',serif] lining-nums tabular-nums text-2xl font-semibold tracking-tight text-[#cbd5e1] transition-colors duration-300 group-hover:text-[#E96D01]">
                  0{idx + 1}
                </span>
              </div>

              <p className="relative z-10 mt-6 text-[15px] leading-[1.75] text-[#3d4659] sm:text-base">
                {card.description}
              </p>

              <span
                className="mt-6 block h-0.5 w-10 bg-[#E96D01] transition-all duration-300 group-hover:w-20"
                aria-hidden="true"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

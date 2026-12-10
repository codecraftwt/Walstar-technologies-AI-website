import { cleanPill, renderHeadingParts } from '@/components/common/SectionPrimitives';
import { renderNamedSvgIcon } from '@/components/services/ServiceIcons';

export interface CaseStudyResultItem {
  value: string;
  label: string;
  description: string;
}

export function CaseStudyResultsGrid({
  pill = 'RESULTS',
  headingPrefix = 'Measurable ',
  headingSerif = 'Impact & Results',
  results,
}: {
  pill?: string;
  headingPrefix?: string;
  headingSerif?: string;
  results: CaseStudyResultItem[];
}) {
  if (!results || results.length === 0) return null;

  return (
    <section className="w-full bg-[#f5f6f8] py-14 sm:py-20">
      <div className="section-container-80">
        <header className="mb-10 max-w-2xl">
          <span className="section-pill">{cleanPill(pill)}</span>
          <h2 className="section-heading mt-3">
            {renderHeadingParts(headingPrefix, headingSerif)}
          </h2>
        </header>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {results.map((item, idx) => (
            <div
              key={`${item.label}-${idx}`}
              className="group relative flex flex-col overflow-hidden rounded-3xl border border-[#dce4f0] bg-white p-6 shadow-[0_8px_24px_rgba(0,25,48,0.04)] transition-all duration-300 hover:-translate-y-1.5 hover:border-transparent hover:shadow-[0_22px_44px_rgba(6,24,48,0.18)]"
            >
              {/* Unique dark-navy gradient reveal on hover */}
              <div
                className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                style={{
                  background:
                    'radial-gradient(circle at 85% 15%, rgba(0, 115, 222, 0.32), transparent 50%), linear-gradient(155deg, #061830 0%, #0b264a 100%)',
                }}
                aria-hidden="true"
              />

              {/* Top accent bar on hover */}
              <span
                className="pointer-events-none absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-gradient-to-r from-[#41A3FF] to-[#E96D01] transition-transform duration-300 group-hover:scale-x-100"
                aria-hidden="true"
              />

              <div className="relative z-10 flex items-center justify-between">
                <div
                  className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#edf6ff] text-[#41A3FF] transition-colors duration-300 group-hover:bg-white/15 group-hover:text-white [&>svg]:h-5 [&>svg]:w-5"
                  aria-hidden="true"
                >
                  {renderNamedSvgIcon(undefined, idx, item.label)}
                </div>
                <span className="font-['Georgia',serif] lining-nums tabular-nums text-xs font-semibold text-[#94a3b8] transition-colors duration-300 group-hover:text-[#7cc4ff]">
                  0{idx + 1}
                </span>
              </div>

              <p className="relative z-10 mt-6 font-['Georgia',serif] lining-nums tabular-nums text-4xl font-semibold tracking-tight text-[#41A3FF] transition-all duration-300 group-hover:scale-[1.03] group-hover:text-white">
                {item.value}
              </p>

              <h3 className="relative z-10 mt-2 text-xs font-bold uppercase tracking-[0.14em] text-[#0b1d36] transition-colors duration-300 group-hover:text-[#7cc4ff]">
                {item.label}
              </h3>

              <p className="relative z-10 mt-3 text-sm leading-relaxed text-[#5d6478] transition-colors duration-300 group-hover:text-white/80">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

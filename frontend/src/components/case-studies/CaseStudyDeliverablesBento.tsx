import { cleanPill, renderHeadingParts } from '@/components/common/SectionPrimitives';
import { renderNamedSvgIcon } from '@/components/services/ServiceIcons';

export function CaseStudyDeliverablesBento({
  pill = 'KEY CAPABILITIES',
  headingPrefix = 'What the Campaign ',
  headingSerif = 'Covers',
  description,
  items,
}: {
  pill?: string;
  headingPrefix?: string;
  headingSerif?: string;
  description?: string;
  items: string[];
}) {
  return (
    <section className="w-full bg-[#f5f6f8] py-14 sm:py-20">
      <div className="section-container-80">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <span className="section-pill">{cleanPill(pill)}</span>
            <h2 className="section-heading mt-3">
              {renderHeadingParts(headingPrefix, headingSerif)}
            </h2>
            {description ? (
              <p className="mt-4 text-sm leading-relaxed text-[#5d6478] sm:text-[15px]">
                {description}
              </p>
            ) : null}
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-8">
            {items.map((item, idx) => {
              const isTeal = idx % 2 === 0;
              return (
                <div
                  key={idx}
                  className="flex items-center gap-4 rounded-2xl border border-[#e6ebf4] bg-white p-5 shadow-[0_4px_18px_rgba(0,25,48,0.03)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#41A3FF]/30 hover:shadow-[0_10px_24px_rgba(0,25,48,0.06)]"
                >
                  <div
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl [&>svg]:h-5 [&>svg]:w-5 ${
                      isTeal
                        ? 'bg-[#e8f8f5] text-[#0f766e]'
                        : 'bg-[#eef2ff] text-[#1d4ed8]'
                    }`}
                    aria-hidden="true"
                  >
                    {renderNamedSvgIcon(undefined, idx, item)}
                  </div>
                  <p className="text-sm font-medium leading-snug text-[#0b1d36]">{item}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

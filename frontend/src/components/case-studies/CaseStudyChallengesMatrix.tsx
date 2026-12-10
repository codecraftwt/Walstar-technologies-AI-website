import { cleanPill, renderHeadingParts } from '@/components/common/SectionPrimitives';

export interface ChallengeColumn {
  badge: string;
  title: string;
  points: string[];
}

export function CaseStudyChallengesMatrix({
  pill = 'CHALLENGES',
  headingPrefix = 'The Problems Holding\nBack ',
  headingSerif = 'Local Visibility',
  columns,
}: {
  pill?: string;
  headingPrefix?: string;
  headingSerif?: string;
  columns: ChallengeColumn[];
}) {
  return (
    <section className="w-full bg-white py-14 sm:py-20">
      <div className="section-container-80">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <span className="section-pill">{cleanPill(pill)}</span>
            <h2 className="section-heading mt-3">
              {renderHeadingParts(headingPrefix, headingSerif)}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#5d6478]">
              Key business and technical bottlenecks identified during the initial audit.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:col-span-8">
            {columns.map((col, idx) => (
              <div
                key={`${col.title}-${idx}`}
                className={`border-l-2 pl-6 ${
                  idx === 0 ? 'border-[#E96D01]' : 'border-[#41A3FF]'
                }`}
              >
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#5d6478]">
                  {col.badge}
                </p>
                <h3 className="mt-1 text-xl font-semibold text-[#0b1d36]">{col.title}</h3>

                <ul className="mt-5 space-y-3.5">
                  {col.points.map((pt, pIdx) => (
                    <li
                      key={pIdx}
                      className="flex items-start gap-3 text-sm leading-relaxed text-[#3d4659]"
                    >
                      <span
                        className={`mt-2 h-1.5 w-1.5 shrink-0 rounded-full ${
                          idx === 0 ? 'bg-[#E96D01]' : 'bg-[#41A3FF]'
                        }`}
                      />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

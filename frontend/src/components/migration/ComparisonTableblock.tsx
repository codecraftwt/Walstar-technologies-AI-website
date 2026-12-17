import type { ReactNode } from 'react';

export interface ComparisonTableRow {
  feature: string;
  leftValue: ReactNode;
  rightValue: ReactNode;
}

export interface ComparisonTableblockProps {
  badgeText?: string;
  title?: ReactNode;
  intro?: string;
  leftColumnLabel?: string;
  rightColumnLabel?: string;
  rows?: ComparisonTableRow[];
}

export function ComparisonTableblock({
  badgeText = '',
  title,
  intro = '',
  leftColumnLabel = '',
  rightColumnLabel = '',
  rows = [],
}: ComparisonTableblockProps) {
  return (
    <section className="bg-[linear-gradient(#f3f4f6_651px,#011a32_651px)] px-2.5 pb-2.5 xl:px-5 xl:pb-1">
      <div className="rounded-3xl bg-[#ddeeff] px-4 py-8 xl:rounded-[40px] xl:px-5 xl:py-12">
        <div className="section-container-80 mx-auto">
          <header className="text-center">
            <p className="section-pill">{badgeText}</p>
            <h2 className="section-heading mt-3 [&_em]:block [&_em]:italic [&_em]:text-[#43a3ff]">
              {title}
            </h2>
            <p className="section-desc mt-2.5">{intro}</p>
          </header>

          <table className="mt-6 block w-full border-separate border-spacing-0 overflow-hidden text-left text-sm leading-snug xl:table xl:table-fixed xl:rounded-2xl xl:bg-white xl:text-[15px] xl:leading-relaxed">
            <colgroup>
              <col className="w-[23.2%]" />
              <col className="w-[39.8%]" />
              <col className="w-[37%]" />
            </colgroup>
            <thead className="hidden xl:table-header-group">
              <tr>
                <th className="h-12 bg-[#011a32] px-5 text-left align-middle text-sm font-medium text-white xl:text-base">
                  <span hidden>Feature</span>
                </th>
                <th
                  scope="col"
                  className="h-12 bg-[#011a32] px-5 text-left align-middle text-sm font-medium text-white xl:text-base"
                >
                  {leftColumnLabel}
                </th>
                <th
                  scope="col"
                  className="h-12 bg-[#0072e0] pr-5 pl-6 text-left align-middle text-sm font-medium text-white xl:text-base"
                >
                  {rightColumnLabel}
                </th>
              </tr>
            </thead>
            <tbody className="block xl:table-row-group">
              {rows.map((row, idx) => {
                const isLast = idx === rows.length - 1;
                return (
                  <tr
                    key={row.feature}
                    className="mb-3 block overflow-hidden rounded-xl bg-white xl:mb-0 xl:table-row xl:rounded-none"
                  >
                    <th
                      scope="row"
                      className={`block bg-[#011a32] px-4 py-2.5 text-left align-middle text-sm font-medium text-white xl:table-cell xl:bg-white xl:px-5 xl:py-3 xl:text-[15px] xl:font-normal xl:text-[#04152d] ${
                        isLast ? 'xl:border-b-0' : 'xl:border-b xl:border-[#ddd]'
                      }`}
                    >
                      {row.feature}
                    </th>
                    <td
                      data-label={leftColumnLabel}
                      className={`block px-4 py-2.5 text-left align-middle text-sm text-[#666] before:mb-0.5 before:block before:text-xs before:font-medium before:text-[#04152d] before:content-[attr(data-label)] xl:table-cell xl:px-5 xl:py-3 xl:text-[15px] xl:before:hidden [&_br]:hidden xl:[&_br]:inline ${
                        isLast ? 'xl:border-b-0' : 'xl:border-b xl:border-[#ddd]'
                      }`}
                    >
                      {row.leftValue}
                    </td>
                    <td
                      data-label={rightColumnLabel}
                      className={`block bg-[#cce6ff] px-4 py-2.5 text-left align-middle text-sm text-[#666] before:block before:mb-0.5 before:text-xs before:font-medium before:text-[#04152d] before:content-[attr(data-label)] xl:table-cell xl:pr-5 xl:pl-6 xl:py-3 xl:text-[15px] xl:before:hidden [&_br]:hidden xl:[&_br]:inline ${
                        isLast ? 'xl:border-b-0' : 'xl:border-b xl:border-[#bdd8f2]'
                      }`}
                    >
                      {row.rightValue}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

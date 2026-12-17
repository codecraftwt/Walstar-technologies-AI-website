import type { ReactNode } from 'react';

export interface MigrationResultMetric {
  label: string;
  source: string;
}

export interface MigrationResultsProps {
  badgeText?: string;
  title?: ReactNode;
  quote?: string;
  authorName?: string;
  authorRole?: string;
  highlights?: string[];
  metrics?: MigrationResultMetric[];
  beforeLabel?: string;
  beforePlatform?: string;
  beforeScore?: string | number;
  beforeStatus?: string;
  afterLabel?: string;
  afterPlatform?: string;
  afterScore?: string | number;
  afterStatus?: string;
}

export function MigrationResults({
  badgeText = '',
  title,
  quote = '',
  authorName = '',
  authorRole = '',
  highlights = [],
  metrics = [],
  beforeLabel = 'Before',
  beforePlatform = '',
  beforeScore = '',
  beforeStatus = '',
  afterLabel = 'After',
  afterPlatform = '',
  afterScore = '',
  afterStatus = '',
}: MigrationResultsProps) {
  return (
    <section className="bg-[#f3f4f6] py-4 text-[#04152d] md:py-10">
      <div className="section-container-80 mx-auto">
        <header className="text-center">
          <p className="section-pill">{badgeText}</p>
          <h2 className="section-heading mt-3 [&_em]:block [&_em]:italic [&_em]:text-[#43a3ff]">
            {title}
          </h2>
        </header>

        <div className="mt-8 grid grid-cols-1 gap-5 xl:mt-12 xl:grid-cols-2">
          <figure className="flex flex-col justify-center rounded-[20px] bg-[#001930] px-6 py-8 text-white xl:px-12 xl:py-10">
            <div className="text-2xl tracking-wide text-[#ffc400]" role="img" aria-label="5 out of 5 stars">
              ★★★★★
            </div>
            <blockquote className="mt-6 text-sm leading-relaxed italic md:text-xl">
              {quote}
            </blockquote>
            <figcaption className="mt-8 text-sm">
              {authorName}
              <p className="text-[#43a3ff]">{authorRole}</p>
            </figcaption>
          </figure>

          <ul className="grid gap-3 xl:gap-5">
            {highlights.map((item, idx) => (
              <li
                key={`${item}-${idx}`}
                className="flex items-center gap-3 rounded-xl bg-white px-5 py-3 text-sm font-medium md:text-base"
              >
                <svg
                  viewBox="0 0 26 26"
                  aria-hidden="true"
                  className="h-6 w-6 flex-none fill-none stroke-[#3a9bfa] stroke-[2.5]"
                >
                  <path d="M3 14l6 7L23 4" />
                </svg>
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-4 xl:mt-10 xl:grid-cols-3">
          <div className="flex h-full flex-col rounded-[20px] bg-white px-6 py-6 md:px-8 md:py-7">
            <p className="text-md uppercase text-[#777]">Metric</p>
            <dl className="mt-2 flex-1">
              {metrics.map((metric) => (
                <div key={metric.label}>
                  <dt className="mt-1 text-base font-medium">{metric.label}</dt>
                  <dd className="text-sm text-[#666666]">{metric.source}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="flex h-full flex-col rounded-[20px] bg-white px-6 py-6 text-center text-base md:px-8 md:py-7">
            <p className="text-base">
              <span className="text-[#eb6c00]">{beforeLabel}</span> · <span>{beforePlatform}</span>
            </p>
            <div className="flex flex-1 flex-col items-center justify-center">
              <b className="block text-4xl font-semibold text-[#eb6c00]">{beforeScore}</b>
              <p className="mt-3 inline-block rounded-full bg-[#ffead8] px-4 py-1 text-base text-[#eb6c00]">
                {beforeStatus}
              </p>
            </div>
          </div>

          <div className="flex h-full flex-col rounded-[20px] bg-white px-6 py-6 text-center text-base md:px-8 md:py-7">
            <p className="text-base">
              <span className="text-[#43a3ff]">{afterLabel}</span> · <span>{afterPlatform}</span>
            </p>
            <div className="flex flex-1 flex-col items-center justify-center">
              <b className="block text-4xl font-semibold text-[#43a3ff]">{afterScore}</b>
              <p className="mt-3 inline-block rounded-full bg-[#ddeeff] px-4 py-1 text-base text-[#43a3ff]">
                {afterStatus}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

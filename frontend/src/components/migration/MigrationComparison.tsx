import type { ReactNode } from 'react';
import { getStrapiMediaUrl } from '@/lib/strapi';

export interface MigrationComparisonCard {
  id?: string | number;
  problemIcon?: string | ReactNode;
  problemImage?: { url?: string | null } | string | null;
  problemImageUrl?: string | null;
  problemTitle: ReactNode;
  problemDescription: ReactNode;
  solutionIcon?: string | ReactNode;
  solutionImage?: { url?: string | null } | string | null;
  solutionImageUrl?: string | null;
  solutionTitle: ReactNode;
  solutionDescription: ReactNode;
}

export interface MigrationComparisonProps {
  badgeText?: string;
  title?: ReactNode;
  intro?: ReactNode;
  cards?: MigrationComparisonCard[];
  sections?: ReadonlyArray<object>;
}

export function resolveMigrationComparisonProps(
  sections: ReadonlyArray<object>,
  fallback: MigrationComparisonProps
): MigrationComparisonProps {
  const fromStrapi = (sections as Array<Record<string, unknown>>).find(
    (s) => s.__component === 'sections.migration-comparison'
  ) as
    | {
        badgeText?: string | null;
        headingPrefix?: string | null;
        headingSerif?: string | null;
        intro?: string | null;
        cards?: MigrationComparisonCard[] | null;
      }
    | undefined;

  if (!fromStrapi) return fallback;

  const hasHeading = Boolean(fromStrapi.headingPrefix || fromStrapi.headingSerif);
  const title: ReactNode = hasHeading ? (
    <>
      {fromStrapi.headingPrefix || ''}
      {fromStrapi.headingSerif ? <em>{fromStrapi.headingSerif}</em> : null}
    </>
  ) : (
    fallback.title
  );

  return {
    badgeText: fromStrapi.badgeText || fallback.badgeText,
    title,
    intro: fromStrapi.intro || fallback.intro,
    cards:
      Array.isArray(fromStrapi.cards) && fromStrapi.cards.length > 0
        ? fromStrapi.cards
        : fallback.cards,
  };
}

const ICON_CLASS =
  'block h-12 w-12 fill-none stroke-[#43a3ff] stroke-[2.2] [stroke-linecap:round] [stroke-linejoin:round]';

function renderComparisonIcon(icon?: string | ReactNode): ReactNode {
  if (icon && typeof icon !== 'string') {
    return icon;
  }

  switch (icon) {
    case 'database':
      return (
        <svg className={ICON_CLASS} viewBox="0 0 52 52" aria-hidden="true">
          <ellipse cx="18" cy="9" rx="14" ry="5" />
          <path d="M4 9v27c0 3 6 5 14 5M32 9v12M4 18c0 3 6 5 14 5M4 27c0 3 6 5 14 5" />
          <rect x="25" y="31" width="20" height="16" rx="3" />
          <path d="M29 31v-4a6 6 0 0 1 12 0v4M35 37v4" />
        </svg>
      );
    case 'content':
      return (
        <svg className={ICON_CLASS} viewBox="0 0 52 52" aria-hidden="true">
          <path d="M28 46H8V4h23l9 9v18M31 4v9h9M14 16l3 3 5-6M26 17h8M14 26l3 3 5-6M26 27h8M14 37h12" />
          <circle cx="37" cy="39" r="9" />
          <path d="M33 39l3 3 5-6" />
        </svg>
      );
    case 'team':
      return (
        <svg className={ICON_CLASS} viewBox="0 0 52 52" aria-hidden="true">
          <circle cx="26" cy="15" r="6" />
          <path d="M26 3v4M14 15h4M34 15h4M18 7l3 3M34 7l-3 3M15 29a5 5 0 1 0 .1 0M37 29a5 5 0 1 0 .1 0M26 26a6 6 0 1 0 .1 0M5 48v-4c0-7 12-8 16-3M47 48v-4c0-7-12-8-16-3M16 48v-3c0-9 20-9 20 0v3z" />
        </svg>
      );
    case 'shield':
    default:
      return (
        <svg className={ICON_CLASS} viewBox="0 0 52 52" aria-hidden="true">
          <path d="M26 4L7 11v13c0 12 8 20 19 24 11-4 19-12 19-24V11z" />
          <path d="M17 25l7 7 12-13" />
        </svg>
      );
  }
}

export function MigrationComparison({
  badgeText = '',
  title,
  intro,
  cards = [],
  sections,
}: MigrationComparisonProps) {
  const resolved = sections
    ? resolveMigrationComparisonProps(sections, { badgeText, title, intro, cards })
    : { badgeText, title, intro, cards };

  return (
    <section className="rounded-3xl bg-[#ddeeff] py-4 md:py-12 md:rounded-[40px] ">
      <div className="section-container-80 mx-auto flex flex-col items-start justify-between gap-8 xl:flex-row">
        <header className="xl:sticky xl:top-[100px] xl:max-w-[520px]">
          <p className="section-pill">{resolved.badgeText}</p>
          <h2 className="section-heading mt-3 [&_em]:italic [&_em]:text-[#43a3ff]">{resolved.title}</h2>
          <p className="section-desc mt-4">{resolved.intro}</p>
        </header>

        <div className="grid w-full max-w-[882px] gap-7 xl:w-[882px]">
          {(resolved.cards ?? []).map((card, idx) => (
            <article
              className="relative grid grid-cols-1 overflow-hidden rounded-[20px] bg-white text-[#04152d] md:grid-cols-2"
              key={card.id ?? idx}
            >
              <div className="p-5 px-8 md:p-8 md:px-12">
                {(() => {
                  const rawUrl =
                    typeof card.problemImage === 'string'
                      ? card.problemImage
                      : card.problemImage?.url ?? card.problemImageUrl;
                  const resolved = getStrapiMediaUrl(rawUrl);
                  return resolved ? (
                    <img src={resolved} alt="" className="h-8 w-8 object-contain" />
                  ) : (
                    renderComparisonIcon(card.problemIcon)
                  );
                })()}
                <h3 className="mt-4 mb-3 text-lg font-medium">{card.problemTitle}</h3>
                <p className="text-sm leading-relaxed text-[#666]">{card.problemDescription}</p>
              </div>
              <div className="bg-[#001930] p-5 px-8 text-white md:p-8 md:px-12 ">
                {(() => {
                  const rawUrl =
                    typeof card.solutionImage === 'string'
                      ? card.solutionImage
                      : card.solutionImage?.url ?? card.solutionImageUrl;
                  const resolved = getStrapiMediaUrl(rawUrl);
                  return resolved ? (
                    <img src={resolved} alt="" className="h-8 w-8 object-contain" />
                  ) : (
                    renderComparisonIcon(card.solutionIcon)
                  );
                })()}
                <h3 className="mt-4 mb-3 text-lg font-medium">{card.solutionTitle}</h3>
                <p className="text-sm leading-relaxed text-white">{card.solutionDescription}</p>
              </div>
              <span
                className="z-10 -mb-14 grid h-14 w-14 translate-y-[-28px] rotate-90 place-items-center self-start justify-self-center rounded-full bg-[#43a3ff] md:absolute md:top-1/2 md:left-1/2 md:mb-0 md:-translate-x-1/2 md:-translate-y-1/2 md:rotate-0"
                aria-hidden="true"
              >
                <svg viewBox="0 0 24 24" className="h-6 w-6 fill-none stroke-white stroke-[2]">
                  <path d="M4 12h16M13 5l7 7-7 7" />
                </svg>
              </span>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

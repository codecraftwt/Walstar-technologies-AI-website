import Image from 'next/image';
import {
  cleanPill,
  renderHeadingParts,
  renderTextWithBreaks,
} from '@/components/common/SectionPrimitives';
import { renderNamedSvgIcon } from '@/components/services/ServiceIcons';
import { getStrapiMediaUrl } from '@/lib/strapi';
import type {
  SvcApproachCardItem,
  SvcApproachGridSection,
  SvcApproachSection,
} from '@/types/strapi';

export interface ApproachGridDefaults {
  pill?: string;
  headingPrefix?: string;
  headingSerif?: string;
  headingSuffix?: string;
  description?: string;
  cards?: SvcApproachCardItem[];
}

function renderBulletedLines(text: string) {
  const lines = text
    .replace(/\r\n/g, '\n')
    .replace(/\\n/g, '\n')
    .split('\n')
    .map((line) => line.replace(/^[•\-\*]\s*/, '').trim())
    .filter(Boolean);

  if (lines.length === 0) return null;

  return (
    <ul className="m-0 list-disc space-y-1 pl-4 text-[13px] font-normal leading-relaxed text-[#5d6478]">
      {lines.map((line, i) => (
        <li key={i}>{line}</li>
      ))}
    </ul>
  );
}

function ApproachGridCard({
  item,
  index,
  bulletedDescription = false,
  inlinePoints = false,
}: {
  item: SvcApproachCardItem;
  index: number;
  bulletedDescription?: boolean;
  inlinePoints?: boolean;
}) {
  const uploadedIconUrl = getStrapiMediaUrl(item.iconImage?.url);
  const points = [
    item.point1,
    item.point2,
    item.point3,
    item.point4,
    item.point5,
  ]
    .map((p) => p?.trim())
    .filter((p): p is string => Boolean(p));
  const hasBody = Boolean(item.description?.trim()) || points.length > 0;
  const useInlinePoints = inlinePoints && points.length > 0;
  return (
    <article
      className={`flex min-h-[58px] gap-3.5 rounded-[10px] bg-white px-5 text-[14.5px] font-medium text-[#0b1d36] shadow-[0_2px_8px_rgba(0,25,48,0.03)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_6px_14px_rgba(0,25,48,0.06)] ${
        useInlinePoints
          ? 'items-center py-5'
          : hasBody
            ? 'items-start py-5'
            : 'items-center py-3'
      }`}
    >
      <div
        className="grid h-10 w-10 shrink-0 place-items-center rounded-[10px] bg-[#dcecff] text-[#0b1d36] [&>svg]:h-6 [&>svg]:w-6"
        aria-hidden="true"
      >
        {uploadedIconUrl ? (
          <Image
            src={uploadedIconUrl}
            alt=""
            width={24}
            height={24}
            className="h-6 w-6 object-contain"
          />
        ) : (
          renderNamedSvgIcon(item.icon, index, item.title)
        )}
      </div>
      <div
        className={
          useInlinePoints
            ? 'grid w-full grid-cols-1 items-center gap-2 sm:grid-cols-[minmax(0,0.95fr)_minmax(0,1.15fr)] sm:gap-4'
            : 'flex flex-col gap-1.5'
        }
      >
        <h3 className="m-0 text-sm sm:text-base font-medium leading-snug text-[#0b1d36]">
          {item.title}
        </h3>
        {points.length > 0 ? (
          <ul className="m-0 list-disc space-y-1 pl-4 text-[13px] font-normal leading-relaxed text-[#5d6478]">
            {points.map((pt, i) => (
              <li key={i}>{pt}</li>
            ))}
          </ul>
        ) : null}
        {item.description ? (
          bulletedDescription ? (
            renderBulletedLines(item.description)
          ) : (
            <p className="m-0 text-[13px] font-normal leading-relaxed text-[#5d6478]">
              {renderTextWithBreaks(item.description)}
            </p>
          )
        ) : null}
      </div>
    </article>
  );
}

function ApproachGridColumn({
  items,
  offset,
  bulletedDescription = false,
  inlinePoints = false,
  align = 'start',
}: {
  items: SvcApproachCardItem[];
  offset: number;
  bulletedDescription?: boolean;
  inlinePoints?: boolean;
  align?: 'start' | 'center';
}) {
  return (
    <div
      className={`grid gap-[13px] ${
        align === 'center' ? 'content-center self-center' : 'content-start self-start'
      }`}
    >
      {items.map((item, idx) => (
        <ApproachGridCard
          key={`${item.title}-${item.id ?? idx}`}
          item={item}
          index={offset + idx}
          bulletedDescription={bulletedDescription}
          inlinePoints={inlinePoints}
        />
      ))}
    </div>
  );
}

/**
 * Reusable Tailwind-styled Approach Grid section (2-column header followed by
 * a 2-column grid of white cards with soft-blue icon badges).
 */
export function ApproachGridSection({
  section,
  defaults,
  layout = 'grid',
  columns,
  bulletedDescription,
  inlinePoints = false,
}: {
  section: SvcApproachGridSection | SvcApproachSection;
  defaults?: ApproachGridDefaults;
  layout?: 'grid' | 'split';
  columns?: 2 | 3 | 4;
  bulletedDescription?: boolean;
  inlinePoints?: boolean;
}) {
  const pillText = cleanPill(section.pill) || defaults?.pill || 'Our Approach';

  const isGridSection = section.__component === 'sections.svc-approach-grid';
  const description = isGridSection
    ? section.description?.trim()
      ? section.description
      : defaults?.description
    : section.description1?.trim()
      ? section.description1
      : section.bodyOne?.trim()
        ? section.bodyOne
        : defaults?.description;

  const description2 = isGridSection
    ? undefined
    : section.description2?.trim()
      ? section.description2
      : section.bodyTwo?.trim()
        ? section.bodyTwo
        : undefined;

  const rawCards: SvcApproachCardItem[] = isGridSection
    ? section.cards ?? []
    : (section.questionPoints ?? section.getBoxItems ?? []).map((pt) => ({
        id: pt.id,
        icon: pt.icon,
        iconImage: pt.iconImage,
        title: pt.label,
      }));

  const cards = rawCards.length > 0 ? rawCards : defaults?.cards ?? [];
  const effectiveColumns =
    columns ?? (isGridSection && section.columns === 'cols_3' ? 3 : 2);
  const useBulletedDescription =
    bulletedDescription ??
    (isGridSection ? Boolean(section.bulletedDescription) : false);
  const midPoint = Math.ceil(cards.length / 2);
  const col1 = cards.slice(0, midPoint);
  const col2 = cards.slice(midPoint);

  if (layout === 'split') {
    return (
      <section className="w-full bg-[#F3F4F6] py-6 md:py-12 ">
        <div className="section-container-80 grid grid-cols-1 items-start gap-9 lg:grid-cols-2 lg:gap-16">
          <div className="flex flex-col items-start gap-4">
            <p className="section-pill">{pillText}</p>
            <h2 className="section-heading text-left">
              {renderHeadingParts(
                section.headingPrefix?.trim()
                  ? section.headingPrefix
                  : defaults?.headingPrefix || '',
                section.headingSerif?.trim()
                  ? section.headingSerif
                  : defaults?.headingSerif || '',
                section.headingSuffix?.trim()
                  ? section.headingSuffix
                  : defaults?.headingSuffix
              )}
            </h2>
            {description ? (
              <p className="section-description m-0">
                {renderTextWithBreaks(description)}
              </p>
            ) : null}
            {description2 ? (
              <p className="section-description m-0">
                {renderTextWithBreaks(description2)}
              </p>
            ) : null}
          </div>

          {cards.length > 0 ? (
            <ApproachGridColumn
              items={cards}
              offset={0}
              bulletedDescription={useBulletedDescription}
              inlinePoints={inlinePoints}
              align="center"
            />
          ) : null}
        </div>
      </section>
    );
  }

  return (
    <section className="w-full bg-[#F3F4F6] py-6 sm:py-12">
      <div className="section-container-80">
        <div className="grid grid-cols-1 items-start gap-[21px] lg:grid-cols-2">
          <div className="flex flex-col items-start">
            <p className="section-pill">{pillText}</p>
            <h2 className="section-heading mt-3 text-left">
              {renderHeadingParts(
                section.headingPrefix?.trim()
                  ? section.headingPrefix
                  : defaults?.headingPrefix || '',
                section.headingSerif?.trim()
                  ? section.headingSerif
                  : defaults?.headingSerif || '',
                section.headingSuffix?.trim()
                  ? section.headingSuffix
                  : defaults?.headingSuffix
              )}
            </h2>
          </div>

          {description ? (
            <div className="flex flex-col gap-2 lg:pt-10">
              <p className="section-description m-0">
                {renderTextWithBreaks(description)}
              </p>
            </div>
          ) : null}
        </div>

        {cards.length > 0 ? (
          effectiveColumns === 3 ? (
            <div className="mt-[30px] grid grid-cols-1 items-stretch gap-[21px] md:grid-cols-2 lg:grid-cols-3">
              {cards.map((item, idx) => (
                <ApproachGridCard
                  key={`${item.title}-${item.id ?? idx}`}
                  item={item}
                  index={idx}
                  bulletedDescription={useBulletedDescription}
                />
              ))}
            </div>
          ) : (
            <div className="mt-[30px] grid grid-cols-1 items-start gap-[21px] lg:grid-cols-2">
              <ApproachGridColumn
                items={col1}
                offset={0}
                bulletedDescription={useBulletedDescription}
                inlinePoints={inlinePoints}
              />
              <ApproachGridColumn
                items={col2}
                offset={midPoint}
                bulletedDescription={useBulletedDescription}
                inlinePoints={inlinePoints}
              />
            </div>
          )
        ) : null}
      </div>
    </section>
  );
}

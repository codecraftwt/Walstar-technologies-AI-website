import type { ReactNode } from 'react';
import { renderNamedSvgIcon } from '@/components/services/ServiceIcons';
import { getStrapiMediaUrl } from '@/lib/strapi';
import type { StrapiMedia } from '@/types/strapi';
import type { WhatWeMigrateSection } from '@/types/strapi';

export interface WhatWeMigrateItem {
  label: string;
  background?: string;
  icon?: string | ReactNode;
  iconImage?: StrapiMedia | null;
}

export interface WhatWeMigrateProps {
  badgeText?: string;
  title?: ReactNode;
  intro?: ReactNode;
  items?: WhatWeMigrateItem[];
  section?: WhatWeMigrateSection;
}

export function WhatWeMigrate({
  badgeText = '',
  title,
  intro,
  items = [],
  section,
}: WhatWeMigrateProps) {
  const resolvedItems = section?.items?.length
    ? section.items.map((item) => ({
        label: item.label,
        background: item.background ?? undefined,
        icon: item.iconName ?? undefined,
        iconImage: item.iconImage,
      }))
    : items;
  const resolvedTitle = section
    ? <>{section.headingPrefix}{section.headingSerif ? <> <em>{section.headingSerif}</em></> : null}</>
    : title;
  return (
    <section className="bg-[#f3f4f6]">
      <div className="section-container-90 mx-auto rounded-3xl bg-[#ddeeff] px-5 py-8 text-center sm:rounded-[36px] sm:px-8 sm:py-10">
        <p className="section-pill">{section?.badgeText || badgeText}</p>
        <h2 className="section-heading mt-2.5 [&_em]:block [&_em]:italic [&_em]:text-[#43a3ff]">
          {resolvedTitle}
        </h2>
        <p className="section-desc mt-2.5">{section?.intro || intro}</p>
        <ul className="section-container-80 mx-auto mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 xl:grid-cols-5">
          {resolvedItems.map((item) => {
            const iconImageUrl = getStrapiMediaUrl(item.iconImage?.url);
            return (
              <li
                key={item.label}
                style={item.background ? { background: item.background } : undefined}
                className="flex h-[88px] flex-col items-center justify-center gap-2 rounded-2xl bg-white px-3 py-2 text-sm font-medium text-[#222]"
              >
                <span className="text-[#04152d] [&_svg]:h-7 [&_svg]:w-7">
                  {iconImageUrl ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={iconImageUrl}
                      alt={item.iconImage?.alternativeText || item.label}
                      className="h-7 w-7 object-contain"
                    />
                  ) : (
                    renderNamedSvgIcon(
                      typeof item.icon === 'string' && item.icon ? item.icon : 'grid'
                    )
                  )}
                </span>
                <p>{item.label}</p>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

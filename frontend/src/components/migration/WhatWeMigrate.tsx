import type { ReactNode } from 'react';
import { renderNamedSvgIcon } from '@/components/services/ServiceIcons';

export interface WhatWeMigrateItem {
  label: string;
  background?: string;
  icon?: string | ReactNode;
}

export interface WhatWeMigrateProps {
  badgeText?: string;
  title?: ReactNode;
  intro?: ReactNode;
  items?: WhatWeMigrateItem[];
}

export function WhatWeMigrate({
  badgeText = '',
  title,
  intro,
  items = [],
}: WhatWeMigrateProps) {
  return (
    <section className="bg-[#f3f4f6]">
      <div className="section-container-90 mx-auto rounded-3xl bg-[#ddeeff] px-5 py-8 text-center sm:rounded-[36px] sm:px-8 sm:py-10">
        <p className="section-pill">{badgeText}</p>
        <h2 className="section-heading mt-2.5 [&_em]:block [&_em]:italic [&_em]:text-[#43a3ff]">
          {title}
        </h2>
        <p className="section-desc mt-2.5">{intro}</p>
        <ul className="section-container-80 mx-auto mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 xl:grid-cols-5">
          {items.map((item) => (
            <li
              key={item.label}
              style={item.background ? { background: item.background } : undefined}
              className="flex h-[88px] flex-col items-center justify-center gap-2 rounded-2xl bg-white px-3 py-2 text-sm font-medium text-[#222]"
            >
              <span className="text-[#04152d] [&_svg]:h-7 [&_svg]:w-7">
                {renderNamedSvgIcon(
                  typeof item.icon === 'string' && item.icon ? item.icon : 'grid'
                )}
              </span>
              <p>{item.label}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

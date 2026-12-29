'use client';

import type { MouseEvent, ReactNode } from 'react';
import { WalstarButton } from '@/components/common/WalstarButton';
import { STRAPI_IMAGE_PLACEHOLDER } from '@/lib/strapi';

export interface MigrationAuditProps {
  imageSrc?: string;
  imageAlt?: string;
  badgeText?: string;
  title?: ReactNode;
  description?: ReactNode;
  subtitle?: string;
  items?: string[];
  ctaLabel?: string;
  ctaHref?: string;
}

export function MigrationAudit({
  imageSrc,
  imageAlt = 'Website migration consultation',
  badgeText = '',
  title,
  description,
  subtitle = '',
  items = [],
  ctaLabel = '',
  ctaHref = '#migration-enquiry',
}: MigrationAuditProps) {
  return (
    <section className="bg-[#f3f4f6] py-8 md:py-10">
      <div className="section-container-80 mx-auto flex flex-col items-center gap-6 xl:flex-row xl:items-center xl:gap-12">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          className="aspect-[4/5] w-full max-w-[520px] flex-none rounded-[24px] object-cover xl:h-[540px] xl:w-[40%] xl:max-w-none"
          src={imageSrc || STRAPI_IMAGE_PLACEHOLDER}
          alt={imageAlt}
        />
        <div className="w-full xl:w-[60%]">
          <p className="section-pill">{badgeText}</p>
          <h2 className="section-heading mt-2 [&_em]:italic [&_em]:text-[#43a3ff]">{title}</h2>
          <p className="section-desc mt-2.5">{description}</p>
          <h3 className="mt-4 text-base font-medium text-[#04152d]">{subtitle}</h3>
          <ul className="mt-3 space-y-3">
            {items.map((item) => (
              <li
                key={item}
                className="flex items-center gap-2.5 rounded-xl bg-white px-4 py-2.5 text-sm font-medium text-[#04152d] md:text-base"
              >
                <svg
                  viewBox="0 0 26 26"
                  aria-hidden="true"
                  className="h-4 w-4 flex-none fill-none stroke-[#3a9bfa] stroke-[3]"
                >
                  <path d="M3 14l6 7L23 4" />
                </svg>
                {item}
              </li>
            ))}
          </ul>
          <WalstarButton
            href={ctaHref}
            className="mt-5"
            onClick={(e: MouseEvent<HTMLAnchorElement | HTMLButtonElement>) => {
              if (ctaHref.startsWith('#')) {
                e.preventDefault();
                const targetId = ctaHref.slice(1);
                document
                  .getElementById(targetId)
                  ?.scrollIntoView({ behavior: 'smooth' });
              }
            }}
          >
            {ctaLabel}
          </WalstarButton>
        </div>
      </div>
    </section>
  );
}

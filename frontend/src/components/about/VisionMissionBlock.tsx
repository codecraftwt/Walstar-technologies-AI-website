'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  cleanPill,
  renderMultilineText,
} from '@/components/common/SectionPrimitives';
import { WalstarButton } from '@/components/common/WalstarButton';
import type { VisionMissionSection } from '@/types/strapi';

export function VisionMissionBlock({ section }: { section: VisionMissionSection }) {
  const [hoveredCard, setHoveredCard] = useState<'v' | 'm' | null>(null);
  const rawPill = section.pill?.trim() || 'Our Purpose';
  const pillText = cleanPill(rawPill) || 'Our Purpose';

  const vmPrefix = section.headingPrefix?.trim() || 'Shaping the';
  const vmSerif = section.headingSerif?.trim() || 'future';
  const vmSuffix = (section.headingSuffix || '\ntogether').trim();

  const isVisionActive = hoveredCard === 'v';
  const isMissionActive = hoveredCard === 'm';
  const isAnyHovered = hoveredCard !== null;

  return (
    <section className="w-full py-10 md:py-14" id="vision-mission">
      <div className="section-container-80">
        <div className="mb-10 flex flex-col items-center text-center">
          <span className="section-pill">{pillText}</span>
          <h2 className="section-heading mt-2 text-center">
            <span className="block">
              <span>{vmPrefix} </span>
              {vmSerif ? <span className="section-heading-serif">{vmSerif}</span> : null}
            </span>
            {vmSuffix ? (
              <span className="block">
                <span>{vmSuffix}</span>
              </span>
            ) : null}
          </h2>
        </div>

        <div className="flex flex-col gap-6 md:flex-row">
          {/* Vision Card */}
          <div
            className={`relative flex min-h-[340px] flex-col items-start gap-4 overflow-hidden rounded-[24px] p-7 transition-all duration-500 ease-out md:p-10 ${
              isVisionActive
                ? 'w-full bg-[#001930] text-white shadow-lg md:w-[60%]'
                : isAnyHovered
                ? 'w-full border border-[#99CEFF] bg-[#DDEFFF] text-[#343434] md:w-[40%]'
                : 'w-full border border-[#99CEFF] bg-[#DDEFFF] text-[#343434] md:w-1/2'
            }`}
            onMouseEnter={() => setHoveredCard('v')}
            onMouseLeave={() => setHoveredCard(null)}
          >
            <div
              className={`pointer-events-none absolute -bottom-4 -right-4 transition-opacity duration-300 ${
                isVisionActive ? 'opacity-20' : 'opacity-0'
              }`}
              aria-hidden="true"
            >
              <Image
                src="/images/about/hover-blur-corner-art.png"
                alt=""
                width={280}
                height={270}
                className="h-44 w-44 object-contain"
              />
            </div>

            <div
              className={`relative flex h-12 w-12 items-center justify-center rounded-full shadow-sm ${
                isVisionActive ? 'bg-[#0B2E52]' : 'bg-white'
              }`}
              aria-hidden="true"
            >
              <Image
                src="/images/about/vision-icon-orange.png"
                alt="Our Vision"
                width={32}
                height={32}
                className={`h-7 w-7 object-contain transition-opacity duration-200 ${
                  isVisionActive ? 'opacity-0' : 'opacity-100'
                }`}
                priority
              />
              <Image
                src="/images/about/vision-icon-blue.png"
                alt="Our Vision"
                width={32}
                height={32}
                className={`absolute h-7 w-7 object-contain transition-opacity duration-200 ${
                  isVisionActive ? 'opacity-100' : 'opacity-0'
                }`}
                priority
              />
            </div>

            <h3
              className={`text-xl font-semibold md:text-2xl ${
                isVisionActive ? 'text-[#41A3FF]' : 'text-[#E96D01]'
              }`}
            >
              {section.visionTitle || 'Our Vision'}
            </h3>
            {section.visionDescription ? (
              <p
                className={`text-sm leading-relaxed md:text-base ${
                  isVisionActive ? 'text-white/85' : 'text-[#343434]'
                }`}
              >
                {renderMultilineText(section.visionDescription)}
              </p>
            ) : null}
            {isVisionActive && section.visionCtaLabel ? (
              <WalstarButton
                variant="blue"
                className="mt-2"
                href={section.visionCtaHref || '/contact'}
              >
                {section.visionCtaLabel.replace(/\s*[↗→?]\s*$/, '').trim()}
              </WalstarButton>
            ) : null}
          </div>

          {/* Mission Card */}
          <div
            className={`relative flex min-h-[340px] flex-col items-start gap-4 overflow-hidden rounded-[24px] p-7 transition-all duration-500 ease-out md:p-10 ${
              isMissionActive
                ? 'w-full bg-[#001930] text-white shadow-lg md:w-[60%]'
                : isAnyHovered
                ? 'w-full border border-[#99CEFF] bg-[#DDEFFF] text-[#343434] md:w-[40%]'
                : 'w-full border border-[#99CEFF] bg-[#DDEFFF] text-[#343434] md:w-1/2'
            }`}
            onMouseEnter={() => setHoveredCard('m')}
            onMouseLeave={() => setHoveredCard(null)}
          >
            <div
              className={`pointer-events-none absolute -bottom-4 -right-4 transition-opacity duration-300 ${
                isMissionActive ? 'opacity-20' : 'opacity-0'
              }`}
              aria-hidden="true"
            >
              <Image
                src="/images/about/hover-blur-corner-art.png"
                alt=""
                width={280}
                height={270}
                className="h-44 w-44 object-contain"
              />
            </div>

            <div
              className={`relative flex h-12 w-12 items-center justify-center rounded-full shadow-sm ${
                isMissionActive ? 'bg-[#0B2E52]' : 'bg-white'
              }`}
              aria-hidden="true"
            >
              <Image
                src="/images/about/mission-icon-orange.png"
                alt="Our Mission"
                width={32}
                height={32}
                className={`h-7 w-7 object-contain transition-opacity duration-200 ${
                  isMissionActive ? 'opacity-0' : 'opacity-100'
                }`}
                priority
              />
              <Image
                src="/images/about/mission-icon-blue.png"
                alt="Our Mission"
                width={32}
                height={32}
                className={`absolute h-7 w-7 object-contain transition-opacity duration-200 ${
                  isMissionActive ? 'opacity-100' : 'opacity-0'
                }`}
                priority
              />
            </div>

            <h3
              className={`text-xl font-semibold md:text-2xl ${
                isMissionActive ? 'text-[#41A3FF]' : 'text-[#F27D21]'
              }`}
            >
              {section.missionTitle || 'Our Mission'}
            </h3>
            {section.missionDescription ? (
              <p
                className={`text-sm leading-relaxed md:text-base ${
                  isMissionActive ? 'text-white/85' : 'text-[#343434]'
                }`}
              >
                {renderMultilineText(section.missionDescription)}
              </p>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}

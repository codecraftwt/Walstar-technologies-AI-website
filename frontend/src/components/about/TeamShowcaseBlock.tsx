'use client';

import { useState } from 'react';
import Image from 'next/image';
import {
  cleanPill,
  renderHeadingParts,
  renderMultilineText,
  resolveHeadingText,
} from '@/components/common/SectionPrimitives';
import { getStrapiMediaUrl, STRAPI_IMAGE_PLACEHOLDER } from '@/lib/strapi';
import type { TeamMemberItem, TeamShowcaseSection } from '@/types/strapi';

function normalizeLinkedinUrl(url?: string | null): string {
  if (!url) return '';
  const trimmed = url.trim();
  if (!trimmed || trimmed === '#' || trimmed.startsWith('#')) return '';
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  return `https://${trimmed}`;
}

const DEFAULT_EXECUTIVES: TeamMemberItem[] = [
  {
    name: 'Pratap Patil',
    role: 'CEO',
    linkedinUrl: 'https://www.linkedin.com/company/walstar-technologies-pvt-ltd/',
  },
  {
    name: 'Pramod Gaikwad',
    role: 'CTO',
    linkedinUrl: 'https://www.linkedin.com/company/walstar-technologies-pvt-ltd/',
  },
  {
    name: 'Megha Patil',
    role: 'Director',
    linkedinUrl: 'https://www.linkedin.com/company/walstar-technologies-pvt-ltd/',
  },
];

const DEFAULT_ADVISORY: TeamMemberItem[] = [
  {
    name: 'Vasant Manwadkar',
    role: 'Advisor',
    linkedinUrl: 'https://www.linkedin.com/company/walstar-technologies-pvt-ltd/',
  },
  {
    name: 'Strategic Advisor',
    role: 'Advisor',
    linkedinUrl: 'https://www.linkedin.com/company/walstar-technologies-pvt-ltd/',
  },
  {
    name: 'Technology Advisor',
    role: 'Advisor',
    linkedinUrl: 'https://www.linkedin.com/company/walstar-technologies-pvt-ltd/',
  },
];

const DEFAULT_SALES: TeamMemberItem[] = [
  {
    name: 'James Turner',
    role: 'Regional Sales\nManager (USA)',
    linkedinUrl: 'https://www.linkedin.com/company/walstar-technologies-pvt-ltd/',
  },
  {
    name: 'Sarah Jenkins',
    role: 'Regional Sales\nManager (UK)',
    linkedinUrl: 'https://www.linkedin.com/company/walstar-technologies-pvt-ltd/',
  },
  {
    name: 'Michael Chen',
    role: 'Regional Sales\nManager (APAC)',
    linkedinUrl: 'https://www.linkedin.com/company/walstar-technologies-pvt-ltd/',
  },
  {
    name: 'David Miller',
    role: 'Enterprise Sales\nManager (USA)',
    linkedinUrl: 'https://www.linkedin.com/company/walstar-technologies-pvt-ltd/',
  },
  {
    name: 'Emma Watson',
    role: 'Strategic Accounts\nDirector (Global)',
    linkedinUrl: 'https://www.linkedin.com/company/walstar-technologies-pvt-ltd/',
  },
  {
    name: 'Robert Taylor',
    role: 'Regional Accounts\nManager (USA)',
    linkedinUrl: 'https://www.linkedin.com/company/walstar-technologies-pvt-ltd/',
  },
  {
    name: 'Alexander White',
    role: 'Technology Sales\nConsultant (Global)',
    linkedinUrl: 'https://www.linkedin.com/company/walstar-technologies-pvt-ltd/',
  },
  {
    name: 'Sophia Clark',
    role: 'International Business\nDevelopment',
    linkedinUrl: 'https://www.linkedin.com/company/walstar-technologies-pvt-ltd/',
  },
];

function TeamMemberCard({
  member,
  variant,
  index = 0,
  isMobileActive,
  onMobileToggle,
}: {
  member: TeamMemberItem;
  variant: 'executive' | 'advisory' | 'sales' | 'avatar';
  index?: number;
  isMobileActive: boolean;
  onMobileToggle: () => void;
}) {
  const photoUrl = getStrapiMediaUrl(member.photo?.url) || STRAPI_IMAGE_PLACEHOLDER;
  const isExec = variant === 'executive';

  const fallbackList = isExec
    ? DEFAULT_EXECUTIVES
    : variant === 'sales'
    ? DEFAULT_SALES
    : DEFAULT_ADVISORY;
  const fallback = fallbackList[index % fallbackList.length];

  const displayName = member.name?.trim() || fallback.name;
  const trimmedRole = member.role?.trim();
  const isGenericRole = !trimmedRole || trimmedRole.toLowerCase() === 'executive';
  const displayRole = isGenericRole ? fallback.role : trimmedRole;
  const rawLinkedinHref = member.linkedinUrl?.trim() || fallback.linkedinUrl;
  const linkedinHref = normalizeLinkedinUrl(rawLinkedinHref);

  const linkedinIconUrl =
    getStrapiMediaUrl(member.linkedinIcon?.url) ||
    'https://strapicrm.walstartechnologies.com/uploads/linkdln_c190c36295.png';

  const cardInner = (
    <>
      {photoUrl ? (
        <Image
          src={photoUrl}
          alt={member.photo?.alternativeText || displayName || displayRole || 'Team member'}
          fill
          sizes="(max-width: 560px) 92vw, (max-width: 900px) 46vw, 24vw"
          className="object-cover transition-transform duration-300 group-hover:scale-105"
        />
      ) : null}

      <div
        className={`absolute right-3 bottom-3 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-[#001930] shadow-sm backdrop-blur-sm transition-opacity md:hidden ${
          isMobileActive ? 'opacity-0 pointer-events-none' : 'opacity-100'
        }`}
        aria-hidden="true"
      >
        <span className="text-sm font-semibold leading-none">+</span>
      </div>

      <div
        className={`absolute inset-x-3 bottom-3 flex items-center justify-between gap-2 rounded-xl bg-white/95 px-3.5 py-2.5 shadow-sm backdrop-blur-sm transition-all duration-300 ${
          isMobileActive
            ? 'translate-y-0 opacity-100'
            : 'translate-y-2 opacity-0 pointer-events-none md:pointer-events-auto'
        } md:group-hover:translate-y-0 md:group-hover:opacity-100 md:group-focus-visible:translate-y-0 md:group-focus-visible:opacity-100`}
      >
        <div className="flex min-w-0 flex-col">
          <span className="truncate text-sm font-bold text-[#001930]">{displayName}</span>
          {displayRole ? (
            <span className="text-xs leading-snug text-[#5c6473]">
              {renderMultilineText(displayRole)}
            </span>
          ) : null}
        </div>
        {linkedinHref ? (
          <span
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#364e9c]/10 transition-colors group-hover:bg-[#364e9c]/15"
            aria-hidden="true"
          >
            <img
              src={linkedinIconUrl}
              alt=""
              className="h-4 w-4 object-contain"
            />
          </span>
        ) : null}
      </div>
    </>
  );

  const sharedCardClass = `group relative block overflow-hidden rounded-2xl bg-[#f1f3f6] ${
    isExec ? 'aspect-[3/4]' : 'aspect-[4/5]'
  }`;

  const handleMobileTap = (e: React.MouseEvent) => {
    if (typeof window !== 'undefined' && window.innerWidth < 768) {
      if (!isMobileActive) {
        e.preventDefault();
        onMobileToggle();
      }
    }
  };

  if (linkedinHref) {
    return (
      <a
        href={linkedinHref}
        target="_blank"
        rel="noopener noreferrer"
        className={sharedCardClass}
        aria-label={`${displayName || 'Team member'} LinkedIn profile`}
        onClick={(e) => {
          handleMobileTap(e);
          e.currentTarget.blur();
        }}
      >
        {cardInner}
      </a>
    );
  }

  return (
    <div
      className={sharedCardClass}
      role={photoUrl ? undefined : 'img'}
      aria-label={photoUrl ? undefined : displayName || displayRole || 'Team member'}
      tabIndex={0}
      onClick={handleMobileTap}
    >
      {cardInner}
    </div>
  );
}

function formatExecutiveQuote(quote?: string | null): string | null | undefined {
  if (!quote) return quote;
  const trimmed = quote.trim();
  if (
    trimmed.toLowerCase().includes('quality is not') &&
    trimmed.toLowerCase().includes('foundation')
  ) {
    return '“Quality Is Not\nOptional. It Is Our\nFoundation.”';
  }
  return quote;
}

export function TeamShowcaseBlock({ section }: { section: TeamShowcaseSection }) {
  const [activeMobileKey, setActiveMobileKey] = useState<string | null>(null);
  const toggleMobileKey = (key: string) =>
    setActiveMobileKey((prev) => (prev === key ? null : key));
  const executives = section.executives ?? [];
  const advisoryMembers = section.advisoryMembers ?? [];
  const salesMembers = section.salesMembers ?? [];
  const rawPill = section.pill?.trim() || 'Our Leadership';
  const pillText = cleanPill(rawPill) || 'Our Leadership';

  const teamPrefix = resolveHeadingText(
    section.headingPrefix,
    'We do things that\n'
  );
  const teamSerif = resolveHeadingText(section.headingSerif, 'matter');
  const teamSuffix = resolveHeadingText(section.headingSuffix);

  return (
    <section className="w-full bg-[#DDEFFF] py-10 md:py-14" id="leadership">
      <div className="section-container-80">
        <div className="mb-10 flex flex-col items-center text-center">
          <span className="section-pill">{pillText}</span>
          <h2 className="section-heading mt-2 text-center">
            {renderHeadingParts(teamPrefix, teamSerif, teamSuffix)}
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <div className="flex flex-col justify-between rounded-2xl bg-[#001930] p-6 text-white shadow-sm">
            <div>
              <h5 className="inline-block border-b-2 border-[#E96D01] pb-2 text-xs font-semibold uppercase tracking-wider text-white/80">
                {section.executiveLabel || 'Executive Team'}
              </h5>
              <b className="mt-4 block" aria-hidden="true">
                <img
                  src={
                    getStrapiMediaUrl(section.quoteIcon?.url) ||
                    'https://strapicrm.walstartechnologies.com/uploads/inverted_comma_7f74331cba.png'
                  }
                  alt=""
                  className="h-7 w-9 object-contain"
                />
              </b>
              {section.executiveQuote ? (
                <em className="mt-4 block font-serif text-xl font-normal not-italic leading-snug text-white md:text-2xl">
                  {renderMultilineText(formatExecutiveQuote(section.executiveQuote))}
                </em>
              ) : null}
            </div>
            {section.executiveQuoteAuthor ? (
              <h1 className="mt-6 block text-base font-medium text-[#E96D01]">
                {section.executiveQuoteAuthor}
              </h1>
            ) : null}
          </div>

          {executives.map((member, idx) => {
            const cardKey = `exec-${member.id ?? idx}`;
            return (
              <TeamMemberCard
                key={cardKey}
                member={member}
                variant="executive"
                index={idx}
                isMobileActive={activeMobileKey === cardKey}
                onMobileToggle={() => toggleMobileKey(cardKey)}
              />
            );
          })}
        </div>

        {advisoryMembers.length > 0 ? (
          <div className="mt-12">
            {section.advisoryTitle ? (
              <h3 className="mb-5 inline-block text-left text-xl font-semibold text-[#20232a] md:text-2xl border-b-2 border-[#E96D01] pb-2">
                {section.advisoryTitle}
              </h3>
            ) : null}
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {advisoryMembers.map((member, idx) => {
                const cardKey = `adv-${member.id ?? idx}`;
                return (
                  <TeamMemberCard
                    key={cardKey}
                    member={member}
                    variant="advisory"
                    index={idx}
                    isMobileActive={activeMobileKey === cardKey}
                    onMobileToggle={() => toggleMobileKey(cardKey)}
                  />
                );
              })}
            </div>
          </div>
        ) : null}

        {salesMembers.length > 0 ? (
          <div className="mt-12">
            {section.salesTitle ? (
              <h3 className="mb-5 inline-block text-left text-xl font-semibold text-[#20232a] md:text-2xl border-b-2 border-[#E96D01] pb-2">
                {section.salesTitle}
              </h3>
            ) : null}
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {salesMembers.map((member, idx) => {
                const cardKey = `sales-${member.id ?? idx}`;
                return (
                  <TeamMemberCard
                    key={cardKey}
                    member={member}
                    variant="sales"
                    index={idx}
                    isMobileActive={activeMobileKey === cardKey}
                    onMobileToggle={() => toggleMobileKey(cardKey)}
                  />
                );
              })}
            </div>
          </div>
        ) : null}
      </div>
    </section>
  );
}

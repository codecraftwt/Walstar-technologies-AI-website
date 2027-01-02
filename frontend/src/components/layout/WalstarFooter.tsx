'use client';

import { Fragment } from 'react';
import Image from 'next/image';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ConsultationForm } from '@/components/contact/ConsultationForm';
import { WalstarButton } from '@/components/common/WalstarButton';
import {
  BrandWordmark,
  SocialIconContent,
} from '@/components/common/WalstarBranding';
import { renderMultilineText } from '@/components/common/SectionPrimitives';
import { resolveCmsRoute } from '@/lib/cms-routes';
import { DEFAULT_FOOTER, DEFAULT_SITE_SETTING } from '@/lib/default-landing';
import { getStrapiMediaUrl } from '@/lib/strapi';
import type {
  CtaBandSection,
  FooterColumn,
  FooterData,
  SiteSetting,
  StrapiMedia,
} from '@/types/strapi';

export function WalstarCtaBand({
  section,
  inline = false,
  onActionClick,
}: {
  section: CtaBandSection;
  inline?: boolean;
  onActionClick?: () => void;
}) {
  return (
    <section
      className={`section-container-80 relative z-10 rounded-2xl border border-[#A6D4FF] bg-[#DDEFFF] text-[#11142d] shadow-lg ${
        inline ? 'my-8' : '-mb-10 md:-mb-12'
      }`}
      aria-label="Call to action"
    >
      <div className="flex flex-col items-start justify-between gap-6 px-6 py-7 md:flex-row md:items-center md:px-10 md:py-8">
        <div>
          <h3 className="text-xl font-medium leading-snug text-[#11142d] md:text-2xl">
            {renderMultilineText(section.heading)}
          </h3>
          {section.subheading ? (
            <p className="mt-2 text-xs leading-relaxed text-[#4f5872] md:text-sm">
              {renderMultilineText(section.subheading)}
            </p>
          ) : null}
        </div>
        {section.buttonLabel ? (
          <div className="shrink-0">
            {onActionClick ? (
              <WalstarButton
                type="button"
                variant="orange"
                onClick={onActionClick}
              >
                {section.buttonLabel}
              </WalstarButton>
            ) : (
              <WalstarButton
                variant="orange"
                href={section.buttonHref || '#footer-consultation'}
              >
                {section.buttonLabel}
              </WalstarButton>
            )}
          </div>
        ) : null}
      </div>
    </section>
  );
}

function WalstarOrigamiBadgeStar() {
  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="fabout-origami-star"
    >
      <polygon points="10,4 20,16 10,26" fill="#F4691F" />
      <polygon points="20,16 30,12 21,21" fill="#FF8A48" />
      <polygon points="21,21 28,30 19,26" fill="#F4691F" />
    </svg>
  );
}

function formatAboutText(text?: string | null) {
  if (!text) return null;
  if (text.includes('\n')) {
    const lines = text.split('\n');
    return lines.map((line, idx) => (
      <Fragment key={idx}>
        {line}
        {idx < lines.length - 1 ? <br className="fabout-br" /> : null}
      </Fragment>
    ));
  }
  if (text.includes('secure, scalable')) {
    const [part1, part2] = text.split('secure, scalable');
    return (
      <Fragment>
        {part1}secure,
        <br className="fabout-br" />
        scalable{part2}
      </Fragment>
    );
  }
  return text;
}

function buildFallbackLinkColumns(siteSetting?: SiteSetting): FooterColumn[] {
  const source = siteSetting ?? DEFAULT_SITE_SETTING;
  return [
    {
      title: null,
      links: source.footerPrimaryLinks.map((link) => ({
        label: link.label,
        route: link.href,
      })),
    },
    {
      title: null,
      links: source.footerSecondaryLinks.map((link) => ({
        label: link.label,
        route: link.href,
      })),
    },
  ];
}

export type AboutLogoProp =
  | StrapiMedia
  | { url?: string | null; src?: string; alternativeText?: string | null }
  | { src: string; width?: number; height?: number }
  | string
  | null;

const DEFAULT_ABOUT_LOGO_URL = '/images/about/walstar-origami.gif';

function resolveAboutLogoUrl(
  input: AboutLogoProp | undefined | null
): string | null {
  if (!input) return null;
  if (typeof input === 'string') {
    return getStrapiMediaUrl(input);
  }
  if (typeof input === 'object') {
    if ('src' in input && typeof input.src === 'string') {
      return input.src;
    }
    if ('url' in input && typeof input.url === 'string') {
      return getStrapiMediaUrl(input.url);
    }
  }
  return null;
}

export function WalstarFooter({
  footer,
  siteSetting,
  trailingCta,
  aboutLogo,
  onCtaClick,
}: {
  footer?: FooterData | null;
  siteSetting?: SiteSetting;
  source?: 'strapi' | 'fallback';
  trailingCta?: CtaBandSection | null;
  aboutLogo?: AboutLogoProp;
  onCtaClick?: () => void;
}) {
  const pathname = usePathname();
  const fallbackSetting = siteSetting ?? DEFAULT_SITE_SETTING;
  const resolved = {
    logoImage: footer?.logoImage ?? null,
    logoAccentText:
      footer?.logoAccentText || fallbackSetting.footerLogoAccentText,
    aboutText: footer?.aboutText || fallbackSetting.footerAbout,
    aboutLogo:
      aboutLogo ??
      footer?.aboutLogo ??
      fallbackSetting.footerAboutLogo ??
      DEFAULT_ABOUT_LOGO_URL,
    consultationShow: footer?.consultationShow ?? true,
    consultationTitle:
      footer?.consultationTitle || fallbackSetting.footerNewsletterTitle,
    consultationSubtitle:
      footer?.consultationSubtitle || fallbackSetting.footerNewsletterSubtitle,
    consultationButtonLabel:
      footer?.consultationButtonLabel ||
      fallbackSetting.footerNewsletterButtonLabel,
    headlinePrefix:
      footer?.headlinePrefix || fallbackSetting.footerBigPrefix,
    headlineSerif: footer?.headlineSerif || fallbackSetting.footerBigSerif,
    headlineSuffix:
      footer?.headlineSuffix || fallbackSetting.footerBigSuffix,
    ctaLabel: footer?.ctaLabel || fallbackSetting.footerCtaLabel,
    ctaRoute: footer?.ctaRoute || fallbackSetting.footerCtaHref,
    ctaOpenInNewTab: footer?.ctaOpenInNewTab ?? false,
    linkColumns: footer?.linkColumns?.length
      ? footer.linkColumns
      : siteSetting
        ? buildFallbackLinkColumns(siteSetting)
        : DEFAULT_FOOTER.linkColumns ?? [],
    officeAddress: footer?.officeAddress || fallbackSetting.officeAddress,
    officePhones: footer?.officePhones || fallbackSetting.officePhones,
    contactEmail: footer?.contactEmail || fallbackSetting.contactEmail,
    socialLinks: footer?.socialLinks?.length
      ? footer.socialLinks
      : fallbackSetting.socialLinks,
    copyrightText: footer?.copyrightText || fallbackSetting.copyrightText,
  };

  const logoUrl = getStrapiMediaUrl(resolved.logoImage?.url);
  const aboutLogoUrl = resolveAboutLogoUrl(resolved.aboutLogo);

  const showCtaBand = footer?.ctaBandShow ?? true;
  const resolvedCtaBand: CtaBandSection | null = showCtaBand
    ? {
        __component: 'sections.cta-band',
        heading:
          footer?.ctaBandHeading ||
          'For Instant Support, Please Contact Us',
        subheading:
          footer?.ctaBandSubheading ||
          'Have a project in mind?',
        buttonLabel:
          footer?.ctaBandButtonLabel ||
          'Connect With Us ↗',
        buttonHref:
          footer?.ctaBandButtonHref ||
          '/contact',
      }
    : null;

  return (
    <div className="mt-6 md:mt-10" id="cta">
      {resolvedCtaBand ? (
        <WalstarCtaBand section={resolvedCtaBand} onActionClick={onCtaClick} />
      ) : null}

      <div className="end" style={{ marginTop: 0 }}>
        <footer
        className={`${
          resolvedCtaBand
            ? 'walstar-footer'
            : 'walstar-footer walstar-footer--standalone'
        } max-md:!-mt-[96px] max-md:!px-[clamp(16px,4.5vw,20px)] max-md:!pt-[110px] max-md:!pb-[24px]`}
      >
        <div className="f1">
          <div className="f1-top">
            {logoUrl ? (
              <Link href="/" className="walstar-brand-link">
                <Image
                  src={logoUrl}
                  alt={
                    resolved.logoImage?.alternativeText || 'Walstar Technologies'
                  }
                  width={207}
                  height={71}
                  className="walstar-footer-logo-img"
                />
              </Link>
            ) : (
              <BrandWordmark subtext={resolved.logoAccentText} />
            )}
          </div>

          <div className="f1-row">
            <div className="fabout">
              <span
                className={
                  aboutLogoUrl
                    ? 'fabout-badge fabout-badge--img'
                    : 'fabout-badge'
                }
                aria-hidden={!aboutLogoUrl}
              >
                {aboutLogoUrl ? (
                  <img
                    src={aboutLogoUrl}
                    alt={
                      typeof resolved.aboutLogo === 'object' &&
                      resolved.aboutLogo &&
                      'alternativeText' in resolved.aboutLogo &&
                      resolved.aboutLogo.alternativeText
                        ? resolved.aboutLogo.alternativeText
                        : 'About Walstar'
                    }
                    width={32}
                    height={32}
                    className="fabout-badge-img"
                    style={{
                      display: 'block',
                      width: 32,
                      height: 32,
                      objectFit: 'contain',
                    }}
                  />
                ) : (
                  <WalstarOrigamiBadgeStar />
                )}
              </span>
              <span className="fabout-text">
                {formatAboutText(resolved.aboutText)}
              </span>
            </div>

            {resolved.consultationShow ? (
              <ConsultationForm
                title={resolved.consultationTitle}
                subtitle={resolved.consultationSubtitle}
                buttonLabel={resolved.consultationButtonLabel}
              />
            ) : null}
          </div>
        </div>

        <div className="f2">
          <div className="f2-lead flex h-full items-center justify-center self-center">
            <div className="flex flex-wrap items-center justify-center gap-6">
              {footer?.certificateImages && footer.certificateImages.length > 0 ? (
                footer.certificateImages.map((cert, idx) => {
                  const certUrl = getStrapiMediaUrl(cert.url);
                  if (!certUrl) return null;
                  return (
                    <img
                      key={cert.id ?? idx}
                      src={certUrl}
                      alt={cert.alternativeText || `Certification ${idx + 1}`}
                      className="h-28 w-28 rounded-full object-contain"
                    />
                  );
                })
              ) : (
                <>
                  {/* Placeholder ISO Certification Badges - replace with Strapi media when uploaded */}
                  <div className="flex h-28 w-28 flex-col items-center justify-center rounded-full border-2 border-white/30 bg-white/5 p-3 text-center shadow-inner">
                    <span className="text-[9px] font-semibold uppercase tracking-[0.12em] text-white/75">
                      Certified Company
                    </span>
                    <span className="mt-1 text-xl font-bold leading-none text-white">ISO</span>
                    <span className="mt-1 text-[10px] font-medium text-[#41A3FF]">27001:2022</span>
                  </div>

                  <div className="flex h-28 w-28 flex-col items-center justify-center rounded-full border-2 border-white/30 bg-white/5 p-3 text-center shadow-inner">
                    <span className="text-[9px] font-semibold uppercase tracking-[0.12em] text-white/75">
                      Certified Company
                    </span>
                    <span className="mt-1 text-xl font-bold leading-none text-white">ISO</span>
                    <span className="mt-1 text-[10px] font-medium text-[#41A3FF]">9001:2015</span>
                  </div>
                </>
              )}
            </div>
          </div>

          <div className="f2-links">
            {resolved.linkColumns.map((column, colIdx) => {
              const rawTitle = column.title?.trim();
              const isFilteredTitle =
                !rawTitle ||
                rawTitle.toLowerCase() === 'company' ||
                rawTitle.toLowerCase() === 'explore';
              const columnTitle = isFilteredTitle ? null : rawTitle;

              return (
                <div
                  className="fl-col"
                  key={`${column.id ?? colIdx}`}
                >
                  {columnTitle ? (
                    <h4 className="fl-title">{columnTitle}</h4>
                  ) : null}
                  <ul className="fl">
                    {(column.links ?? []).map((link, linkIdx) => {
                      const href = resolveCmsRoute(link.route, link.page);
                      return (
                        <li key={`${link.label}-${href}-${link.id ?? linkIdx}`} className="fl-item">
                          <Link
                            href={href}
                            target={link.openInNewTab ? '_blank' : undefined}
                            rel={
                              link.openInNewTab ? 'noopener noreferrer' : undefined
                            }
                            onClick={() => {
                              if (!link.openInNewTab && pathname === href.split('#')[0] && !href.includes('#')) {
                                window.scrollTo({ top: 0, behavior: 'smooth' });
                              }
                            }}
                          >
                            {link.label}
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              );
            })}
          </div>

          <div className="fc">
            <div>
              <span className="fc-icon" aria-hidden="true">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 21s-7-5.7-7-11a7 7 0 1 1 14 0c0 5.3-7 11-7 11Z" />
                  <circle cx="12" cy="10" r="2.5" />
                </svg>
              </span>
              <span className="fc-address">{resolved.officeAddress}</span>
            </div>
            <div>
              <span className="fc-icon" aria-hidden="true">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92Z" />
                </svg>
              </span>
              <div className="flex flex-col gap-1 text-[13px]">
                {(() => {
                  const f = footer as {
                    phoneLabel1?: string | null;
                    phone1Primary?: string | null;
                    phone1Secondary?: string | null;
                    phoneLabel2?: string | null;
                    phone2Primary?: string | null;
                    phone2Secondary?: string | null;
                  } | null;
                  const rows = [
                    {
                      label: f?.phoneLabel1?.trim() || 'Sales :',
                      nums: [
                        f?.phone1Primary !== undefined ? f.phone1Primary?.trim() : '+91 96657 84568',
                        f?.phone1Secondary !== undefined ? f.phone1Secondary?.trim() : '+1 617 610 9184',
                      ].filter((n): n is string => Boolean(n)),
                    },
                    {
                      label: f?.phoneLabel2?.trim() || 'HR :',
                      nums: [
                        f?.phone2Primary !== undefined ? f.phone2Primary?.trim() : '+91 77750 32331',
                        f?.phone2Secondary?.trim() || '',
                      ].filter((n): n is string => Boolean(n)),
                    },
                  ].filter((row) => row.nums.length > 0);

                  return rows.map((row, rIdx) => (
                    <div key={`${row.label}-${rIdx}`} className="flex items-center gap-1.5 whitespace-nowrap">
                      <span className="inline-block w-11 text-right font-semibold text-white">
                        {row.label}
                      </span>
                      {row.nums.map((num, nIdx) => (
                        <span key={`${num}-${nIdx}`} className="flex items-center gap-1.5">
                          {nIdx > 0 ? <span className="text-white/40">|</span> : null}
                          <a href={`tel:${num.replace(/[^\d+]/g, '')}`} className="hover:text-white">
                            {num}
                          </a>
                        </span>
                      ))}
                    </div>
                  ));
                })()}
              </div>
            </div>

            <div>
              <span className="fc-icon" aria-hidden="true">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <rect width="20" height="16" x="2" y="4" rx="2" />
                  <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                </svg>
              </span>
              <div className="flex flex-col gap-1 text-[13px]">
                <a href="mailto:sales@walstartechnologies.com" className="whitespace-nowrap hover:text-white">
                  sales@walstartechnologies.com
                </a>
                <a href="mailto:career@walstartechnologies.com" className="whitespace-nowrap hover:text-white">
                  career@walstartechnologies.com
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="copy">
          <span className="copy-text">
            {(resolved.copyrightText || '').replace(/\b20\d{2}\b/, String(new Date().getFullYear()))}
          </span>
          <div className="copy-right">
            <span className="flex items-center gap-2" aria-label="Social links">
              {resolved.socialLinks.map((social) => {
                const openNewTab =
                  social.openInNewTab && social.href.startsWith('http');
                return (
                  <a
                    key={`${social.platform}-${social.href}`}
                    href={social.href}
                    aria-label={social.platform}
                    title={social.platform}
                    className={
                      'grid h-5 w-5 place-items-center rounded-[5px] bg-transparent transition-colors overflow-hidden [&_svg]:text-current [&_svg]:fill-current'
                    }
                    target={openNewTab ? '_blank' : undefined}
                    rel={openNewTab ? 'noopener noreferrer' : undefined}
                  >
                    <SocialIconContent social={social} />
                  </a>
                );
              })}
            </span>
          </div>
        </div>
      </footer>
      </div>
    </div>
  );
}

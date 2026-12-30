import { cleanPill, renderHeadingParts, renderMultilineText } from '@/components/common/SectionPrimitives';
import { WalstarButton } from '@/components/common/WalstarButton';
import { WalstarHeaderNav } from '@/components/common/WalstarBranding';
import { HeroBackgroundVideo } from '@/components/home/HeroBackgroundVideo';
import { getStrapiMediaUrl, STRAPI_IMAGE_PLACEHOLDER } from '@/lib/strapi';
import type { HeroSection, NavbarData, ProductItem, SiteSetting, ServiceItem } from '@/types/strapi';

function isVideoAsset(url?: string | null, mime?: string | null) {
  if (mime?.toLowerCase().startsWith('video/')) return true;
  return Boolean(url && /\.(mp4|webm|ogg|m4v|mov)(?:[?#].*)?$/i.test(url));
}

function resolveHeroVideoUrl(rawUrl?: string | null): string | null {
  const trimmed = rawUrl?.trim();
  if (!trimmed) return null;
  if (trimmed.startsWith('/') && !trimmed.startsWith('/uploads/')) {
    return trimmed;
  }
  return getStrapiMediaUrl(trimmed);
}

function formatHeroHeadingPrefix(prefix?: string | null): string | null | undefined {
  if (!prefix) return prefix;
  const trimmed = prefix.trim();
  if (trimmed === 'Transform Your Business With') {
    return 'Transform Your Business\nWith';
  }
  if (trimmed === 'Custom Software Built') {
    return 'Custom Software Built\n';
  }
  return prefix;
}

function formatHeroDescription(desc?: string | null): string | null | undefined {
  if (!desc) return desc;
  if (!desc.includes('\n') && desc.includes('work smarter') && desc.includes('scale with confidence')) {
    return desc
      .replace(/(modern software)\s+(engineering)/i, '$1\n$2')
      .replace(/(faster, and)\s+(scale)/i, '$1\n$2');
  }
  return desc;
}

export function HeroBlock({
  section,
  navbar,
  siteSetting,
  includeNavbar,
  currentPath,
  pageType,
  services,
  products,
}: {
  section: HeroSection;
  navbar?: NavbarData | null;
  siteSetting: SiteSetting;
  includeNavbar: boolean;
  currentPath?: string;
  pageType?: string;
  services?: ServiceItem[];
  products?: ProductItem[];
}) {
  const bgImageIsVideo = isVideoAsset(section.backgroundImage?.url, section.backgroundImage?.mime);
  const bgImageUrl = bgImageIsVideo ? null : getStrapiMediaUrl(section.backgroundImage?.url);
  const videoUrl =
    resolveHeroVideoUrl(section.backgroundVideo?.url) ||
    resolveHeroVideoUrl(section.backgroundVideoUrl) ||
    (bgImageIsVideo ? resolveHeroVideoUrl(section.backgroundImage?.url) : null);
  const isCompact = section.variant === 'compact';
  const isContactPage = pageType === 'contact';
  const isAboutPage = pageType === 'about';
  const isServicePage =
    pageType === 'service' ||
    Boolean(currentPath?.startsWith('/service')) ||
    currentPath === '/custom-software-development';
  const isCaseStudiesPage = pageType === 'case-studies';
  // Contact, about, service, and case-studies pages share the same compact-hero banner treatment
  const isContactLikePage = isContactPage || isAboutPage || isServicePage || isCaseStudiesPage;
  const HeroWrapper = includeNavbar ? 'header' : 'section';
  const wrapperClass = includeNavbar
    ? [
        'hero-box',
        isCompact ? 'hero-box--compact section-container-90' : '',
        isContactLikePage && isCompact ? 'hero-box--contact' : '',
      ]
        .filter(Boolean)
        .join(' ')
    : 'subpage-header';

  const rawHeroChip =
    section.chip?.trim() ||
    (isServicePage ? 'Services' : isAboutPage ? 'About Walstar Technologies' : isContactPage ? 'Contact Walstar' : null);
  const heroChip = rawHeroChip ? cleanPill(rawHeroChip) : null;

  const heroHeadlinePrefix = section.headlinePrefix
    ? formatHeroHeadingPrefix(section.headlinePrefix)
    : null;
  const heroHeadlineSerif = section.headlineSerif ?? null;
  const heroHeadlineSuffix = section.headlineSuffix
    ? isContactLikePage && isCompact && section.headlineSuffix && !section.headlineSuffix.includes('\n')
      ? `\n${section.headlineSuffix}`
      : section.headlineSuffix
    : null;

  return (
    <HeroWrapper className={wrapperClass}>
      {videoUrl ? (
        <div className="hero-bg-media">
          <HeroBackgroundVideo src={videoUrl} poster={bgImageUrl} />
          <div className="hero-bg-scrim hero-bg-scrim--contact" aria-hidden="true" />
        </div>
      ) : (
        <div className="hero-bg-media" aria-hidden="true">
          {/* Plain img so Figma multiply/offset styles are not overridden by next/image fill */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={
              bgImageUrl ||
              (currentPath === '/services'
                ? '/images/contact-hero-building.jpg'
                : STRAPI_IMAGE_PLACEHOLDER)
            }
            alt={section.backgroundImage?.alternativeText || ''}
            className="hero-bg-photo"
          />
          <div className="hero-bg-scrim hero-bg-scrim--contact" />
        </div>
      )}
      {includeNavbar ? (
        <WalstarHeaderNav
          navbar={navbar}
          siteSetting={siteSetting}
          currentPath={currentPath}
          services={services} products={products}
        />
      ) : null}
      <div
        className={
          isCompact
            ? isContactLikePage
              ? 'hero hero--compact hero--contact'
              : 'hero hero--compact'
            : 'hero'
        }
      >
        {heroChip ? <span className="chip">{heroChip}</span> : null}
        <h1 className="hero-heading">
          {renderHeadingParts(
            heroHeadlinePrefix,
            heroHeadlineSerif,
            heroHeadlineSuffix
          )}
        </h1>
        {section.description ? (
          <p className="hero-description">{renderMultilineText(formatHeroDescription(section.description))}</p>
        ) : null}
        {!isCompact && !isContactLikePage && (section.primaryCtaLabel || section.secondaryCtaLabel) ? (
          <div className="cta flex !w-full !max-w-none flex-col items-center justify-center gap-3 sm:!w-auto sm:flex-row">
            {section.primaryCtaLabel ? (
              <WalstarButton
                variant="blue"
                className="hero-btn-primary !w-full !max-w-none justify-center sm:!w-auto sm:min-w-[230px]"
                href={section.primaryCtaHref || '#cap'}
              >
                {section.primaryCtaLabel}
              </WalstarButton>
            ) : null}
            {section.secondaryCtaLabel ? (
              <WalstarButton
                variant="orange"
                className="!bg-[#E96D01] !text-white hover:!bg-[#d16100] !w-full !max-w-none justify-center sm:!w-auto sm:min-w-[230px]"
                href={section.secondaryCtaHref || '#case'}
              >
                {section.secondaryCtaLabel}
              </WalstarButton>
            ) : null}
          </div>
        ) : null}
      </div>
    </HeroWrapper>
  );
}

import {
  cleanPill,
  renderHeadingParts,
  renderTextWithBreaks,
} from '@/components/common/SectionPrimitives';
import { WalstarButton } from '@/components/common/WalstarButton';
import { renderNamedSvgIcon } from '@/components/services/ServiceIcons';
import { DEFAULT_PRODUCTS } from '@/lib/default-landing';
import { getStrapiMediaUrl } from '@/lib/strapi';
import type { ProductItem } from '@/types/strapi';

export function ProductGrid({
  products,
  pill = 'PRODUCTS',
  headingPrefix = 'Explore Our ',
  headingSerif = 'Digital Products',
  description = 'Discover innovative digital solutions designed to help businesses streamline operations, improve efficiency, and accelerate growth with Walstar Technologies.',
}: {
  products?: ProductItem[];
  pill?: string;
  headingPrefix?: string;
  headingSerif?: string;
  description?: string;
}) {
  const items = products && products.length > 0 ? products : DEFAULT_PRODUCTS;

  return (
    <section className="w-full bg-[#f5f6f8] py-10 sm:py-14">
      <div className="section-container-80">
        <header className="mb-10 flex flex-col items-center text-center">
          <span className="section-pill">{cleanPill(pill) || 'PRODUCTS'}</span>
          <h2 className="section-heading mt-2 text-center">
            {renderHeadingParts(headingPrefix, headingSerif)}
          </h2>
          {description ? (
            <p className="section-description mt-2 max-w-[680px] text-center">
              {renderTextWithBreaks(description)}
            </p>
          ) : null}
        </header>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {items.map((product, idx) => {
            const bgImageUrl = getStrapiMediaUrl(product.image?.url);
            const iconImageUrl = getStrapiMediaUrl(product.iconImage?.url);
            const href =
              product.slug === 'nri-circle'
                ? '/products/nri-circle'
                : product.ctaUrl?.trim() || '#';
            const isExternal = /^https?:\/\//i.test(href);
            const titleText = product.tagline
              ? `${product.name} – ${product.tagline}`
              : product.name;

            return (
              <article
                key={`${product.slug}-${product.id ?? idx}`}
                className="group relative flex min-h-[260px] flex-col items-start overflow-hidden rounded-[22px] bg-[#edf6ff] p-7 shadow-[0_8px_24px_rgba(0,25,48,0.04)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_36px_rgba(0,25,48,0.14)] sm:p-8"
              >
                <div
                  className="pointer-events-none absolute inset-0 scale-105 bg-cover bg-center opacity-0 transition-[opacity,transform] duration-[450ms] ease-out group-focus-within:scale-100 group-focus-within:opacity-100 group-hover:scale-100 group-hover:opacity-100 motion-reduce:transform-none motion-reduce:transition-none"
                  style={{
                    backgroundImage: bgImageUrl
                      ? `linear-gradient(180deg, rgba(0, 26, 51, 0.55), rgba(0, 26, 51, 0.88)), url('${bgImageUrl}')`
                      : 'linear-gradient(180deg, rgba(0, 26, 51, 0.55), rgba(0, 26, 51, 0.88)), radial-gradient(circle at 80% 28%, rgba(59, 158, 255, 0.38), transparent 46%), linear-gradient(135deg, #0b2b52, #001a33)',
                  }}
                  aria-hidden="true"
                />

                <div
                  className="relative z-10 grid h-12 w-12 shrink-0 place-items-center rounded-full bg-[#001a33] text-white transition-colors duration-400 group-focus-within:bg-white group-focus-within:text-[#001a33] group-hover:bg-white group-hover:text-[#001a33] motion-reduce:transition-none [&>svg]:h-6 [&>svg]:w-6"
                  aria-hidden="true"
                >
                  {iconImageUrl ? (
                    <img
                      src={iconImageUrl}
                      alt=""
                      className="h-6 w-6 object-contain brightness-0 invert group-focus-within:brightness-100 group-focus-within:invert-0 group-hover:brightness-100 group-hover:invert-0"
                    />
                  ) : (
                    renderNamedSvgIcon(undefined, idx, product.name)
                  )}
                </div>

                <h3 className="relative z-10 mt-[22px] mb-[10px] font-[var(--font-body)] text-[19px] font-medium leading-[1.35] text-[#0b1d36] transition-colors duration-400 group-focus-within:text-white group-hover:text-white motion-reduce:transition-none sm:text-[21px]">
                  {titleText}
                </h3>

                {product.description ? (
                  <p className="relative z-10 m-0 font-[var(--font-body)] text-[13px] leading-[21px] text-[#5d6478] transition-colors duration-400 group-focus-within:text-white group-hover:text-white motion-reduce:transition-none">
                    {renderTextWithBreaks(product.description)}
                  </p>
                ) : null}

                <WalstarButton
                  variant="orange"
                  href={href}
                  target={isExternal ? '_blank' : undefined}
                  rel={isExternal ? 'noopener noreferrer' : undefined}
                  arrowWidth={16}
                  arrowHeight={16}
                  arrowStrokeWidth={1.6}
                  className="!static relative z-10 mt-[18px] !min-h-0 !min-w-0 self-start !px-[18px] !py-3 !text-[13px] !font-medium !text-white after:absolute after:inset-0 after:rounded-[inherit] after:content-[''] sm:!px-[22px] sm:!py-[14px] sm:!text-[14px] [&_.walstar-btn-label]:!text-[13px] [&_.walstar-btn-label]:!font-medium [&_.walstar-btn-label]:!text-white sm:[&_.walstar-btn-label]:!text-[14px] group-focus-within:[&_.walstar-btn-arrow]:![transform:rotate(0deg)_translateX(3px)] group-hover:[&_.walstar-btn-arrow]:![transform:rotate(0deg)_translateX(3px)] motion-reduce:[&_.walstar-btn-arrow]:!transition-none"
                >
                  {product.ctaLabel?.trim() || 'Read more'}
                </WalstarButton>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

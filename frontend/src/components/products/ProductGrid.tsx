import {
  cleanPill,
  renderHeadingParts,
  renderMultilineText,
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
              {renderMultilineText(description)}
            </p>
          ) : null}
        </header>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {items.map((product, idx) => {
            const href =
              product.slug === 'nri-circle'
                ? '/products/nri-circle'
                : product.ctaUrl?.trim() || '#';
            const isExternal = /^https?:\/\//i.test(href);
            const uploadedIconUrl = getStrapiMediaUrl(product.image?.url);
            const titleText = product.tagline
              ? `${product.name} – ${product.tagline}`
              : product.name;

            return (
              <article
                key={`${product.slug}-${product.id ?? idx}`}
                className="flex flex-col justify-between rounded-2xl border border-[#e3e8f2] bg-white p-6 shadow-[0_4px_18px_rgba(0,25,48,0.04)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_10px_28px_rgba(0,25,48,0.08)] sm:p-7"
              >
                <div>
                  <div
                    className="mb-5 flex h-11 w-11 items-center justify-center rounded-full bg-[#001930] text-white [&>svg]:h-5 [&>svg]:w-5"
                    aria-hidden="true"
                  >
                    {uploadedIconUrl ? (
                      <img
                        src={uploadedIconUrl}
                        alt=""
                        className="h-5 w-5 object-contain brightness-0 invert"
                      />
                    ) : (
                      renderNamedSvgIcon(undefined, idx, product.name)
                    )}
                  </div>

                  <h3 className="text-[17px] font-semibold leading-snug text-[#001930] sm:text-[18px]">
                    {titleText}
                  </h3>

                  {product.description ? (
                    <p className="mt-2.5 text-[14px] leading-relaxed text-[#5c6473]">
                      {renderMultilineText(product.description)}
                    </p>
                  ) : null}
                </div>

                <div className="mt-6">
                  <WalstarButton
                    variant="orange"
                    href={href}
                    target={isExternal ? '_blank' : undefined}
                    rel={isExternal ? 'noopener noreferrer' : undefined}
                  >
                    {product.ctaLabel?.trim() || 'Read more'}
                  </WalstarButton>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

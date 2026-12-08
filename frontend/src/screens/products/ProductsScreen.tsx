import { HeroBlock } from '@/components/common/HeroBlock';
import { WalstarTopbar } from '@/components/common/WalstarBranding';
import { WalstarFooter } from '@/components/layout/WalstarFooter';
import { ProductGrid } from '@/components/products/ProductGrid';
import type { HeroSection, LandingPayload, PageItem } from '@/types/strapi';

const PRODUCTS_HERO: HeroSection = {
  __component: 'sections.hero',
  variant: 'compact',
  chip: 'PRODUCTS',
  headlinePrefix: 'Find The Right Digital\nSolutions ',
  headlineSerif: 'for Your Needs',
  headlineSuffix: '',
  description: '',
  primaryCtaLabel: '',
  primaryCtaHref: '',
  secondaryCtaLabel: '',
  secondaryCtaHref: '',
};

export function ProductsScreen({
  data,
  page,
}: {
  data: LandingPayload;
  page?: PageItem | null;
}) {
  const heroSection =
    (page?.sections?.find((s) => s.__component === 'sections.hero') as
      | HeroSection
      | undefined) ?? PRODUCTS_HERO;

  return (
    <div className="min-h-screen bg-[#f5f6f8] text-[#11142d]">
      <WalstarTopbar siteSetting={data.siteSetting} />

      <HeroBlock
        section={heroSection}
        navbar={data.navbar}
        siteSetting={data.siteSetting}
        services={data.services}
        products={data.products}
        includeNavbar={true}
        currentPath="/products"
      />

      <ProductGrid products={data.products} />

      <WalstarFooter
        footer={data.footer}
        siteSetting={data.siteSetting}
      />
    </div>
  );
}

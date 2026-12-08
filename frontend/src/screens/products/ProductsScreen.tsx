import { HeroBlock } from '@/components/common/HeroBlock';
import { WalstarTopbar } from '@/components/common/WalstarBranding';
import { WalstarFooter } from '@/components/layout/WalstarFooter';
import { ProductGrid } from '@/components/products/ProductGrid';
import type { HeroSection, LandingPayload } from '@/types/strapi';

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

export function ProductsScreen({ data }: { data: LandingPayload }) {
  return (
    <div className="min-h-screen bg-[#f5f6f8] text-[#11142d]">
      <WalstarTopbar siteSetting={data.siteSetting} />

      <HeroBlock
        section={PRODUCTS_HERO}
        navbar={data.navbar}
        siteSetting={data.siteSetting}
        services={data.services}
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

import type { Metadata } from 'next';
import { IndustryPageLoader } from '@/components/industries/IndustryPageLoader';

export const metadata: Metadata = {
  title: 'Walstar Technologies | Fashion & Apparel Website Development',
  description:
    'Editorial-grade fashion and apparel storefronts built for visual lookbooks, size guides, and fast mobile checkout.',
};

export default function FashionClothingBrandsPage() {
  return <IndustryPageLoader slug="fashion-ecommerce" />;
}

import type { Metadata } from 'next';
import { EcommerceRetailScreen } from '@/screens/industries/EcommerceRetailScreen';
import { getSiteSetting } from '@/lib/strapi';

export const metadata: Metadata = {
  title: 'Walstar Technologies | eCommerce & Retail Website Development',
  description:
    'Custom-built eCommerce solutions for retail brands and online stores focused on delivering seamless shopping experiences and increasing conversions.',
};

export default async function EcommerceRetailPage() {
  const { data: siteSetting } = await getSiteSetting();
  return <EcommerceRetailScreen siteSetting={siteSetting} />;
}

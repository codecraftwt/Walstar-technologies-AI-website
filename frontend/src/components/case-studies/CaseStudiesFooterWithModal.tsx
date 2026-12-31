import { WalstarFooter } from '@/components/layout/WalstarFooter';
import type { CtaBandSection, FooterData, SiteSetting } from '@/types/strapi';

export function CaseStudiesFooterWithModal({
  footer,
  siteSetting,
  trailingCta,
}: {
  footer?: FooterData | null;
  siteSetting?: SiteSetting;
  trailingCta?: CtaBandSection | null;
}) {
  return <WalstarFooter footer={footer} siteSetting={siteSetting} trailingCta={trailingCta} />;
}

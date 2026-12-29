import type { Metadata } from 'next';
import { IndustryPageLoader } from '@/components/industries/IndustryPageLoader';

export const metadata: Metadata = {
  title:
    'Software, AI and Digital Growth for Startups and Growing Businesses | Walstar Technologies',
  description:
    'Walstar helps startups and SMEs turn ideas into working products, automate daily operations and bring in more leads, with flexible engagement, clear communication and technology that scales as you grow.',
};

export default function StartupsAndSmesPage() {
  return <IndustryPageLoader slug="startups-and-smes" />;
}

import type { Metadata } from 'next';
import { IndustryPageLoader } from '@/components/industries/IndustryPageLoader';

export const metadata: Metadata = {
  title: 'Walstar Technologies | Startups & SMEs Website Development',
  description:
    'Agile, scalable websites and web applications built to help startups and growing businesses launch faster, validate ideas, and convert early adopters.',
};

export default function StartupsAndSmesPage() {
  return <IndustryPageLoader slug="startups-and-smes" />;
}

import type { Metadata } from 'next';
import { connection } from 'next/server';
import { Suspense } from 'react';
import {
  ModernBlogLayout,
  type ModernBlogContent,
} from '@/components/blog/ModernBlogLayout';
import { PageLoadingSkeleton } from '@/components/common/PageLoadingSkeleton';
import { buildBlogPostMetadata } from '@/lib/blog-metadata';
import {
  getBlogPostBySlug,
  getLandingData,
  mapStrapiBlogToModernContent,
} from '@/lib/strapi';

const SLUG = 'web-design-mistakes-that-kill-user-experience-how-to-avoid-them';

export async function generateMetadata(): Promise<Metadata> {
  return buildBlogPostMetadata(SLUG, {
    title:
      'Web Design Mistakes That Kill User Experience & How to Avoid Them | Walstar Technologies',
    description:
      'Discover the most common web design mistakes that frustrate visitors and hurt conversions—and learn practical fixes to create a fast, accessible, user-friendly website.',
  });
}

const BLOG_CONTENT: ModernBlogContent = {
  currentPath: '/web-design-mistakes-that-kill-user-experience-how-to-avoid-them',
  category: 'Web Design & Development',
  title: 'Web Design Mistakes: That Kill User Experience, How to Avoid Them?',
  headlinePrefix: 'Web Design Mistakes: That Kill ',
  headlineSerif: 'User Experience, How to Avoid Them?',
  excerpt:
    'A great website should be easy to use, visually appealing, and help users achieve their goals effortlessly. Let’s explore the common web design mistakes that frustrate visitors and how to fix them.',
  publishedAt: 'December 2026',
  readTime: '5 min read',
  author: 'Walstar Editorial Team',
  heroBannerUrl:
    'https://strapicrm.walstartechnologies.com/uploads/a00eea14db63df3057256351819442326d4d194d_e7c6cb16b1.png',
  featuredImageUrl:
    'https://walstartechnologies.com/wp-content/uploads/2026/03/digital-marketing-1.png',
  featuredImageAlt:
    'Web Design Mistakes That Kill User Experience and How to Avoid Them',
  sections: [
    {
      id: 'introduction',
      heading: 'Introduction',
      paragraphs: [
        'A great website should be easy to use, have a strong visual appearance, and help users achieve their goals effortlessly. However, common web design mistakes can frustrate visitors, leading to lost engagement and conversions.',
        'Below are the most frequent UX pitfalls we see across business websites—and practical ways to fix them.',
      ],
    },
    {
      id: 'common-mistakes',
      heading: '7 Common Web Design Mistakes & How to Fix Them',
      highlights: [
        {
          title: '1. Cluttered Layout',
          text: 'The Mistake: Overloading a webpage with too much text, images, or ads makes it confusing and frustrating for users. The Fix: Keep it simple. Use generous whitespace, clear headings, and a clean layout to guide users smoothly.',
        },
        {
          title: '2. Poor Navigation',
          text: 'The Mistake: Complicated menus, too many options, or hidden navigation make it hard for users to find what they need. The Fix: Keep menus clear, limit top-level options, and use familiar structures so visitors can navigate effortlessly.',
        },
        {
          title: '3. Slow Loading Speed',
          text: 'The Mistake: A website that takes too long to load drives users away before they even see your offer. The Fix: Optimize images, enable caching, minimize heavy scripts, and use fast hosting to improve load times.',
        },
        {
          title: '4. Not Mobile-Friendly',
          text: 'The Mistake: A design that works on desktops but breaks on mobile leads to a frustrating user experience. The Fix: Ensure your site is fully responsive, with touch-friendly buttons and readable text across all screen sizes.',
        },
        {
          title: '5. Poor Readability',
          text: 'The Mistake: Low-contrast text, tiny font sizes, or dense walls of copy make content hard to scan. The Fix: Use clear typography, strong color contrast, short paragraphs, and scannable bullet points.',
        },
        {
          title: '6. Excessive Pop-Ups',
          text: 'The Mistake: Too many pop-ups disrupt the user experience and drive visitors away. The Fix: Use pop-ups sparingly, offer genuine value, and ensure they are easy to close.',
        },
        {
          title: '7. Lack of Accessibility',
          text: 'The Mistake: A website that isn’t inclusive and usable for people with disabilities limits your audience. The Fix: Follow accessibility best practices—add alt text, keyboard navigation, proper ARIA labels, and sufficient contrast.',
        },
      ],
    },
    {
      id: 'final-thoughts',
      heading: 'Final Thoughts',
      paragraphs: [
        'A user-friendly website keeps visitors engaged and encourages them to take action. By avoiding these common mistakes, you can create a seamless experience that keeps people coming back.',
      ],
      callout:
        'Is your website making any of these mistakes? It might be time for a redesign!',
    },
  ],
  ctaHeading: 'Is Your Website Making Any of These Mistakes?',
  ctaDescription:
    'It might be time for a redesign! Let Walstar Technologies audit your current site and craft a fast, modern, high-converting user experience.',
};

async function BlogPostContent() {
  await connection();
  const [{ data }, strapiPost] = await Promise.all([
    getLandingData(),
    getBlogPostBySlug(
      'web-design-mistakes-that-kill-user-experience-how-to-avoid-them',
    ),
  ]);
  const content = mapStrapiBlogToModernContent(strapiPost, BLOG_CONTENT);

  return (
    <ModernBlogLayout
      content={content}
      navbar={data.navbar}
      footer={data.footer}
      siteSetting={data.siteSetting}
      services={data.services}
      products={data.products}
    />
  );
}

export default function WebDesignMistakesBlogPage() {
  return (
    <Suspense fallback={<PageLoadingSkeleton />}>
      <BlogPostContent />
    </Suspense>
  );
}

import type { Metadata } from 'next';
import { getBlogPostBySlug, getStrapiMediaUrl } from '@/lib/strapi';

async function getCachedBlogSeo(slug: string) {
  'use cache';
  return getBlogPostBySlug(slug);
}

export async function buildBlogPostMetadata(
  slug: string,
  fallback: { title: string; description: string }
): Promise<Metadata> {
  const post = await getCachedBlogSeo(slug);
  const title = post?.seo?.metaTitle?.trim() || (post?.title ? `${post.title} | Walstar Technologies` : fallback.title);
  const description =
    post?.seo?.metaDescription?.trim() ||
    post?.hero?.description?.trim() ||
    post?.excerpt?.trim() ||
    fallback.description;
  const ogUrl =
    getStrapiMediaUrl(post?.seo?.ogImage?.url) ||
    getStrapiMediaUrl(post?.featuredImage?.url) ||
    post?.featuredImageUrl ||
    undefined;

  return {
    title,
    description,
    ...(ogUrl ? { openGraph: { title, description, images: [ogUrl] } } : {}),
  };
}

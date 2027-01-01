import {
  buildUrlSetXml,
  fetchStrapiSitemapEntries,
  getSiteUrl,
  xmlResponse,
} from '@/lib/sitemap';

export const dynamic = 'force-dynamic';

export async function GET() {
  const siteUrl = getSiteUrl();
  const posts = await fetchStrapiSitemapEntries('/api/blog-posts');

  const entries = posts.map((post) => ({
    loc: `${siteUrl}/${post.slug.replace(/^\/+/, '')}`,
    lastmod: post.updatedAt,
  }));

  return xmlResponse(buildUrlSetXml(entries));
}

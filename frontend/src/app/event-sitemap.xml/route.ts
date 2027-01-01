import {
  buildUrlSetXml,
  fetchStrapiSitemapEntries,
  getSiteUrl,
  xmlResponse,
} from '@/lib/sitemap';

export const dynamic = 'force-dynamic';

export async function GET() {
  const siteUrl = getSiteUrl();
  const items = await fetchStrapiSitemapEntries('/api/events');

  const entries = items.map((item) => ({
    loc: `${siteUrl}/event/${item.slug.replace(/^\/+/, '')}`,
    lastmod: item.updatedAt,
  }));

  return xmlResponse(buildUrlSetXml(entries));
}

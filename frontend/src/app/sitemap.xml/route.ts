import { buildSitemapIndexXml, getSiteUrl, xmlResponse } from '@/lib/sitemap';

export const dynamic = 'force-dynamic';

const CHILD_SITEMAPS = [
  '/page-sitemap.xml',
  '/post-sitemap.xml',
  '/case-studies-sitemap.xml',
  '/event-sitemap.xml',
  '/products-sitemap.xml',
  '/services-sitemap.xml',
];

export async function GET() {
  const siteUrl = getSiteUrl();
  const now = new Date().toISOString();

  const xml = buildSitemapIndexXml(
    CHILD_SITEMAPS.map((path) => ({
      loc: `${siteUrl}${path}`,
      lastmod: now,
    }))
  );

  return xmlResponse(xml);
}

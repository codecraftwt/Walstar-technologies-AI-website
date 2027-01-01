import {
  buildUrlSetXml,
  discoverStaticAppRoutes,
  fetchStrapiSitemapEntries,
  getSiteUrl,
  xmlResponse,
} from '@/lib/sitemap';

export const dynamic = 'force-dynamic';

export async function GET() {
  const siteUrl = getSiteUrl();
  const [staticPaths, pages] = await Promise.all([
    Promise.resolve(discoverStaticAppRoutes()),
    fetchStrapiSitemapEntries('/api/pages'),
  ]);

  const urlMap = new Map<string, string | undefined>();
  for (const path of staticPaths) {
    urlMap.set(`${siteUrl}${path === '/' ? '' : path}`, undefined);
  }

  for (const page of pages) {
    const cleanSlug = page.slug.replace(/^\/+/, '');
    if (!cleanSlug) continue;
    urlMap.set(`${siteUrl}/${cleanSlug}`, page.updatedAt);
  }

  const entries = Array.from(urlMap.entries()).map(([loc, lastmod]) => ({
    loc,
    lastmod,
  }));

  return xmlResponse(buildUrlSetXml(entries));
}

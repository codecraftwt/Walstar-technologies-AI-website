import fs from 'node:fs';
import path from 'node:path';
import { fetchStrapi } from '@/lib/strapi';
import type { StrapiResponse } from '@/types/strapi';

export interface SitemapUrlEntry {
  loc: string;
  lastmod?: string;
}

export interface SitemapIndexEntry {
  loc: string;
  lastmod?: string;
}

interface StrapiSlugItem {
  slug?: string;
  updatedAt?: string;
}

const EXCLUDED_APP_DIRS = new Set(['api', 'status', 'pages']);

/**
 * Dynamically discovers all static Next.js App Router pages under `src/app`
 * so newly added or removed `page.tsx` files appear without manual updates.
 */
export function discoverStaticAppRoutes(): string[] {
  const appDir = path.join(process.cwd(), 'src', 'app');
  if (!fs.existsSync(appDir)) {
    return ['/'];
  }

  const routes = new Set<string>();

  function walk(currentDir: string, segments: string[]) {
    const entries = fs.readdirSync(currentDir, { withFileTypes: true });

    for (const entry of entries) {
      if (entry.isFile() && /^page\.(tsx|ts|jsx|js)$/.test(entry.name)) {
        const routePath = segments.length === 0 ? '/' : `/${segments.join('/')}`;
        routes.add(routePath);
      }

      if (!entry.isDirectory()) continue;

      const name = entry.name;
      // Skip internal, API, and dynamic `[slug]` directories (handled via Strapi)
      if (
        name.startsWith('_') ||
        name.startsWith('[') ||
        EXCLUDED_APP_DIRS.has(name)
      ) {
        continue;
      }

      // Strip Next.js route group folders like `(industries)` from the URL
      const nextSegments =
        name.startsWith('(') && name.endsWith(')') ? segments : [...segments, name];

      walk(path.join(currentDir, name), nextSegments);
    }
  }

  walk(appDir, []);
  return Array.from(routes).sort();
}

export function getSiteUrl(): string {
  return (
    process.env.NEXT_PUBLIC_SITE_URL ||
    process.env.SITE_URL ||
    'https://walstartechnologies.com'
  ).replace(/\/+$/, '');
}

function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

export function buildUrlSetXml(entries: SitemapUrlEntry[]): string {
  const urls = entries
    .map((entry) => {
      const lastmodTag = entry.lastmod
        ? `\n    <lastmod>${escapeXml(entry.lastmod)}</lastmod>`
        : '';
      return `  <url>\n    <loc>${escapeXml(entry.loc)}</loc>${lastmodTag}\n  </url>`;
    })
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>`;
}

export function buildSitemapIndexXml(entries: SitemapIndexEntry[]): string {
  const sitemaps = entries
    .map((entry) => {
      const lastmodTag = entry.lastmod
        ? `\n    <lastmod>${escapeXml(entry.lastmod)}</lastmod>`
        : '';
      return `  <sitemap>\n    <loc>${escapeXml(entry.loc)}</loc>${lastmodTag}\n  </sitemap>`;
    })
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>\n<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sitemaps}\n</sitemapindex>`;
}

export function xmlResponse(xml: string): Response {
  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=86400',
    },
  });
}

export async function fetchStrapiSitemapEntries(
  endpoint: string
): Promise<Array<{ slug: string; updatedAt?: string }>> {
  try {
    const separator = endpoint.includes('?') ? '&' : '?';
    const res = await fetchStrapi<StrapiResponse<StrapiSlugItem[]>>(
      `${endpoint}${separator}fields[0]=slug&fields[1]=updatedAt&pagination[pageSize]=500`,
      { next: { revalidate: 3600 } }
    );
    const items = Array.isArray(res?.data) ? res.data : [];
    return items
      .filter((item): item is { slug: string; updatedAt?: string } =>
        Boolean(item?.slug && typeof item.slug === 'string')
      )
      .map((item) => ({
        slug: item.slug.trim(),
        updatedAt: item.updatedAt,
      }));
  } catch {
    return [];
  }
}

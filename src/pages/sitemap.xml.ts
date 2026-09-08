import { CROSSWORD_SOURCES } from '../lib/api';

const SITE_URL = 'https://crosswordanswer.dev';

interface SitemapEntry {
  path: string;
  changefreq: string;
  priority: number;
}

const pages: SitemapEntry[] = [
  { path: '/', changefreq: 'daily', priority: 1.0 },
  { path: '/crossword-solver', changefreq: 'monthly', priority: 0.9 },
  { path: '/archive', changefreq: 'weekly', priority: 0.8 },
  ...CROSSWORD_SOURCES.map((source) => ({
    path: source.todayPath,
    changefreq: 'daily',
    priority: 0.9,
  })),
];

export async function GET() {
  const lastmod = new Date().toISOString().slice(0, 10);
  const urls = pages
    .map(
      (page) => `  <url>
    <loc>${SITE_URL}${page.path}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>${page.changefreq}</changefreq>
    <priority>${page.priority.toFixed(1)}</priority>
  </url>`,
    )
    .join('\n');

  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`,
    {
      headers: {
        'Content-Type': 'application/xml; charset=utf-8',
      },
    },
  );
}

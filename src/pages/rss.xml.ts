import { CROSSWORD_SOURCES } from '../lib/api';
import { PAGE_SEO, PUZZLE_METAS, puzzleSeo } from '../lib/seo';

const SITE_URL = 'https://crosswordanswer.dev';

export async function GET() {
  const today = new Date().toUTCString();
  const items: { title: string; link: string; description: string }[] = [
    {
      title: PAGE_SEO.home.title,
      link: `${SITE_URL}/`,
      description: PAGE_SEO.home.description,
    },
    {
      title: PAGE_SEO.solver.title,
      link: `${SITE_URL}/crossword-solver`,
      description: PAGE_SEO.solver.description,
    },
    {
      title: PAGE_SEO.archive.title,
      link: `${SITE_URL}/archive`,
      description: PAGE_SEO.archive.description,
    },
    ...PUZZLE_METAS.map((meta) => {
      const seo = puzzleSeo(meta);
      void meta;
      return {
        title: seo.title,
        link: `${SITE_URL}${seo.path}`,
        description: seo.description,
      };
    }),
  ];
  void CROSSWORD_SOURCES;

  const xmlItems = items
    .map(
      (item) => `    <item>
      <title><![CDATA[${item.title}]]></title>
      <link>${item.link}</link>
      <guid>${item.link}</guid>
      <description><![CDATA[${item.description}]]></description>
      <pubDate>${today}</pubDate>
    </item>`,
    )
    .join('\n');

  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
  <channel>
    <title><![CDATA[CrosswordAnswer — Today's Crossword Answers]]></title>
    <link>${SITE_URL}/</link>
    <description><![CDATA[Daily crossword answers for NYT, Guardian, LA Times, Atlantic, USA Today and Washington Post, plus a free crossword solver.]]></description>
    <language>en-us</language>
    <lastBuildDate>${today}</lastBuildDate>
${xmlItems}
  </channel>
</rss>
`,
    {
      headers: {
        'Content-Type': 'application/rss+xml; charset=utf-8',
      },
    },
  );
}

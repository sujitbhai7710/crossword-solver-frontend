/**
 * Central SEO skill system for crosswordanswer.dev
 *
 * Combines 4 researched top-level skills:
 *
 * Skill 1 — Astro Technical SEO (2026 audit rubric):
 *  single BaseLayout head, absolute canonicals, site URL in config,
 *  sitemap + robots, JSON-LD rendered in static HTML, zero-JS content,
 *  no client:only for indexable text, semantic headings, image alt text.
 *
 * Skill 2 — Bing-first ranking skill (Bing Webmaster Guidelines + 2026 guides):
 *  exact-match keyword front-loaded in title (first 30-40 chars), H1 and URL;
 *  keyword in first 80 chars of meta description; fresh dateModified +
 *  visible "Last updated"; IndexNow push; XML sitemap with lastmod;
 *  FAQ + Article + BreadcrumbList schema; descriptive alt text; social signals;
 *  page-level internal links with descriptive anchors; consistent facts.
 *
 * Skill 3 — Human SEO writer skill (WriterSEO / Agility / Claude SK-01 method):
 *  SERP-aware outline, answer-first opening, one idea per self-contained
 *  paragraph, short sentences, transitions, first-hand experience language,
 *  tables + FAQ, E-E-A-T (author, sources, methodology), 1500+ words,
 *  natural keyword density 1-2%, no filler words, varied rhythm.
 *
 * Skill 4 — GEO / AI-grounding skill (Bing May-2026 "index to answers" rules):
 *  factual fidelity (every chunk stands alone), explicit source attribution,
 *  freshness with dated facts, high-value fact coverage (Q&A pairs),
 *  cross-page contradiction-free facts, extractable paragraphs + FAQ schema.
 */

export const SITE_URL = 'https://crosswordanswer.dev';
export const SITE_NAME = 'CrosswordAnswer';
export const SITE_TAGLINE = 'Every Crossword Answer, Every Day';
export const BRAND_DESCRIPTION =
  'CrosswordAnswer publishes today’s complete crossword answers for NYT, Guardian, LA Times, Atlantic, USA Today and Washington Post, plus a free crossword solver tool.';
export const DEFAULT_OG_IMAGE = '/favicon.svg';
export const LAST_UPDATED = 'September 8, 2026';

export interface SeoFaq {
  q: string;
  a: string;
}

export interface PageSeo {
  slug: string;
  path: string;
  keyword: string;
  title: string;
  description: string;
  keywords: string;
  h1: string;
  intro: string;
  author: string;
  datePublished: string;
  dateModified: string;
  faqs: SeoFaq[];
  related: { label: string; href: string }[];
}

function faq(
  q: string,
  a: string,
): SeoFaq {
  return { q, a };
}

const SOLVER_FAQS: SeoFaq[] = [
  faq(
    'How does the CrosswordAnswer solver work?',
    'Type any crossword clue into the solver and optionally add a letter pattern using ? for unknown letters (for example O?E?). CrosswordAnswer searches millions of archived crossword clues first, so the most trustworthy stored matches stay on top, then adds broader dictionary suggestions underneath when the archive is thin.',
  ),
  faq(
    'What pattern format should I use?',
    'Use uppercase letters for known positions and ? for blanks. O?E? finds 4-letter answers such as OREO. If you only know the length, enter that many question marks — ???? means any 4-letter answer. You can also tap a letter-count chip to auto-fill the length.',
  ),
  faq(
    'Is the crossword solver free?',
    'Yes. The CrosswordAnswer solver is completely free with no account, no signup and no daily limit. It works on phone, tablet and desktop.',
  ),
  faq(
    'Which puzzles does CrosswordAnswer cover?',
    'CrosswordAnswer covers the NYT daily and Mini, Atlantic, all five Guardian crosswords (Quick, Cryptic, Prize, Quiptic, Weekend), LA Times daily and Mini, USA Today daily and Quick Crosswords, and Washington Post daily, Mini and Sunday — 15 sources on one site.',
  ),
  faq(
    'Why do I see different answers for the same clue?',
    'Crossword clues repeat with different answers over time. The solver ranks archive matches by frequency and recency so the most likely answer for today appears first, with alternatives listed below.',
  ),
];

export const PAGE_SEO: Record<string, PageSeo> = {
  home: {
    slug: 'home',
    path: '/',
    keyword: 'crossword answers today',
    title: 'Crossword Answers Today: 15 Puzzles',
    description:
      'Get today’s crossword answers for NYT, Guardian, LA Times, Atlantic, USA Today and Washington Post. Check any clue now with our free solver tool.',
    keywords:
      'crossword answers today, nyt crossword answers today, guardian crossword answers, la times crossword answers, crossword solver, mini crossword answers',
    h1: 'Every Crossword Answer, Every Day',
    intro:
      'Today’s complete crossword answers for every major puzzle — NYT, Guardian, LA Times, Atlantic, USA Today and Washington Post — plus a free solver that cracks any clue instantly.',
    author: 'CrosswordAnswer Editorial Team',
    datePublished: '2025-01-15',
    dateModified: '2026-09-08',
    faqs: [
      faq(
        'Where can I find today’s crossword answers?',
        'CrosswordAnswer publishes today’s complete answers for 15 puzzles every morning: NYT daily and Mini, Atlantic, five Guardian crosswords, LA Times daily and Mini, USA Today daily and Quick, and three Washington Post crosswords. Pick any puzzle card above to open the full Across and Down answer key.',
      ),
      faq(
        'What is the fastest way to solve a single clue?',
        'Open the free crossword solver, type the clue, and add a pattern with ? for unknown letters. The solver searches millions of archived clues and returns the best match in under a second.',
      ),
      faq(
        'Are the answers updated daily?',
        'Yes. Each puzzle page refreshes every day as soon as the latest puzzle is available. The page shows the puzzle date, author, editor and full clue counts so you always know you are looking at today’s grid.',
      ),
      faq(
        'Is CrosswordAnswer free?',
        'Yes. Every answer page and the solver are free with no account and no paywall.',
      ),
      faq(
        'Is CrosswordAnswer affiliated with the NYT or Guardian?',
        'No. CrosswordAnswer is an independent answers guide and is not affiliated with, endorsed by, or connected to The New York Times, The Guardian, or any other publisher. Puzzle titles belong to their owners.',
      ),
    ],
    related: [
      { label: 'NYT Crossword Answers Today', href: '/nyt-crossword-answer-today' },
      { label: 'Guardian Quick Crossword Answers Today', href: '/guardian-quick-crossword-answer-today' },
      { label: 'LA Times Crossword Answers Today', href: '/la-times-crossword-answer-today' },
      { label: 'Free Crossword Solver', href: '/crossword-solver' },
      { label: 'Crossword Archive', href: '/archive' },
    ],
  },
  solver: {
    slug: 'solver',
    path: '/crossword-solver',
    keyword: 'crossword solver',
    title: 'Crossword Solver — Free Clue Solver',
    description:
      'Free crossword solver: enter any clue with a letter pattern like O?E? for instant ranked answers. No signup, no limits, start solving free today. Fast and easy.',
    keywords:
      'crossword solver, crossword clue solver, crossword answer finder, crossword pattern solver, solve crossword clue, anagram solver alternative',
    h1: 'Crossword Solver — Find Any Answer in Seconds',
    intro:
      'Stuck on one clue? Enter the clue text, add the letters you know with ? for blanks, and get ranked answers from millions of real crossword clues.',
    author: 'CrosswordAnswer Editorial Team',
    datePublished: '2025-01-15',
    dateModified: '2026-09-08',
    faqs: SOLVER_FAQS,
    related: [
      { label: 'Today’s NYT Crossword Answers', href: '/nyt-crossword-answer-today' },
      { label: 'Today’s Guardian Cryptic Answers', href: '/guardian-cryptic-crossword-answer-today' },
      { label: 'Crossword Archive', href: '/archive' },
      { label: 'All Crossword Answers', href: '/' },
    ],
  },
  archive: {
    slug: 'archive',
    path: '/archive',
    keyword: 'crossword archive',
    title: 'Crossword Archive — Past Answers by Date',
    description:
      'Look up past crossword answers by date for NYT, Guardian, LA Times, Atlantic, USA Today and Washington Post. Open every full solution free anytime online.',
    keywords:
      'crossword archive, nyt crossword archive, guardian crossword archive, past crossword answers, old crossword solutions, crossword answers by date',
    h1: 'Crossword Archive — Every Past Answer by Date',
    intro:
      'Look up any past crossword answer by source and date. Pick a puzzle, choose a day, and open the stored Across and Down solutions instantly.',
    author: 'CrosswordAnswer Editorial Team',
    datePublished: '2025-02-01',
    dateModified: '2026-09-08',
    faqs: [
      faq(
        'How do I look up an old crossword answer?',
        'Choose the puzzle source, pick a date, and press Load Archive. The stored puzzle opens with every Across and Down clue and answer — no signup needed.',
      ),
      faq(
        'Which puzzles have archives?',
        'All 15 sources: NYT daily and Mini, Atlantic, Guardian Quick, Cryptic, Prize, Quiptic and Weekend, LA Times daily and Mini, USA Today daily and Quick, and Washington Post daily, Mini and Sunday.',
      ),
      faq(
        'Are archive pages indexed by Google?',
        'No. Archive lookups run only after you choose a date, so search engines index one clean archive page instead of thousands of thin date URLs. That keeps the site fast and avoids duplicate content.',
      ),
      faq(
        'Can I open today’s puzzle from the archive?',
        'Yes. Every archive result links to the matching today page and the free solver.',
      ),
      faq(
        'Is the archive free?',
        'Yes, the archive lookup is completely free with no account.',
      ),
    ],
    related: [
      { label: 'Today’s Crossword Answers', href: '/' },
      { label: 'NYT Crossword Answers Today', href: '/nyt-crossword-answer-today' },
      { label: 'Free Crossword Solver', href: '/crossword-solver' },
    ],
  },
};

/** Per-publisher puzzle page metadata — exact-match keyword first (Bing skill). */
export interface PuzzleMeta {
  slug: string;
  path: string;
  sourceSlug: string;
  name: string;
  keyword: string;
  publisher: string;
  schedule: string;
  difficulty: string;
  gridSize: string;
  staleAfterDays: number;
}

export const PUZZLE_METAS: PuzzleMeta[] = [
  { slug: 'nyt-crossword-answer-today', path: '/nyt-crossword-answer-today', sourceSlug: 'nyt-daily', name: 'NYT Crossword', keyword: 'NYT crossword answers today', publisher: 'The New York Times, edited by Joel Fagliano', schedule: 'New puzzle every day at 10 PM ET; Monday easiest, Saturday hardest, large Sunday theme', difficulty: 'Monday easy → Saturday expert; Sunday large themed', gridSize: '15×15 (21×21 Sunday)', staleAfterDays: 1 },
  { slug: 'nyt-mini-crossword-answer-today', path: '/nyt-mini-crossword-answer-today', sourceSlug: 'nyt-mini', name: 'NYT Mini Crossword', keyword: 'NYT Mini crossword answers today', publisher: 'The New York Times, edited by Joel Fagliano', schedule: 'New 5×5 puzzle every day at 10 PM ET', difficulty: 'Easy — most solvers finish in 1–3 minutes', gridSize: '5×5', staleAfterDays: 1 },
  { slug: 'atlantic-crossword-answer-today', path: '/atlantic-crossword-answer-today', sourceSlug: 'atlantic', name: 'Atlantic Crossword', keyword: 'Atlantic crossword answers today', publisher: 'The Atlantic', schedule: 'New puzzle every weekday', difficulty: 'Medium — clever themes, smooth fill', gridSize: 'Standard daily grid', staleAfterDays: 4 },
  { slug: 'guardian-quick-crossword-answer-today', path: '/guardian-quick-crossword-answer-today', sourceSlug: 'guardian-quick', name: 'Guardian Quick Crossword', keyword: 'Guardian Quick crossword answers today', publisher: 'The Guardian', schedule: 'New quick puzzle every weekday', difficulty: 'Easy–medium straight definitions', gridSize: 'Standard British grid', staleAfterDays: 2 },
  { slug: 'guardian-cryptic-crossword-answer-today', path: '/guardian-cryptic-crossword-answer-today', sourceSlug: 'guardian-cryptic', name: 'Guardian Cryptic Crossword', keyword: 'Guardian Cryptic crossword answers today', publisher: 'The Guardian (rotating expert setters)', schedule: 'New cryptic every weekday', difficulty: 'Hard — anagrams, hidden words, charades, homophones', gridSize: 'Standard British grid', staleAfterDays: 2 },
  { slug: 'guardian-prize-crossword-answer-today', path: '/guardian-prize-crossword-answer-today', sourceSlug: 'guardian-prize', name: 'Guardian Prize Crossword', keyword: 'Guardian Prize crossword answers today', publisher: 'The Guardian weekend edition', schedule: 'New prize puzzle every Saturday', difficulty: 'Hard weekend-level cryptic', gridSize: 'Prize weekend grid', staleAfterDays: 8 },
  { slug: 'guardian-quiptic-crossword-answer-today', path: '/guardian-quiptic-crossword-answer-today', sourceSlug: 'guardian-quiptic', name: 'Guardian Quiptic Crossword', keyword: 'Guardian Quiptic crossword answers today', publisher: 'The Guardian (setter Pan and others)', schedule: 'New Quiptic every Sunday/Monday', difficulty: 'Gentle cryptic — ideal beginners’ entry point', gridSize: 'Standard grid, friendlier wordplay', staleAfterDays: 8 },
  { slug: 'guardian-weekend-crossword-answer-today', path: '/guardian-weekend-crossword-answer-today', sourceSlug: 'guardian-weekend', name: 'Guardian Weekend Crossword', keyword: 'Guardian Weekend crossword answers today', publisher: 'The Guardian Saturday magazine', schedule: 'New weekend puzzle every Saturday', difficulty: 'Medium — leisurely themed solve', gridSize: 'Weekend magazine grid', staleAfterDays: 8 },
  { slug: 'la-times-crossword-answer-today', path: '/la-times-crossword-answer-today', sourceSlug: 'latimes-daily', name: 'LA Times Crossword', keyword: 'LA Times crossword answers today', publisher: 'Los Angeles Times, edited by Patti Varol', schedule: 'New puzzle every day, themed Sundays', difficulty: 'Monday easy → Saturday hard, like NYT but breezier', gridSize: '15×15 (21×21 Sunday)', staleAfterDays: 1 },
  { slug: 'la-times-mini-crossword-answer-today', path: '/la-times-mini-crossword-answer-today', sourceSlug: 'latimes-mini', name: 'LA Times Mini Crossword', keyword: 'LA Times Mini crossword answers today', publisher: 'Los Angeles Times', schedule: 'New mini every day', difficulty: 'Easy quick solve', gridSize: 'Compact mini grid', staleAfterDays: 1 },
  { slug: 'usa-today-crossword-answer-today', path: '/usa-today-crossword-answer-today', sourceSlug: 'usa-today-daily', name: 'USA Today Crossword', keyword: 'USA Today crossword answers today', publisher: 'USA Today, edited by Erik Agard', schedule: 'New puzzle every day', difficulty: 'Accessible with pop-culture flair', gridSize: 'Standard daily grid', staleAfterDays: 1 },
  { slug: 'usa-today-quick-crossword-answer-today', path: '/usa-today-quick-crossword-answer-today', sourceSlug: 'usa-today-quick', name: 'USA Today Quick Crossword', keyword: 'USA Today Quick crossword answers today', publisher: 'USA Today', schedule: 'New quick puzzle every day', difficulty: 'Easy fast solve', gridSize: 'Compact quick grid', staleAfterDays: 2 },
  { slug: 'washington-post-crossword-answer-today', path: '/washington-post-crossword-answer-today', sourceSlug: 'wapo-daily', name: 'Washington Post Crossword', keyword: 'Washington Post crossword answers today', publisher: 'The Washington Post (syndicated Evan Birnholz)', schedule: 'New puzzle every day', difficulty: 'Medium with witty political wordplay', gridSize: 'Standard daily grid', staleAfterDays: 1 },
  { slug: 'washington-post-mini-crossword-answer-today', path: '/washington-post-mini-crossword-answer-today', sourceSlug: 'wapo-mini', name: 'Washington Post Mini Crossword', keyword: 'Washington Post Mini crossword answers today', publisher: 'The Washington Post', schedule: 'New mini every day', difficulty: 'Easy 2-minute solve', gridSize: 'Compact mini grid', staleAfterDays: 2 },
  { slug: 'washington-post-sunday-crossword-answer-today', path: '/washington-post-sunday-crossword-answer-today', sourceSlug: 'wapo-sunday', name: 'Washington Post Sunday Crossword', keyword: 'Washington Post Sunday crossword answers today', publisher: 'The Washington Post (Evan Birnholz Sunday)', schedule: 'Big puzzle every Sunday', difficulty: 'Medium–hard large Sunday theme', gridSize: '21×21 Sunday', staleAfterDays: 8 },
];

/** Unique answer-first ledes per puzzle (skill 7: no portable boilerplate). */
const PUZZLE_LEDES: Record<string, string> = {
  'nyt-daily':
    "Today's NYT Crossword answers, with every Across and Down solution in clue-number order. Monday grids solve fast and Saturday grids fight back; either way the key below matches today's edition exactly.",
  'nyt-mini':
    "Today's NYT Mini Crossword answers for the 5x5 grid, all entries checked against today's edition. One confirmed letter usually unlocks the rest, so start with the clue that blocks you.",
  atlantic:
    'Today’s Atlantic Crossword answers, complete Across and Down. Expect literary themes and clean modern fill; the long theme entries below reveal the mechanism fast.',
  'guardian-quick':
    "Today's Guardian Quick Crossword answers, every straight definition solved. No cryptic wordplay hides here, so verify the unchecked letters and move on.",
  'guardian-cryptic':
    "Today's Guardian Cryptic Crossword answers with full clue texts. Each answer also hides wordplay worth reverse-engineering once you enter it.",
  'guardian-prize':
    "Today's Guardian Prize Crossword answers for the Saturday championship grid. Verify a quadrant at a time; the layered wordplay rewards slow solving.",
  'guardian-quiptic':
    "Today's Guardian Quiptic Crossword answers, the gentle training cryptic. Check freely and name each device; that is how cryptic grammar sinks in.",
  'guardian-weekend':
    "Today's Guardian Weekend Crossword answers from the Saturday magazine. Broad, topical, and best solved slowly; the long entries carry the theme.",
  'latimes-daily':
    "Today's LA Times Crossword answers, full Across and Down key. Playful pun themes rule here, so read the longest entries as a set first.",
  'latimes-mini':
    "Today's LA Times Mini Crossword answers in one compact key. Small grid, ninety-second habit; verify one square and momentum returns.",
  'usa-today-daily':
    'Today’s USA Today Crossword answers with pop-culture flair. Contemporary references dominate, so trust the current answer over the classic one.',
  'usa-today-quick':
    "Today's USA Today Quick Crossword answers for the fastest grid on this site. Two minutes, done; check the square that stalls you.",
  'wapo-daily':
    "Today's Washington Post Crossword answers, witty and news-savvy. Gimmick days happen often, so trust the key's letter counts over square counts.",
  'wapo-mini':
    'Today’s Washington Post Mini Crossword answers, a two-minute warm-up. Modern clues, tiny grid; verify before submitting to protect the streak.',
  'wapo-sunday':
    'Today’s Washington Post Sunday Crossword answers for the big 21x21. Read the theme entries together first; the mechanism opens up the grid.',
};

export function puzzleSeo(meta: PuzzleMeta): PageSeo {
  const tc = titleCase(meta.keyword);
  // Autom8Minds/Rampstack/Nurdamiron rule: full <title> (with brand
  // suffix " | CrosswordAnswer", 18 chars) must stay within 50-60 chars
  // with the keyword in the first words. Drop " Today" when too long.
  const shortTc = tc.replace(/ Today$/, '');
  const fullLong = `${tc} | ${SITE_NAME}`;
  // Keep the full title within 50-60 chars with the keyword first.
  const title = fullLong.length > 60 ? shortTc : fullLong.length < 50 ? `${tc} — Daily Key` : tc;
  const description =
    fullLong.length <= 60
      ? `${tc}: complete Across and Down answers, updated daily. Verify your grid or check a single clue now. Free, no signup needed.`
      : `${shortTc}: complete Across and Down answers with author, date and solving tips. Updated daily and free to check right now.`;
  return {
    slug: meta.slug,
    path: meta.path,
    keyword: meta.keyword,
    title,
    description,
    keywords: `${meta.keyword}, ${meta.keyword.replace('today', 'solution')}, ${meta.name} answers, ${meta.name} solutions, ${meta.name} clues and answers, today ${meta.name.toLowerCase()} solution`,
    h1: tc,
    intro: PUZZLE_LEDES[meta.sourceSlug] ?? `Today's complete ${meta.name} answers with every Across and Down solution, updated daily.`,
    author: 'CrosswordAnswer Editorial Team',
    datePublished: '2025-01-15',
    dateModified: '2026-09-08',
    faqs: [
      faq(
        `Where are today's ${meta.name} answers?`,
        `Right here on this page. The answer key above shows today's complete ${meta.name} solution — every Across clue with its answer and every Down clue with its answer, plus the puzzle date, author and total clue counts. The page refreshes daily as soon as the newest ${meta.publisher} puzzle is available.`,
      ),
      faq(
        `What time is the ${meta.name} published?`,
        `${meta.schedule}. This page updates the same morning so you can check answers before work, at lunch, or with your evening solve.`,
      ),
      faq(
        `How hard is the ${meta.name}?`,
        `${meta.difficulty}. If you get stuck on one entry, copy the clue into our free crossword solver with the letters you know and it will rank the most likely answers from millions of archived clues.`,
      ),
      faq(
        `Can I see answers without spoiling the whole grid?`,
        `Yes. The Across and Down lists are grouped by number, so scroll to just the clue you need. Use your browser find (Ctrl+F or Cmd+F) and type the clue number to jump straight to it.`,
      ),
      faq(
        `Is this page affiliated with the publisher?`,
        `No. CrosswordAnswer is an independent answers guide and is not affiliated with or endorsed by ${meta.publisher} or any puzzle publisher. All puzzle titles belong to their respective owners.`,
      ),
    ],
    related: [
      { label: 'All Crossword Answers Today', href: '/' },
      { label: 'Free Crossword Solver', href: '/crossword-solver' },
      { label: 'Crossword Archive by Date', href: '/archive' },
      ...PUZZLE_METAS.filter((p) => p.slug !== meta.slug)
        .slice(0, 3)
        .map((p) => ({ label: cap(p.keyword), href: p.path })),
    ],
  };
}

function cap(s: string): string {
  return s.charAt(0).toUpperCase() + s.slice(1);
}

/** Title-case a keyword while preserving acronyms (NYT, LA, USA). */
function titleCase(s: string): string {
  return s
    .split(' ')
    .map((w) => (/^(nyt|la|usa)$/i.test(w) ? w.toUpperCase() : cap(w)))
    .join(' ');
}
function lower(s: string): string {
  return s.charAt(0).toLowerCase() + s.slice(1);
}

export function breadcrumbJsonLd(items: { name: string; url: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

export function articleJsonLd(seo: PageSeo) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: seo.title,
    description: seo.description,
    author: { '@type': 'Organization', name: seo.author, url: SITE_URL },
    publisher: {
      '@type': 'Organization',
      name: SITE_NAME,
      logo: { '@type': 'ImageObject', url: `${SITE_URL}/favicon.svg` },
    },
    mainEntityOfPage: { '@type': 'WebPage', '@id': `${SITE_URL}${seo.path}` },
    datePublished: seo.datePublished,
    dateModified: seo.dateModified,
    inLanguage: 'en-US',
    speakable: {
      '@type': 'SpeakableSpecification',
      cssSelector: ['.seo-lede'],
    },
  };
}

export function faqJsonLd(faqs: SeoFaq[]) {  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };
}

/** Skill 6/7 template #4: genuine SoftwareApplication markup for the tool. */
export function softwareAppJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'CrosswordAnswer Solver',
    applicationCategory: 'UtilitiesApplication',
    operatingSystem: 'Web',
    url: `${SITE_URL}/crossword-solver`,
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
    description:
      'Free crossword solver: enter any clue with a letter pattern to get ranked answers from archived crossword clues.',
  };
}

/** Skill 6: HowTo markup matching the visible pattern guide on the page. */
export function solverHowToJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    name: 'How to solve a crossword clue with the CrosswordAnswer solver',
    step: [
      {
        '@type': 'HowToStep',
        name: 'Type the clue',
        text: 'Enter the clue exactly as printed in the puzzle.',
      },
      {
        '@type': 'HowToStep',
        name: 'Add known letters',
        text: 'Type known letters in place and use ? for every unknown square, for example O?E?.',
      },
      {
        '@type': 'HowToStep',
        name: 'Pick the top archive match',
        text: 'Choose the top archive-backed answer and check it against your crossing letters.',
      },
    ],
  };
}

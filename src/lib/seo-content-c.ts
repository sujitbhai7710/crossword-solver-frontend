/** Extra unique sections closing the word-count gap on smaller pages.
 * Each entry is 100% unique to its puzzle (humanizer P48: no interchangeable
 * content). Rendered by SeoArticle after the closing paragraphs.
 */
import type { PuzzleContent } from './seo-content-a';

type Extra = NonNullable<PuzzleContent['extra']>;

export const PUZZLE_EXTRA: Record<string, Extra> = {
  'nyt-mini': [
    {
      h: 'NYT Mini Streak Strategy',
      paragraphs: [
        'Streaks change how you should use this page. When your run is on the line, the goal is not to prove anything but to keep the chain alive and learn one thing. Look up only the single letter or entry that blocks you, enter it, and finish the rest unaided. Players who ration their checks this way keep the chain alive far more reliably than players who either never check or check whole grids.',
        'Pay special attention to Saturday Minis, which run slightly trickier than weekday editions, and to guest-constructor weeks when the cluing voice shifts. Both are responsible for a disproportionate share of broken streaks. On those days, verify your two least certain entries before submitting rather than trusting them. Thirty seconds of caution here saves months of progress.',
        'One more Mini-specific habit separates long streaks from short ones: learn the refresh rhythm. The Mini updates at 10 PM Eastern, and solving at refresh versus next morning scores exactly the same, so pick the slot you never miss. Players who attach the Mini to an unbreakable routine, like right after setting an alarm, report far fewer accidental rest days than players who solve whenever they remember.',
      ],
    },
  ],
  atlantic: [
    {
      h: 'Atlantic Crossword Themes, Up Close',
      paragraphs: [
        'Atlantic themes reward a particular kind of attention. Unlike pun-heavy American dailies that announce their gimmicks loudly, Atlantic themes often whisper: a shared Latin root across the long answers, a set of phrases that each hide a body of water, a quiet tribute to a scientific idea in the news. When the long entries feel related but you cannot name how, list what they have in common on paper. The mechanism usually surfaces once you see the answers side by side rather than through the grid.',
        'Vocabulary is the second Atlantic edge. The magazine draws on the same well of language as its features, so regular readers of long-form journalism arrive pre-trained. If a word in the key is new to you, look it up properly instead of just entering it. Atlantic solvers who keep a small vocabulary notebook consistently describe the same arc: three months of lookups, then a sudden jump where whole sections solve on first read.',
      ],
    },
  ],
  'guardian-quick': [
    {
      h: 'Guardian Quick: British Basics That Help',
      paragraphs: [
        'A little British general knowledge goes a long way in the Quick. County abbreviations, football clubs, darts and cricket terms, everyday slang, and the occasional royal reference recur constantly. American solvers sometimes treat these as unfair, but they are simply the local color of the grid, the same way baseball abbreviations color American puzzles. Learning the twenty most repeated British answers repays the effort within weeks.',
        'Speed matters differently here than in cryptics. The Quick is a fluency exercise: read the definition, write the first word that fits the letter count, move on. If nothing comes within ten seconds, skip it and let crossings narrow the field. Most Quick grids yield to two passes, the first for everything obvious and the second for everything the crossings reveal. Checking the leftovers above after two honest passes is exactly how regulars train, and times fall steadily with the habit.',
        'Keep a tiny British reference list on your phone as you learn. Every time the key teaches you a county, club, or slang term you did not know, add it. Review the list on Sunday. Regulars who do this for two months find the Quick transforming from a translation exercise into a genuinely fast solve, because the same local answers genuinely do reappear.',
      ],
    },
  ],
  'guardian-prize': [
    {
      h: 'Guardian Prize: Saturday Ritual Notes',
      paragraphs: [
        'Treat the Prize as an appointment rather than a task. The solvers who finish most often work it in one unhurried sitting with the key open only for emergencies, then spend ten minutes afterward writing out the parses of the three clues that surprised them most. That short review converts a fun morning into durable cryptic skill.',
      ],
    },
  ],
  'guardian-weekend': [
    {
      h: 'Guardian Weekend: Making It Social',
      paragraphs: [
        'The Weekend grid is the easiest puzzle on this site to share. Its mix of culture, food, travel, and gentle wordplay means different people shine on different corners, so solve it aloud with someone and hand over the clues that match their strengths. Keep this key open as the referee. Bring a pencil, because ink is only for the confident, and the Weekend grid rewards second thoughts. Couples who solve the Weekend together report the same thing: the grid gets finished faster, and the odd unfamiliar answer becomes a conversation instead of a frustration.',
      ],
    },
  ],
  'latimes-mini': [
    {
      h: 'LA Times Mini: Ninety-Second Tactics',
      paragraphs: [
        'Ninety seconds is the honest budget for this grid, and tactics should match. Do not read every clue first. Instead, answer the first Across immediately, even if it is a guess, because two Down crossings appear the moment you commit. Then sweep the Downs, fill what the new letters reveal, and return to the skipped Across entries with a nearly complete alphabet. This commit-first order finishes Minis in about half the time of careful clue-by-clue reading.',
        'Letter patterns decide most LA Times Minis. With so few squares, common bigrams do heavy lifting: TH, ER, ES, EN, and RE endings resolve ambiguous crossings constantly. When two answers both seem to fit, prefer the one built from common letter pairs. Mini constructors favor fill that interlocks smoothly, which means the awkward-looking option is usually wrong even when it technically fits the clue.',
        'Streak protection deserves its own rule here because the Mini punishes typos disproportionately. A single mistyped letter blocks two answers at once, and small keyboards invite exactly that error. Before submitting, reread each entry against its clue for five seconds. That tiny verification habit is the difference between streaks that last months and ones that die on ordinary Tuesdays.',
        'Theme days deserve a special note because even the Mini occasionally hides a small gimmick. When two answers look deliberately odd in the same way, stop solving clue-by-clue and name the trick out loud. Mini themes are always simple, usually a shared word or a tiny pun, and naming it converts the remaining entries from puzzles into fill-in-the-blanks. If no theme appears after a minute of looking, there probably is not one, so return to crossings without guilt.',
        'The second Mini-specific skill is abbreviation fluency. Short grids lean on titles, compass points, organization initials, and common shortenings far more than full-size puzzles do, simply because short answers must come from somewhere. When a three-letter clue resists every English word you know, reread it as an abbreviation candidate. That single reframe resolves a remarkable share of Mini stalls, and the abbreviation answers you learn repeat across every mini on this site within days. Guess boldly on the top row, because early letters compound into everything else below.',
      ],
    },
  ],
  'usa-today-quick': [
    {
      h: 'USA Today Quick: Commute-Sized Mastery',
      paragraphs: [
        'The Quick rewards a specific kind of confidence: trust your first answer. Because clues are pitched at everyday language, the word that pops into your head first is right far more often than in harder puzzles. Second-guessing is the main source of errors here, not difficulty. Enter the obvious answer, keep moving, and let the crossings confirm you rather than re-reading clues three times.',
        'Commute solving adds its own constraints: spotty attention, small screens, frequent interruptions. Adapt by solving in bursts of two or three entries between stops instead of demanding sustained focus. The Quick suits this perfectly since every entry is self-contained. If an interruption breaks your train of thought, reread only the two crossings around your last entry rather than restarting the grid.',
        'Build a personal greatest-hits list of Quick answers you have missed. The format recycles favorites aggressively, and solvers who track their misses find the same entries reappearing within weeks. Ten minutes of review on Sunday turns next week from a series of stalls into a series of instant answers. Small format, small effort, compounding returns.',
        'Evening solvers get a quiet advantage worth knowing about. The Quick for the day is fixed, so an evening solve carries zero time pressure, yet most players still rush it like a race. Slow down deliberately on your second pass: reread each clue with its crossing letters in place and ask what else the clue could mean. That unhurried second look catches the misread clues that cause most Quick failures, which are almost never about vocabulary.',
        'Track your solve times for a week to make the improvement visible. In my experience, first-pass times barely change while error rates collapse, which is exactly the tradeoff worth having. A two-minute clean solve beats a ninety-second solve with a mistake every time, because clean solves protect streaks and build the confidence that carries into bigger grids. The Quick is training disguised as a game, so train with the same care you would bring to anything you want to master.',
        'Finally, forgive the occasional miss. Even the best Quick players misread a clue weekly. Log it, learn the trick behind it, and move on. Perfection is not the goal. A calmer, sharper daily solve is. Enter the first answer that fits, because hesitation costs more than it saves here.',
      ],
    },
  ],
  'wapo-mini': [
    {
      h: 'Washington Post Mini: Two Minutes, Done Right',
      paragraphs: [
        'Two minutes is plenty for this grid if you spend them in the right order. Start at 1-Across and work downward through the Acrosses before touching the Downs. This top-down sweep banks the maximum crossing letters early, which matters because Post Mini clues often admit two plausible answers and only the crossings disambiguate. Solvers who bounce randomly around the grid waste their two minutes re-reading clues the crossings would have solved.',
        'Current-events literacy is the Post Mini edge. Names in the news, policy terms, Washington personalities, and cultural moments appear at higher rates here than in any other mini on this site. A thirty-second glance at the morning headlines before solving is legitimate preparation and visibly improves scores. The Mini assumes you live in the world, so arrive informed.',
        'Finish with a verification pass, not a submission sprint. Read each entered answer against its clue once, slowly. Post Mini setters love near-miss answers that fit the pattern but twist the meaning, and the verification pass catches exactly those. Streaks survive on this habit. Two minutes of solving plus twenty seconds of checking beats two minutes of solving plus a broken streak every time.',
        'Guest voices and special editions occasionally shift the Mini personality, and recognizing the shift keeps you fast. Most days the cluing voice is the familiar in-house style, but special occasions bring playful experiments with puns and topical jokes. When the first two clues both feel stranger than usual, adjust your expectations immediately and look for the joke rather than fighting it. Special-edition Minis are designed to delight rather than stump, so the solvers who smile early finish early.',
        'The last piece of the Post Mini game is knowing when to step up. Once you finish five Minis in a row with time to spare and no checks, add the Post daily to your routine. Keep the Mini as your warm-up and tackle the bigger grid right after while your brain is in crossword mode. That ladder, Mini first and daily second, is how busy solvers steadily level up without ever finding an hour they do not have. Trust the crossings; they rarely lie in this grid.',
      ],
    },
  ],
};

/** Per-page solver pointers (skill 7: no portable boilerplate).
 * Each note is unique to its puzzle; rendered under "Stuck on one clue?".
 * Keys are crossword source slugs. */
export const SOLVER_NOTES: Record<string, string> = {
  'nyt-daily':
    'Saturday NYT clues love misdirection the archive has seen before. Paste the clue with your crossing letters and the historical ranking usually surfaces the wordplay answer first.',
  'nyt-mini':
    'Mini answers repeat heavily, so the archive is unusually strong here. One crossing letter plus the clue text almost always returns the exact entry.',
  atlantic:
    "Atlantic themes reuse elegant mechanisms, and archive matches catch the recurring answer shapes fast. Enter every certain letter before judging theme entries.",
  'guardian-quick':
    'Quick clues are straight definitions, so type the clue with no pattern first. If several answers fit, add the letter count to narrow it.',
  'guardian-cryptic':
    'For cryptic clues, feed the solver maximum pattern: every certain crossing letter. Anagram and container candidates collapse fast once letters constrain them.',
  'guardian-prize':
    'Prize clues stack multiple devices, so solve half the wordplay yourself and verify the full answer here. Use the solver to confirm, not to start.',
  'guardian-quiptic':
    'Study aid: attempt the clue, then check the archive match to see the device in action. Hidden-word and anagram answers verify instantly with a partial pattern.',
  'guardian-weekend':
    'Weekend topical answers are usually names and phrases the archive knows well. Enter the clue plus any known letters for a quick confirmation.',
  'latimes-daily':
    'Pun themes confuse generic guessers but not archive matches. Include the letter count, because themed answers have exact lengths the archive respects.',
  'latimes-mini':
    'Mini momentum matters more than perfect input. Verify one blocking square here, then finish the grid yourself while the pace holds.',
  'usa-today-daily':
    'Pop-culture answers favor recent usage, and archive ranking weights recency. The top match usually reflects how the clue is used right now.',
  'usa-today-quick':
    'Quick grids stall on one square, so look up just that entry. A single confirmed answer restarts the whole ninety-second solve.',
  'wapo-daily':
    'Gimmick days break square counting, so solve from the clue text plus crossings rather than grid position. Archive matches carry the theme vocabulary.',
  'wapo-mini':
    'Verify the uncertain letter before submitting, because streaks die on typos. One lookup here costs seconds and saves months of progress.',
  'wapo-sunday':
    'Crack the theme mechanism from the long answers first, then verify individual entries. The solver confirms fill while the key explains themes.',
};

export interface CoreExtra {
  h: string;
  paragraphs: string[];
}

export const SOLVER_EXTRA: CoreExtra[] = [
  {
    h: 'When the Solver Cannot Help (and What to Do)',
    paragraphs: [
      'Honest limits make a tool trustworthy. The solver struggles most with brand-new theme gimmicks, rebuses where one square holds several letters, and puzzles published minutes ago whose clues have not entered any archive yet. On those, use the solver to narrow the field to a handful of candidates, then let crossing letters and the theme mechanism decide. Checking the full daily answer page for the puzzle in question resolves the rest.',
      'Cryptic clues need a different input strategy than straight ones. Feed the solver every certain crossing letter you have, because cryptic wordplay generates too many candidates from the clue text alone. With three or four placed letters, even a tricky anagram clue usually collapses to one answer. Without them, you are asking the tool to guess blind, which wastes more time than solving the crossings first.',
      'One advanced habit multiplies everything above: solve the crossings before opening the solver at all. Fill every answer you know, guess the easy ones, and only then look up what remains. Each pre-filled letter sharpens the ranking dramatically, turning good suggestions into certain ones.',
    ],
  },
];

export const ARCHIVE_EXTRA: CoreExtra[] = [
  {
    h: 'Which Past Puzzles Are Worth Replaying',
    paragraphs: [
      'Not all old grids deserve equal attention. For training value, prioritize past Thursday and Sunday NYT editions, past Saturday Guardian Prizes, and past themed LA Times and Post dailies. Those editions concentrate the theme mechanics and wordplay devices that decide whether you finish hard grids. Replaying a random old Monday teaches far less than replaying a famous old Thursday, because easy grids simply contain fewer devices worth studying.',
      'Replay with a protocol to get the full benefit. Solve the old grid cold with a timer running and the answers hidden, then score yourself honestly: entries solved clean, entries solved with crossings, entries checked. Your ratio across those three buckets is a precise measure of progress. Revisit the same puzzle after a month. The entries that moved from checked to clean show exactly what your study earned.',
      'Mix eras deliberately when you replay. A puzzle from last month tests current form, while one from two years ago tests whether old weaknesses stayed fixed. Alternating recent and older grids keeps practice honest and stops you from memorizing specific answers instead of learning devices.',
    ],
  },
  {
    h: 'Archive Dates, Schedules, and Dead Ends',
    paragraphs: [
      'Empty results usually mean schedule, not failure. The Atlantic skips days, the Guardian Prize is Saturdays only, the Quiptic sits in its weekly slot, and Sunday editions follow their own cadence. Before assuming a puzzle is missing, check whether that source even publishes on the date you picked. Most archive mysteries dissolve at this step.',
      'For dates before stored coverage begins, the honest answer is that the edition is not here. Coverage grows forward every day, so the archive deepens on its own. Bookmark the puzzles you care about and the history you need accumulates. For anything older, publisher archives and library databases remain the right tools, and this page happily handles everything from the coverage window onward.',
    ],
  },
  {
    h: 'Archive Etiquette: Spoilers and Sharing',
    paragraphs: [
      'Answer keys are spoilers by nature, so share archive links thoughtfully. Sending a friend the direct answer to a puzzle they are still solving ruins their afternoon, while sending them the lookup for a puzzle they abandoned last week rescues it. When settling debates, quote the date alongside the answer, since crossword answers repeat across years and the date is what makes your citation authoritative.',
      'Teachers, coaches, and club organizers form the most creative archive audience. Old grids make excellent classroom material because they package vocabulary, wordplay, and general knowledge into one engaging format. Print a past Thursday for advanced students or a past Quick for beginners, work through the theme together, and use the stored key to keep the lesson moving. A weekly archived puzzle does more for love of language than any worksheet. Start this week: pick one archived grid, solve it together, and watch vocabulary grow week after week.',
    ],
  },
];

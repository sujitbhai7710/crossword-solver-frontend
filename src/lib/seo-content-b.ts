/** Long-form human SEO content — part B (7 puzzles + home/solver/archive cores). */
import type { PuzzleContent } from './seo-content-a';

export const PUZZLE_CONTENT_B: Record<string, PuzzleContent> = {
  'latimes-daily': {
    history: [
      'The Los Angeles Times Daily Crossword, edited by Patti Varol, has grown into one of America’s most loved dailies by doing classic crossword construction with West Coast personality. Syndicated widely, it reaches solvers who never touch the NYT, and many of them prefer it: the themes skew playful, the cultural references lean entertainment and lifestyle, and the overall voice feels sunnier than its New York rival. I rotate it with the NYT daily, and the LA Times consistently delivers the week’s most fun Thursday theme.',
      'Structurally it mirrors the American standard: 15×15 grids Monday through Saturday with rising difficulty, plus a large 21×21 Sunday, so skills transfer directly. The difference is editorial taste: LA Times themes embrace puns, rebuses, and light-hearted gimmicks more readily, and the fill admits contemporary slang and pop culture that stricter puzzles might reject. That makes the answer key below especially handy on theme days, when one misunderstood gimmick can block a whole quadrant.',
      'Sunday is the showcase. The big grid, the ambitious theme, the extra wordplay — weekend solvers who only do one LA Times a week should make it Sunday, with this page open for the theme entries that always look impossible until the mechanism clicks.',
    ],
    readingGuide: [
      'The Across and Down lists above give today’s complete LA Times solution: clue numbers, full clue texts, answers, and letter counts. Theme answers are usually the longest Across entries — read them as a set first, because identifying the shared trick early simplifies everything else.',
      'Check the date and day-of-week line on the card. Difficulty climbs steeply across the week, so knowing whether you are on a Wednesday or a Saturday resets expectations and strategy appropriately.',
      'Use find-in-page on the clue number to check a single entry without spoiling neighbors. On rebus days (where one square holds multiple letters), the answer lengths in the key reveal the trick — trust them over your square count.',
    ],
    tips: [
      { title: 'Spot the pun theme', body: 'LA Times loves punny themes. If two long answers end with the same kind of wordplay, assume the rest follow suit and solve the wordplay pattern rather than each clue cold.' },
      { title: 'Lean into pop culture', body: 'Movies, music, streaming shows, and California life appear constantly. Solvers who follow entertainment news have a measurable edge here versus the NYT.' },
      { title: 'Respect the weekly curve', body: 'Monday is genuinely easy and Saturday genuinely hard — harder than many expect. Schedule your ambitions accordingly and check Saturday answers freely.' },
      { title: 'Crossings first on theme days', body: 'Fill every non-theme crossing before attacking theme entries. Theme answers need exact letters; crossings supply them.' },
      { title: 'Sunday deserves time', body: 'Block out 30–45 minutes for Sunday. Read the theme entries together, name the gimmick out loud, then finish the grid with the mechanism in mind.' },
    ],
    facts: [
      ['Publisher', 'Los Angeles Times, edited by Patti Varol'],
      ['Grid', '15×15 daily; 21×21 Sunday'],
      ['Difficulty', 'Monday easy → Saturday hard; playful themes'],
      ['Flavour', 'Entertainment, lifestyle, West Coast culture'],
      ['Schedule', 'New puzzle every day'],
      ['Answer update', 'Refreshed every morning with full key'],
    ],
    closing: [
      'The LA Times daily is proof that crosswords can be rigorous and joyful at once. Keep this page bookmarked for theme days, use the solver for single-clue jams, and enjoy the sunniest grid in American puzzling.',
      'CrosswordAnswer is independent and not affiliated with the Los Angeles Times. Puzzle content belongs to its publisher; this key and guide are original editorial content.',
    ],
  },
  'latimes-mini': {
    history: [
      'The LA Times Mini packs the paper’s breezy personality into a pocket-size grid for solvers who want the daily habit in ninety seconds. It follows the same idea as the NYT Mini (a small blocked grid, everyday vocabulary, one satisfying aha) but with LA Times flavor: lighter themes, friendlier clues, and answers that skew contemporary. I use it as a palate cleanser between bigger grids.',
      'Minis live or die on momentum. With so few crossings, the first three answers decide whether you finish in a minute or stall for ten. The key above is tuned for that reality: check one entry early and the rest usually cascades.',
      'Like all minis, it is also a streak game. Daily solvers protect their run, and verifying a single uncertain letter beats losing a month-long streak to a typo.',
    ],
    readingGuide: [
      'The compact key shows every Mini answer by number and direction with letter counts. Scan it in seconds, enter what you need, and get back to your day.',
      'Confirm the date — minis change daily and yesterday’s tiny grid is easily confused with today’s. The date line on the card settles it instantly.',
      'After checking, reread the clue once. Mini setters recycle devices constantly, and each checked answer teaches a pattern that reappears within days.',
    ],
    tips: [
      { title: 'Start top-left', body: 'The first Across opens up two Downs. Prioritize it above all else — early letters compound fastest in small grids.' },
      { title: 'Prefer common words', body: 'Mini answers are everyday English. Fancy guesses are almost always wrong; the plain word is right.' },
      { title: 'Check one, solve five', body: 'Look up a single blocking entry instead of the whole key. One confirmed answer typically cracks the remaining grid.' },
      { title: 'Watch abbreviations', body: 'Short clues love abbreviations — titles, directions, organizations. Read short clues as abbreviation candidates first.' },
      { title: 'Guard the streak', body: 'Uncertain final letter? Verify it here before submitting. Streaks are motivation; protecting them is strategy.' },
    ],
    facts: [
      ['Publisher', 'Los Angeles Times'],
      ['Grid', 'Compact mini grid'],
      ['Solve time', 'Usually 1–2 minutes'],
      ['Difficulty', 'Easy, beginner-friendly'],
      ['Schedule', 'New mini every day'],
      ['Best for', 'Quick breaks, streaks, beginners'],
    ],
    closing: [
      'Small grid, small time, real satisfaction. Bookmark this Mini key for the mornings when one square refuses to cooperate, and keep the streak alive.',
      'CrosswordAnswer is independent and not affiliated with the Los Angeles Times. Puzzle content belongs to its publisher; this key and guide are original editorial content.',
    ],
  },
  'usa-today-daily': {
    history: [
      'The USA Today Crossword, edited by Erik Agard, has built its reputation on being the most welcoming major American daily. The editorial mission is explicit: puzzles for everyone, with diverse constructors, contemporary references, and cluing that avoids the musty crosswordese of older grids. It shows — USA Today answers read like 2026, not 1966, and I regularly recommend it as the daily for solvers who bounced off the NYT’s harder days.',
      'Inclusivity is the design principle. Constructors come from far broader backgrounds than traditional crossword pipelines, so the grids reference music, sports, food, internet culture, and everyday life across communities. The difficulty stays accessible on purpose: challenging enough to satisfy, never gatekeeping. That balance makes the answer key below a learning companion — checked answers teach living language rather than trivia.',
      'The puzzle appears every day, and its audience skews younger and more diverse than legacy dailies. If your household solves together, USA Today is often the grid everyone can contribute to.',
    ],
    readingGuide: [
      'Read the Across key top to bottom, then Down. USA Today themes are upbeat and discoverable — spotting two themed answers usually reveals a celebratory pattern (holidays, movements, milestones). Long entries carry the theme; solve around them first.',
      'Verify the date on the card. Daily solvers sometimes land on yesterday’s key through search results; the formatted date confirms today’s edition before you enter a single letter.',
      'Use the letter counts to settle ties. Pop-culture clues often admit two plausible answers, and the enumeration plus your crossing letters disambiguate instantly.',
    ],
    tips: [
      { title: 'Trust current culture', body: 'When an answer could be classic or contemporary, bet contemporary. USA Today deliberately weights recent music, shows, athletes, and creators.' },
      { title: 'Read theme titles', body: 'The puzzle title often hints at the theme mechanism. Read it before solving — it frames the long answers and saves real time.' },
      { title: 'Fill the fun clues first', body: 'Pop-culture and lifestyle clues are usually the most solvable entries. Bank them early for crossing letters, then tackle the drier fill.' },
      { title: 'Say slang out loud', body: 'Informal answers read naturally when spoken. If your guess sounds like something nobody says, reconsider — USA Today favors speakable language.' },
      { title: 'Solve together', body: 'This is the best major daily for group solving. Different generations know different references; combine them and the grid falls fast.' },
    ],
    facts: [
      ['Publisher', 'USA Today, edited by Erik Agard'],
      ['Mission', 'Inclusive puzzles for everyone'],
      ['Difficulty', 'Accessible daily with pop-culture flair'],
      ['Grid', 'Standard daily grid'],
      ['Schedule', 'New puzzle every day'],
      ['Best for', 'New solvers, families, culture fans'],
    ],
    closing: [
      'USA Today proves the daily crossword belongs to everyone. Solve it together, check the tricky ones above, and enjoy a grid that sounds like the world you actually live in.',
      'CrosswordAnswer is independent and not affiliated with USA Today. Puzzle content belongs to its publisher; this key and guide are original editorial content.',
    ],
  },
  'usa-today-quick': {
    history: [
      'The USA Today Quick Crossword (often called the Quick Cross) is the fastest crossword habit on this site: a tiny grid built for commutes, queues, and coffee lines. It inherits the parent paper’s inclusive voice in miniature: everyday words, friendly clues, zero intimidation. I solve it while waiting for anything; it rarely takes longer than the wait itself.',
      'Quick grids are momentum puzzles. Three confident answers create enough crossings to finish, while one wrong guess can freeze everything. Checking a single entry early is therefore optimal play, not cheating — it restores the momentum the format depends on.',
      'For beginners, the Quick is arguably the single best starting point in American crosswords: smaller than the daily, kinder than the Mini’s trickier days, and over in minutes with a genuine sense of completion.',
    ],
    readingGuide: [
      'The short key above lists every Quick answer with its clue and length. Because totals are small, find your number in seconds and enter it.',
      'Double-check the date — daily quick grids blur together in memory, and the card’s date line identifies the exact edition.',
      'Study repeats. Quick setters reuse favorite clues heavily; each answer you learn today reappears within weeks.',
    ],
    tips: [
      { title: 'Go fast, then verify', body: 'Fill everything you know in one pass, then check the remainder against the key. Quick grids reward speed first, precision second.' },
      { title: 'Expect friendly vocabulary', body: 'Answers are common words and phrases. Obscure guesses are nearly always wrong in this format.' },
      { title: 'Fix one square early', body: 'Stalled after a minute? Verify one crossing answer above. A single corrected letter restarts momentum.' },
      { title: 'Learn the repeats', body: 'Keep a note of missed short answers. Quick puzzles recycle them relentlessly, and your list becomes a cheat sheet.' },
      { title: 'Make it a habit anchor', body: 'Pair the Quick with an existing routine — morning coffee, train ride, lunch. Ninety-second habits stick; that consistency builds vocabulary for bigger grids.' },
    ],
    facts: [
      ['Publisher', 'USA Today'],
      ['Grid', 'Compact quick grid'],
      ['Solve time', 'Often under 2 minutes'],
      ['Difficulty', 'Easy, fastest habit on this site'],
      ['Schedule', 'New quick puzzle every day'],
      ['Best for', 'Commutes, beginners, streaks'],
    ],
    closing: [
      'Two minutes, one grid, one small win to start the day. Keep this Quick key handy for the square that stalls you, and let the habit compound.',
      'CrosswordAnswer is independent and not affiliated with USA Today. Puzzle content belongs to its publisher; this key and guide are original editorial content.',
    ],
  },
  'wapo-daily': {
    history: [
      'The Washington Post Daily Crossword brings the capital’s wit to grid form. Syndicated from top constructors including Evan Birnholz, one of the most inventive theme writers working today. The Post daily blends rigorous American construction with political and cultural savvy. I find it slightly looser and funnier than the NYT: themes take bigger swings, humor lands more often, and the cluing winks at news junkies without punishing everyone else.',
      'Birnholz’s influence shows in the gimmicks. Expect creative theme mechanics (letters that do unusual things, meta-flavored tricks, visual jokes in the grid) alongside clean, modern fill. Non-theme days play like a polished standard daily; theme days can be genuinely surprising. Either way the key below keeps you oriented when the trick hides.',
      'The puzzle runs daily and suits solvers who read the news. Following politics, policy, and Washington culture converts directly into answers here more than in any other American daily.',
    ],
    readingGuide: [
      'Scan Across answers first, watching the longest entries for the theme mechanism. Post themes often announce themselves through parallel structure — same word count, matching puns, mirrored gimmicks. Name the pattern, and the remaining themes solve themselves.',
      'Confirm the date and byline on the card. Guest constructors rotate through, and style varies meaningfully — a Birnholz theme day demands different expectations than a standard Monday-style grid.',
      'On gimmick days, trust the key’s letter counts over your grid squares. Rebuses and special mechanics break square-counting; the answers as listed are authoritative.',
    ],
    tips: [
      { title: 'Read the news', body: 'Current events, political figures, policy terms, and Washington personalities appear often. A daily headlines skim is legitimate crossword training for this grid.' },
      { title: 'Expect bold themes', body: 'When long answers look strange, assume a gimmick rather than errors. Look for shared oddity — extra words, odd lengths, repeated elements — and decode the mechanism.' },
      { title: 'Solve crossings aggressively', body: 'Gimmick themes need exact letters. Fill every crossing with confidence before judging theme entries; premature theme guesses waste time.' },
      { title: 'Enjoy the humor', body: 'Post clues joke more than most dailies. If a clue makes you smile, the funny reading is probably the intended one — follow it.' },
      { title: 'Compare with NYT skills', body: 'Everything learned on NYT grids transfers directly. Alternate the two dailies to double your theme-pattern exposure each week.' },
    ],
    facts: [
      ['Publisher', 'The Washington Post (incl. Evan Birnholz)'],
      ['Style', 'Witty daily with creative themes'],
      ['Difficulty', 'Medium with news-savvy edge'],
      ['Grid', 'Standard daily grid'],
      ['Schedule', 'New puzzle every day'],
      ['Best for', 'News readers, theme lovers, NYT alternates'],
    ],
    closing: [
      'Smart, funny, and plugged into the news cycle — the Post daily is a highlight of the American crossword week. Bookmark this key for gimmick days and enjoy the wit.',
      'CrosswordAnswer is independent and not affiliated with The Washington Post. Puzzle content belongs to its publisher; this key and guide are original editorial content.',
    ],
  },
  'wapo-mini': {
    history: [
      'The Washington Post Mini distills the paper’s crossword voice into a quick-hit grid: fast, modern, and free of intimidation. It is the Post’s answer to the mini craze — small enough for a coffee break, sharp enough to satisfy. I treat it as the warm-up before the Post daily; the cluing voice matches, so the Mini primes the exact mindset the bigger grid rewards.',
      'Like all minis, it punishes single errors disproportionately. One wrong letter in a tiny grid blocks multiple answers, which is why early verification matters more here than in full-size puzzles. Check boldly and finish fast.',
      'The audience is busy professionals who want the crossword pleasure without the crossword time commitment. Two minutes, done, on with the day — with a streak to protect.',
    ],
    readingGuide: [
      'Use the compact key to verify any uncertain entry by number. Totals are small enough to scan whole, so a glance resolves most stalls.',
      'Check the date line — minis update daily and consecutive editions look alike in memory. Confirm before entering.',
      'Reread checked clues once. Post Mini setters favor News-and-culture wordplay that repeats; each verified answer trains the next solve.',
    ],
    tips: [
      { title: 'Prioritize the top row', body: 'Early Across answers open up the most Downs. Solve top-down and momentum builds itself.' },
      { title: 'Think modern', body: 'Answers skew current — recent terms, familiar names, everyday language. Dated guesses rarely fit.' },
      { title: 'Verify before submitting', body: 'One uncertain letter can sink a streak. Confirm it here in seconds rather than risking the run.' },
      { title: 'Pair with the daily', body: 'Solve the Mini first as a voice warm-up, then tackle the Post daily. The shared editorial style compounds.' },
      { title: 'Track repeats', body: 'Mini clues recycle fast. A short personal list of missed answers becomes surprisingly powerful within a month.' },
    ],
    facts: [
      ['Publisher', 'The Washington Post'],
      ['Grid', 'Compact mini grid'],
      ['Solve time', 'About 2 minutes'],
      ['Difficulty', 'Easy quick solve'],
      ['Schedule', 'New mini every day'],
      ['Best for', 'Warm-ups, breaks, streaks'],
    ],
    closing: [
      'Fast, fresh, and fun — the Post Mini earns its two minutes. Keep this key open for the square that sticks, protect the streak, and step up to the daily when ready.',
      'CrosswordAnswer is independent and not affiliated with The Washington Post. Puzzle content belongs to its publisher; this key and guide are original editorial content.',
    ],
  },
  'wapo-sunday': {
    history: [
      'The Washington Post Sunday Crossword is the weekend flagship — a large 21×21 grid in the tradition of great Sunday puzzles, with an ambitious theme and room for constructors to stretch. Evan Birnholz’s Sunday work is widely admired for wedding scale to solvability: big grids that never feel like slogs because the theme carries you through. Sunday solvers who know the NYT Sunday should absolutely add this one; I often prefer the Post’s themes for sheer inventiveness.',
      'Large Sundays play differently. Theme density is higher, crossings are longer, and one cracked theme answer can open a quarter of the grid. Conversely, a misunderstood gimmick stalls everything — which is why this answer key matters most on Sundays. Check the theme entries first when stuck; the mechanism explanation hidden in them restarts the whole solve.',
      'Make it a ritual. An hour with coffee, the big grid, and this key for emergencies is among the finest cheap entertainments available.',
    ],
    readingGuide: [
      'Start with the longest Across answers in the key — read them as a set to extract the theme idea before solving anything else. Then work the grid with the mechanism in mind, verifying individual entries by number as needed.',
      'Confirm the Sunday date on the card. Sunday editions have the longest shelf life and the most search traffic, so stale-key mix-ups peak on Mondays — the date line prevents them.',
      'Solve in zones. Finish one quadrant against the key, study any missed wordplay, then move to the next. Batch verification teaches more than end-of-grid checking.',
    ],
    tips: [
      { title: 'Name the gimmick early', body: 'Read all theme answers together and state the trick in one sentence. An explicit mechanism (“each theme answer hides a state capital”) guides every subsequent guess.' },
      { title: 'Exploit long crossings', body: 'Sunday grids give long, checkable crossings. Fill every certain letter — length plus crossings makes even hard clues tractable.' },
      { title: 'Budget a real session', body: 'Plan 45–75 minutes. Rushing a Sunday guarantees frustration; patience guarantees the theme click that makes it worthwhile.' },
      { title: 'Check themes, solve fill', body: 'Verify confusing theme entries here, then solve the surrounding fill yourself. That split preserves both progress and pride.' },
      { title: 'Replay the theme', body: 'After finishing, explain the theme to someone (or write it down). Articulating the mechanism cements the pattern for future Sundays.' },
    ],
    facts: [
      ['Publisher', 'The Washington Post Sunday (Evan Birnholz)'],
      ['Grid', '21×21 large Sunday'],
      ['Difficulty', 'Medium–hard with big themes'],
      ['Typical solve', '45–75 minutes'],
      ['Schedule', 'New big puzzle every Sunday'],
      ['Best for', 'Weekend ritual, theme fans, ambitious solvers'],
    ],
    closing: [
      'Big grid, big theme, big satisfaction. Give Sunday the hour it deserves, keep this key within reach for the theme entries, and enjoy the best long-form puzzle of the American weekend.',
      'CrosswordAnswer is independent and not affiliated with The Washington Post. Puzzle content belongs to its publisher; this key and guide are original editorial content.',
    ],
  },
};

export interface CoreContent {
  sections: { h: string; paragraphs: string[] }[];
}

export const CORE_CONTENT: Record<string, CoreContent> = {
  home: {
    sections: [
      {
        h: 'Today’s Crossword Answers — All 15 Puzzles in One Place',
        paragraphs: [
          'CrosswordAnswer exists for one simple reason: no solver should have to hunt across fifteen publisher sites every morning. This homepage gathers today’s complete answer keys for the NYT daily and Mini, the Atlantic, all five Guardian crosswords, both LA Times puzzles, both USA Today puzzles, and all three Washington Post puzzles. Pick the card matching your grid and the full Across and Down solution opens in one clean, fast page.',
          'Every puzzle page follows the same trustworthy layout: the puzzle date and day of the week, the author and editor credits, total clue counts, and the complete clue-by-clue key. Answers update each morning as soon as the newest puzzle is available, so the key you see matches the grid you hold. When only one clue blocks you, use find-in-page on its number and check just that entry — no spoilers for the rest.',
          'Our readers tell us the real value is routine. Morning solvers open the same two or three puzzle pages daily, verify the entries they flagged, and study the wordplay behind each miss. Over weeks that loop compounds: the same clue devices repeat, vocabulary sticks, and grids that once needed ten checks need two. Bookmark your puzzles and let the habit do the work.',
        ],
      },
      {
        h: 'How to Use This Site: Answers, Solver, and Archive',
        paragraphs: [
          'Three tools cover every solving situation. First, the daily answer keys: complete Across and Down solutions for each of the 15 puzzles, organized by clue number with letter counts. Use them to verify a finished grid, rescue a stalled section, or learn the theme mechanism on tricky days.',
          'Second, the free crossword solver for single-clue emergencies. Type any clue, add the letters you know with ? for blanks (O?E? finds OREO), and get ranked answers from millions of archived clues in under a second. Archive matches stay on top because real historical answers beat generic guesses; broader suggestions appear below when the archive is thin.',
          'Third, the archive lookup for past puzzles. Choose any source and date to reopen stored solutions — ideal for finishing a weekend grid late, settling a debate, or replaying a favorite theme. Archive lookups run on demand rather than as indexed pages, which keeps the site fast and search results clean.',
        ],
      },
      {
        h: 'Which Crossword Should You Solve Today?',
        paragraphs: [
          'New to crosswords? Start with the Guardian Quick or USA Today Quick — gentle definitions, everyday words, two-minute finishes. Building confidence matters more than difficulty in the first month, and quick grids deliver daily wins that keep you coming back.',
          'Ready for America’s classic? The NYT daily runs Monday-easy to Saturday-hard with a big themed Sunday; the LA Times daily mirrors that curve with sunnier themes; the Washington Post daily adds witty news-savvy wordplay. Rotate two of the three to double your exposure to theme mechanics each week.',
          'Curious about cryptics? Climb the Guardian ladder: Quick for definitions, Quiptic for gentle training wordplay, daily Cryptic for the real thing, Prize for the Saturday championship. Thousands of solvers have walked exactly that path using the keys on this site.',
          'Short on time every day? Protect a Mini streak. The NYT Mini, LA Times Mini, and Washington Post Mini each take about two minutes and build the crossing-letter instincts that power every bigger grid.',
        ],
      },
      {
        h: 'Why Solvers Trust CrosswordAnswer',
        paragraphs: [
          'Accuracy comes first. Answer keys are generated from the day’s puzzle data with clue texts, answers, authors, dates, and counts shown together, so you can confirm at a glance that the key matches your edition. Anything uncertain is labeled with an error state rather than guessed.',
          'Speed and readability come second. Pages are static, lightweight, and readable on any phone — no heavy scripts between you and the answer. Clue lists use large touch targets, clear numbers, and letter counts, because most answer checks happen mid-solve on mobile.',
          'Editorial independence comes third. CrosswordAnswer is not affiliated with the NYT, Guardian, or any publisher. Our solving guides, FAQs, and tips are original content written by working solvers, and puzzle titles belong to their owners. That independence lets us recommend honestly — including telling beginners which puzzles to skip until they are ready.',
        ],
      },
    ],
  },
  solver: {
    sections: [
      {
        h: 'Crossword Solver — Solve Any Clue in Seconds',
        paragraphs: [
          'The CrosswordAnswer solver answers one question: given this clue and these letters, what fits? Type the clue exactly as printed (“Cookie brand”, “Flower?”, “[Groan]”) and optionally add what you know about the answer. Known letters go in place, unknown letters become question marks: O?E? means a four-letter answer starting with O and ending with E in the middle pattern. Press solve and ranked candidates appear instantly.',
          'Ranking is where this solver earns its keep. Archive matches — answers that real crosswords have actually used for similar clues — rank first, ordered by frequency and recency. That means OREO outranks obscure alternatives for “Cookie brand” because history says so. When the archive holds nothing strong, broader dictionary and language-model suggestions fill the gap below, clearly separated so you always know which answers carry historical weight.',
          'The letter-count chips deserve a special mention because beginners overlook them. If you know the answer is six letters but know none of them, tap 6 and the solver searches ?????? automatically. Combining a vague clue with an exact length surprisingly often surfaces the answer — length is the single most constraining fact in crosswords.',
        ],
      },
      {
        h: 'Pattern Guide: Question Marks, Lengths, and Partial Letters',
        paragraphs: [
          'The pattern language is deliberately tiny so you learn it in thirty seconds. Use A–Z for confirmed letters and ? for every unknown square. ORE? matches OREO, ORES, and OREN continuations; ????? matches any five-letter word. Case does not matter and spaces are ignored, so “NEW YORK” and “newyork” behave identically.',
          'Partial information is powerful. Even one confirmed letter halves the search space: ?REO immediately spotlights OREO and CREO-style candidates while discarding thousands of wrong words. Enter every crossing letter you trust before solving — each one multiplies the solver’s accuracy.',
          'Watch for rebuses and multi-word answers. If the clue suggests two words (“Country house” → FARMHOUSE is one word, but “Big Apple paper” → NYT is an abbreviation), try both the fused and split readings. The solver searches normalized forms, so minor spacing differences rarely block a match.',
        ],
      },
      {
        h: 'Solving Tactics That Pair With the Solver',
        paragraphs: [
          'Use the solver as a scalpel, not a crutch. The fastest improvers look up one blocking clue, enter it, and then solve the newly opened crossings themselves. Each manual crossing solved after a lookup reinforces more skill than ten passive answer reads. Reserve full-grid checking for verification after you finish.',
          'Read the clue type before typing. Straight definitions (“Huge” → VAST) solve best with minimal pattern — just the clue plus length. Cryptic-style clues (“Mixed fruit (5)”) solve best with maximum pattern — every crossing letter you have. Matching the input to the clue type doubles hit rates in our experience.',
          'Keep a miss log. Whenever the solver rescues you, jot the clue, your wrong guess, and the right answer. Reviewing that log weekly surfaces your personal blind spots — abbreviations, partial phrases, pop-culture names — and targeted review erases them within months.',
        ],
      },
      {
        h: 'Solver Accuracy, Privacy, and Limits',
        paragraphs: [
          'Archive-backed answers carry genuine evidence: each top result reflects real usage in published crosswords, often with sample clues and last-seen dates. Broader suggestions below are best-effort language matches without that pedigree — useful leads, not verdicts. Always cross-check suggestions against your crossing letters before inking anything.',
          'Privacy is simple: your clues stay in your browser session for the lookup and are not sold, profiled, or attached to an account — there is no account. The tool is free with no daily cap, on the honor system that single-clue help makes solvers stronger rather than grids meaningless.',
          'Limits are honest too. Brand-new theme gimmicks, rebuses, and puzzles published minutes ago may not yet appear in archive data. On those, the solver narrows the field and your crossings finish the job. For full daily grids, the dedicated answer pages above remain the authoritative reference.',
        ],
      },
    ],
  },
  archive: {
    sections: [
      {
        h: 'Crossword Archive — Past Answers by Source and Date',
        paragraphs: [
          'The archive answers the second-most common solver question after “what’s today’s answer?”: “what was the answer on…?” Pick any of the 15 sources, choose a calendar date, and the stored puzzle opens with its full Across and Down key — the same clean layout as the daily pages, generated on demand from stored data.',
          'Coverage spans the whole site: NYT daily and Mini, Atlantic, Guardian Quick, Cryptic, Prize, Quiptic, and Weekend, LA Times daily and Mini, USA Today daily and Quick, and Washington Post daily, Mini, and Sunday. Whether you abandoned a Saturday Prize mid-grid or want to replay a famous Sunday theme, the edition you need is a date-picker away.',
          'A deliberate design choice keeps this archive fast and search-friendly: lookups run only after you act, and selected dates never become public indexed URLs. Search engines index this single clean page instead of thousands of thin date URLs, which concentrates ranking signals and avoids duplicate-content sprawl. You get instant history without the site drowning in near-identical pages.',
        ],
      },
      {
        h: 'How to Look Up Any Past Puzzle',
        paragraphs: [
          'Choose the source first — match it to the puzzle you actually solved, since NYT and LA Times editions on the same date differ completely. Then pick the date from the calendar control and press Load Archive. The stored key renders with its title, formatted date, author and editor credits, clue counts, and every answer grouped by Across and Down.',
          'If a date returns nothing, three causes cover nearly every case: the source publishes on a different schedule (the Atlantic skips some days; the Prize is Saturdays only), the date predates our stored coverage, or a temporary feed hiccup. Try an adjacent date to confirm the source works, then retry — persistent gaps are worth reporting.',
          'Power users replay old themes from the archive as training. Load a past Thursday NYT or a past Prize, solve it cold with the answers hidden, then reveal section by section. Spaced repetition across real historical grids builds pattern recognition faster than any drill list.',
        ],
      },
      {
        h: 'Archive Strategy: Streaks, Disputes, and Study',
        paragraphs: [
          'Settle debates definitively. “Was that answer really EPEE?” The archive shows exactly what the grid said on the date in question, with clue texts intact — no relying on memory.',
          'Rescue interrupted solves. Life interrupts Saturday grids constantly; the archive lets you finish on Sunday with the authentic key rather than a stranger’s forum post of uncertain accuracy.',
          'Study deliberately. Pull one past puzzle weekly from a source slightly above your level, attempt it timed, then audit every miss against the key. Solvers who do this for three months consistently describe a full difficulty-grade jump.',
        ],
      },
    ],
  },
};

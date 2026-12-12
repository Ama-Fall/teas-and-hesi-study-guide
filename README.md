# TEAS and HESI Study Guide

Original personal practice for the ATI TEAS Version 7 and the Elsevier
HESI Admission Assessment (A2), in a "dawn library, exam morning"
identity: deep burgundy wine, cream paper, sky, mint and coral, ruled
pages, bookmark ribbons and a section clock. No gold, and deliberately
unlike the indigo NASM athlete, the green marketing studio, the teal
NHA clinic and the plum healthcare ward. Plain JavaScript and CSS, no
dependencies, works offline, saves on the device.

**Not affiliated with ATI or Elsevier. No real exam questions. A
practice percent is a study signal, not a predicted official score.**

## Which exam matters

St. Philip's Generic nursing AAS requires the **ATI TEAS, 70 percent
overall composite**, on the official program page checked Dec 11, 2026
(see `RESEARCH.md`). HESI is not named there, so TEAS mode leads and
HESI mode is a backup for other programs. Confirm requirements, dates
and registration route with the program.

## Exam modes, exactly as published

- **TEAS mode** is ATI's real structure from `reference.js`: Reading
  45 in 55 minutes, Math 38 in 57, Science 50 in 60, English and
  Language Usage 37 in 37; 170 questions, 209 minutes, scored and
  unscored pretest counts, and all 12 official subcategories with
  their scored counts. Practice by subcategory, run an untimed or
  timed section, or sit a full simulation in real order with a clock
  per section. When a section clock runs out the round moves on and
  that section cannot be reopened; leftover time never carries over.
  Timed clocks cap at the official count and scale honestly to the
  bank (at launch: 168 of 170 questions, 207 of 209 minutes, because
  English holds 35 of 37). This quiz is multiple choice only; the real
  TEAS also uses other formats, which Study says plainly.
- **HESI mode** is Elsevier's seven verified subject areas:
  Mathematics, Reading Comprehension, Vocabulary, Grammar, Biology,
  Chemistry, Anatomy and Physiology. Elsevier does not publish
  per-section counts, timing or official subcategories in the public
  pages checked, so the data keeps nulls and the screens invent
  nothing. Topic drills are labelled study topics, not a blueprint;
  timed sets and the simulation use a suggested pace of about a minute
  a question, up to 25 a section, labelled as suggested. Physics sits
  outside the sections as an honest study drill, because the 6th
  edition review contents checked do not list it.
- **Shared study**: Quick 10, a 30-question Diagnostic balanced across
  categories with results by category and a study-next pointer, Full
  Bank, Retry Missed, category rounds, and TEAS/HESI/Both plus level
  filters. Retry Missed ignores filters.

Unanswered questions at expiry are never recorded as answers; results
show how many were left and remind you the real TEAS has no guessing
penalty. Feedback shows as you go even in timed rounds, and the clock
keeps running, which the screen states.

## Learning rules carried from the other quiz sites

- Why your wrong answer is wrong, why the correct one is right, and an
  expandable why for the other choices, only after a final answer.
  Second Chance crosses a caught attempt out with no reason, no labels
  and no definition change.
- Inline tappable definitions everywhere, with the healthcare leak
  guard: before answering, choices never link when any choice holds a
  term, and stem terms that could hand over the answer are suppressed.
- Diagrams from each item's `visual` field: blank (zero text) before
  answering and on a flashcard front, labelled after, on card backs
  and in Study.
- Flashcards with flip, Know it / Still learning, shuffle, category,
  exam and level filters, keyboard and swipe.
- Experience points, lifetime levels that spending never lowers,
  coins (5 spendable XP = 1 coin), streaks, day streaks, 8 power-ups
  and a fixed-price cosmetics shop. No real money, no random boxes.
- A human-proportioned, modest student in a hoodie. Customization is
  always free: 8 skin tones, short/curly/long/braids/bald/hijab, hair
  and covering colours, body, body-shape, build and height sliders,
  and facial hair from none to full beard. The favicon and cover art
  are objects only: an answer sheet, a check and a pencil, checked
  clear at 16px.
- Bottom bar: Quiz, Study, Cards, Shop, Progress. Study holds the exam
  structure tables, comparison, St. Philip's rules, plans, diagrams,
  glossary and sources. Progress holds accuracy, history and a backup
  code. Save key `teas-hesi-quiz-save-v1`; progress keys on stable ids,
  so adding questions never wipes a save. Never clear site data without
  a backup code.

## Files

- Engine and design: `index.html`, `styles.css`, `app.js`, `data.js`
  (assembler), `sw.js`, `manifest.webmanifest`, `icon.svg` and PNG
  icons, `test-engine.js`, this README.
- Content and research, owned by their workers: `content-verbal.js`,
  `content-math.js`, `content-science.js`, `reference.js`,
  `RESEARCH.md`, `visuals.js`.

`data.js` merges the content into one clean `window.QUIZ_DATA` that a
Muse Space or another page can reuse: categories, canonical `exams`
(official nulls preserved, HESI `studyTopics` kept separate from
`subcategories`), questions with `examMap` (section, subcategory and
study topic per exam), flashcards, deduplicated glossary, reference
and sources. Mapping is tolerant: explicit section fields win, then
subcategory names and synonyms (Vocabulary Acquisition maps to ATI's
current longer name), then category.

## Tests

`node test-engine.js` loads whatever content exists, reports missing
files, and checks the economy, power-ups, free customization, figure
framing, every shop item's art, official-versus-suggested timing, the
leak guard, the full bank contract (unique stable ids, four choices,
complete why-wrong, diagrams present and blank without text), TEAS
exact counts and subcategory mapping, HESI nulls and seven sections,
honesty labels on screen, and the bottom bar order.

Not published by this build step.

## Exam tools (added Dec 11, 2026)

`exam-tools.js`, docked in the page flow so panels push choices down
instead of covering them on a phone; precached (service worker v2).

- **Basic calculator, verified against ATI, not assumed.** ATI says the
  TEAS calculator is on every question in every section, with addition,
  subtraction, multiplication, division, percent, square root, a
  decimal point, backspace, and memory keys **m+, m-, mrc, mc** (so
  MRC here, not a separate MR key; plain C/CE added, no scientific or
  graphing extras, no order of operations). Personal, phone and watch
  calculators are banned on test day, and the screen says so.
  https://help.atitesting.com/do-i-need-to-bring-a-calculator/
  https://help.atitesting.com/what-to-bring-for-an-ati-teas-in-person-exam/
- **HESI is school configurable.** No fixed Elsevier calculator rule
  was verified; Scottsdale Community College says its HESI A2 Math
  Skills module has an on-screen calculator "when allowed" and bans
  personal ones. HESI mode therefore shows it in Mathematics only,
  with that note, and claims no periodic table.
  https://www.scottsdalecc.edu/students/testing-center
- **Shared rounds** allow both tools, labelled practice. **Study**
  holds both as reference.
- **Periodic table** on TEAS chemistry questions (ATI: provided with
  the questions that need one; no formula sheet): all 118 elements,
  original rendering, atomic number, symbol, name and PubChem atomic
  weight, accessible labels, sideways scroll on a phone.
  https://pubchem.ncbi.nlm.nih.gov/periodic-table/atomic-mass/

## Resource audit (Dec 11, 2026)

Official ATI TEAS 7, Elsevier HESI A2, and St. Philip's/Alamo pages
were already the structure sources (see `RESEARCH.md` and Study
sources, URLs verbatim); a reputable college testing page was added
only for the labelled school-set HESI calculator detail. Local material
audited, not copied: `~/workspace/study/biology-2401/` McKinley-based
chapter summaries (chapters 1 to 16), the BIOL-2401 final reviews in
`~/workspace/user/files/`, `healthcare-core-facts.md`, and the existing
quiz sites' patterns. The 50 anatomy questions already cover every ATI
system plus those chapters, chemistry covers the ATI objectives, and
HESI math already holds Roman numerals, military time and household
measures, so **no questions were added or changed: still 305 questions,
150 cards, same ids, saves and answer-length audit**. No textbook,
paid or real exam text anywhere.

## Formulas and UIW (Dec 11, 2026)

`formulas.js`: 61 formulas, rules and conversions in 8 groups, mapped
by stable question id to **55 of 55 math questions** plus 10 calculation
questions elsewhere (chemistry density, coefficient, concentration, pH;
reasoning magnification; physics speed, force, wave speed, Ohm's law;
genetics Punnett chance). The card sits next to the problem, before the
choices, in every mode including timed sections and simulations:
general form only, variables defined, tappable definitions under the
question's own leak guard, the problem's numbers never plugged in, and
tests check no card contains its question's correct choice. Pure
arithmetic gets the real rule or method. **Default ON**, with a persisted
hide/show toggle (`showFormulas`, absent in older saves means on) for
exam-realistic practice, and the card says the real TEAS has no formula
sheet. Study holds the grouped formula sheet; every formula is also a
`formula-card-<id>` flashcard in a Formulas deck, appended after the
original 150, so the bank is 305 questions and 211 cards with all old
ids, markings and saves preserved. Service worker v3 precaches it.

Study also carries the University of the Incarnate Word, verified
Dec 11, 2026 on its official Traditional and ABSN pages: **ATI TEAS, not
HESI**, Proficient overall, section targets Reading 75, Math 64, Science
60, English 60; Traditional rules within twelve months, up to two
attempts a cycle three weeks apart, July 1 spring and Feb. 1 fall. The
page's own 75% pre-entry heading conflict and Feb. 6 note are flagged,
and full HESI mode stays for other schools.

## Worked solutions (Dec 11, 2026)

`solutions.js`: a detailed, plain-language worked solution for the same
65 questions (55 math plus 10 calculation science), 319 steps in all.
After a final answer it shows what the question is really asking, the
formula or rule from `formulas.js`, the problem's own numbers plugged
in, one arithmetic step per line with units and no skipped moves, the
trap behind each wrong choice taken from the question's own why-wrong
list (the picked one marked), a quick reverse or sanity check, and a
one-line remember rule, with tappable definitions throughout. Wrong
answers get it open and prominent; correct answers get it behind a
"See the full worked solution" expander; a Second Chance first attempt
reveals none of it, because teaching renders only on a recorded final
answer. Every entry carries `[expression, expected]` verify pairs and
`test-engine.js` evaluates all 340 (only the numberless scatterplot has
none), plus coverage, correct-choice and leak checks. Ids, saves and
progress untouched. Service worker v4 precaches it. Space builder:
copy `solutions.js` and this renderer behavior.

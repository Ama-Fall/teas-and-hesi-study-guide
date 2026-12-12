# TEAS + HESI quiz site research

Checked **Dec 11, 2026**. Official sources only: ATI, Elsevier, Alamo Colleges / St. Philip's College. Own words; no copied exam text or questions. Requirements change — confirm with the program before registering or paying.

`reference.js` carries the same material for the site, including machine-clear `TEAS_REFERENCE.exams.TEAS` / `.HESI` taxonomy (section > subcategories, official names) to drive site modes.

## Bottom line for this student

- St. Philip's **Generic nursing AAS requires the ATI TEAS Nursing exam, 70% overall composite, in person, score no older than 1 year from the application deadline**. HESI is not named on that page. TEAS is the primary mode; HESI is backup for other programs.
- TEAS taxonomy is exact and official. HESI counts/timing/subcategories could **not** be verified from Elsevier public text retrieved (see below), so they are `null`/`[]` in the data, not borrowed from prep sites.

## ATI TEAS Version 7 (official ATI)

170 questions, 209 minutes, 150 scored + 20 unscored pretest (unidentifiable). Order: Reading, Math, Science, English and Language Usage. Separately timed; move freely inside a section, never back into a finished one. One optional 10-minute break after Math. English only. Types: multiple choice, multiple select / select all that apply, fill-in-the-blank (numeric in outline), ordered response, hot spot. ATI recommends at least 6 weeks of prep.

| Section | Total | Scored | Unscored | Minutes | % scored |
|---|---:|---:|---:|---:|---:|
| Reading | 45 | 39 | 6 | 55 | 26 |
| Math | 38 | 34 | 4 | 57 | 23 |
| Science | 50 | 44 | 6 | 60 | 29 |
| English and Language Usage | 37 | 33 | 4 | 37 | 22 |

Subcategories (scored questions, % of scored test):

- **Reading** — Key Ideas and Details 15 (10%); Craft and Structure 9 (6%); Integration of Knowledge and Ideas 15 (10%).
  Topics (paraphrased from ATI objectives): summary, inference, directions, locating information, charts/graphs/visuals, sequence; fact vs opinion/bias, context meaning, purpose, point of view; evidence-based prediction/conclusion, comparing themes, evaluating arguments, integrating multiple sources/formats.
- **Math** — Numbers and Algebra 18 (12%); Measurement and Data 16 (11%).
  Topics: fraction/decimal/percent conversion, rational arithmetic and ordering, one-variable equations, multi-step and percent problems, estimation/rounding, proportions, ratios/rates, expressions/equations/inequalities; tables/charts/graphs, statistics, two-variable relationships, geometric quantities, standard/metric conversions.
- **Science** — Human Anatomy and Physiology 18 (12%); Biology 9 (6%); Chemistry 8 (5%); Scientific Reasoning 9 (6%).
  Topics: orientation + respiratory, cardiovascular, digestive, nervous, muscular, reproductive, integumentary, endocrine, urinary, immune, skeletal; cells, genetics/proteins, Mendel, macromolecules, microorganisms in disease; atomic structure, matter, reactions and conditions, solutions, acids/bases; measurement/tools, logic/evidence, predicting relationships, scientific method.
- **English and Language Usage** — Conventions of Standard English 12 (8%); Knowledge of Language 11 (7%); Using Language and Vocabulary to Express Ideas in Writing 10 (7%).
  Naming note: ATI's 2022 outline table calls the last row "Vocabulary Acquisition"; its objectives and current exam-details/help pages use the longer name. Site uses the longer current name, with the alias noted.
  Topics: spelling, punctuation, sentence structure; grammar for clarity, audience/purpose fit, paragraph organization; writing process, word parts.

Scoring and rules:

- Right/wrong, no partial credit, no guessing penalty.
- No universal passing score; each school sets its own minimum and may weigh GPA/other factors. ATI reports Academic Preparedness Levels — **cutoffs were only in an image on the retrieved page, so no cutoff numbers are printed in the site data** (unverified in text).
- Calculator: basic on-screen calculator in every section (not scientific/graphing); personal/phone/watch calculators prohibited. Paper version: proctor supplies one. Periodic table supplied when needed; no formula sheet.
- One blank scratch sheet or small whiteboard + two writing instruments; physical current government photo ID matching ATI account name. In-person: no grace period per ATI FAQ.
- Retakes: ATI sets no attempt limit or waiting period; the school might.
- Pricing on ATI exam-details: TEAS at ATI / PSI $120 plus tax; school-proctored priced by school. (St. Philip's TEAS page says $112 + tax, may change — see conflict below; do not quote either as the student's price without confirming registration route.)

## Elsevier HESI Admission Assessment (A2) (official Elsevier only)

Verified Dec 11, 2026:

- Elsevier's *Admission Assessment Exam Review*, 6th edition, contents in order: **Mathematics; Reading Comprehension; Vocabulary; Grammar; Biology; Chemistry; Anatomy and Physiology**. These seven are the HESI sections in `exams.HESI`.
- Elsevier describes the Admission Assessment as evaluating applicants' existing knowledge in areas important to the program.
- HESI assessments: in person or live remote proctoring, set up to meet program requirements, customizable administration times, dates, and types. So section mix/timing must be obtained from the requiring program; the retrieved Elsevier text does not state a single fixed applicant form.
- 5th edition review contents also listed Physics; 6th edition contents retrieved do not.

**Unverified from Elsevier public text retrieved — flagged, not invented:**

- Per-section question counts and minutes; total questions/minutes. The 2022 Elsevier white-paper landing page retrieved contained only a summary, not its tables, and product/review pages gave no counts. Third-party numbers were seen in search results and disagree in presentation (scored vs on-screen), so none were used.
- Official subcategories / blueprint weights: none on retrieved Elsevier pages (`subcategories: []`). Any topic drills the site adds are study topics, not an official Elsevier taxonomy, and must be labeled that way.
- Learning Style and Personality Profile: existence, item counts, timing, scored/unscored — not verified from Elsevier here.
- Critical Thinking section, pilot/unscored items, composite formula, score bands/cutoffs, calculator policy, retakes, score validity, question format.

If the parent wants HESI counts on the site, the honest routes are: (1) get Elsevier's white paper / faculty guide document itself and cite it, or (2) cite a specific requiring program's official page as that program's form, labeled as such. Do not present prep-site tables as Elsevier official.

## St. Philip's College Generic nursing AAS (official Alamo page)

Verified:

- Generic track: non-licensed students, four semesters after prerequisites, AAS in Nursing, NCLEX-RN eligible; admission twice a year, Fall/Spring starts; hybrid program type.
- Windows as printed (no years attached): **Fall regular admission Mar. 2–June 30; Spring regular admission Aug. 3–Oct. 31**.
- **ATI TEAS Nursing, overall composite 70% for consideration; testing not older than 1 year from application deadline; in person testing required.**
- Overall GPA **3.0**; at least 18 at admission; fully enrolled at St. Philip's; official transcripts from all colleges (including Alamo).
- Prerequisites complete before applying, "no exceptions," C or higher: BIOL 2401, BIOL 2402, BIOL 2420 or 2421 (science: 5-year expiration, 7 years if at St. Philip's), PSYC 2301, PSYC 2314, PHIL 2306, ENGL 1301.
- Competitive ranked selection, multicriteria including GPA, TEAS score, prerequisite courses; ties by submission date of completed application; only complete applications reviewed; first electronic submission is the one evaluated.
- Clinical: TB, yearly flu, immunizations (incl. meningococcal if under 22), AHA BLS CPR only (hands-on), drug screen after acceptance, medical insurance, background check/fingerprinting.

Conflicts / unverified — confirm with program:

1. **In person vs remote:** Generic page says in person required; SPC TEAS page describes remote ATI testing, webcam/Chrome, $112 + tax (may change). Nursing page should win, but confirm registration route and price.
2. **Oct. 31 vs Oct. 30:** Generic window ends Oct. 31; nursing landing page says "Deadline to apply is Oct. 30." Confirm exact date/year/cycle.
3. **Retakes:** not stated (attempts, wait, highest vs latest score, combining sections).
4. **Section minimums:** not stated; only 70% composite.
5. Multicriteria point values, admitted averages, acceptance of TEAS taken elsewhere for this track, exact deadline times/years: not stated on retrieved Generic page.
6. HESI: not mentioned for Generic. Do not suggest HESI substitutes.

## Study plans and test-day strategy

In `reference.js`: 8-week plan (~5–6 hrs/week, four weekday 45–60 min sessions + one weekend block, built around classes/ROTC/part-time job, blueprint-weighted, error log by subcategory, full timed practice week 7) and 2-week cram (triage, full practice day 12), plus pacing (Reading ~1.2, Math ~1.5, Science ~1.2, English 1 min/question per ATI), two-pass method, answer everything, break, ID/scratch-paper logistics.

## Sources (verbatim URLs from tools)

- https://www.atitesting.com/teas/exam-details
- https://help.atitesting.com/what-is-the-ati-teas-exam/
- https://atitesting.com/docs/default-source/teas-resources/prior-teas-versions-(old)/assessments---ati-teas/ati_teas7_content_outline.pdf
- https://help.atitesting.com/what-is-the-ati-teas-exam-and-other-faqs/
- https://help.atitesting.com/do-i-need-to-bring-a-calculator/
- https://help.atitesting.com/what-score-do-i-need-to-get-on-the-ati-teas-exam/
- https://help.atitesting.com/what-are-the-specific-content-and-sub-content-areas-of-the-ati-teas-version-7-exam/
- https://www.elsevier.com/en-in/products/hesi/hesi-exam-solutions-nursing
- https://www.us.elsevierhealth.com/admission-assessment-exam-review-9780443114090.html
- https://evolve.elsevier.com/cs/product/9780323640121?role=faculty
- https://www.elsevier.com/resources/2022-scientific-evidence-for-the-hesi-admission-assessment-a2-for-nursing-and-healthcare-education-programs
- https://www.alamo.edu/spc/academics/programs/nursing-education/nursing-generic/
- https://www.alamo.edu/spc/nursing/
- https://www.alamo.edu/spc/teas/

## Addendum Dec 11, 2026: calculator, periodic table, local audit

- ATI Help calculator page, rechecked: basic calculator on every
  question in every section; add/subtract/multiply/divide, percent,
  square root, decimal, backspace, memory m+/m-/mrc/mc; not scientific
  or graphing; personal/phone/watch banned; periodic table provided
  with questions that need one, no formula sheet.
  https://help.atitesting.com/do-i-need-to-bring-a-calculator/
  https://help.atitesting.com/what-to-bring-for-an-ati-teas-in-person-exam/
- HESI calculator remains unverified from Elsevier; college example
  added and labelled school-set: Scottsdale Community College, HESI A2
  Math Skills, on-screen calculator when allowed, personal banned.
  https://www.scottsdalecc.edu/students/testing-center
- Element data: PubChem atomic weights, all 118.
  https://pubchem.ncbi.nlm.nih.gov/periodic-table/atomic-mass/
- Local BIOL-2401 summaries/reviews and healthcare core facts audited
  for alignment only; no gaps worth padding, nothing copied, bank
  unchanged at 305.

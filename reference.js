'use strict';
/* TEAS + HESI reference, checked Dec 11, 2026, official sources only:
   ATI, Elsevier, Alamo Colleges / St. Philip's College, and the
   University of the Incarnate Word.
   Own words throughout; no copied exam text or questions.
   Requirements change. Confirm with the program before registering.

   Honesty rule baked into the data: ATI publishes a full TEAS taxonomy
   with counts, so TEAS below is exact. The Elsevier public pages
   retrieved on Dec 11, 2026 name the HESI Admission Assessment subject
   areas but did not expose per-section question counts, timing,
   official subcategories, a calculator rule, or learning-style /
   personality-profile details in their text. Those HESI fields are
   null / empty and flagged, never filled in from prep sites.
   Works in the browser (window) and in Node tests (globalThis). */
(function (root) {
  root.TEAS_REFERENCE = {
    checked: '2026-12-11',
    exams: {
      TEAS: {
        id: 'teas',
        title: 'ATI TEAS Version 7',
        totalQuestions: 170, scoredQuestions: 150, unscoredQuestions: 20,
        totalMinutes: 209, breakMinutes: 10,
        breakNote: 'One optional 10-minute break after Math.',
        orderNote: 'Sections run Reading, Math, Science, then English and Language Usage. Each section is timed on its own; you can move around inside a section, but you cannot go back once you finish it.',
        sections: [
          { id: 'teas-reading', title: 'Reading', questions: 45, scoredQuestions: 39, unscoredQuestions: 6, minutes: 55, percentOfScored: 26,
            subcategories: [
              { id: 'teas-reading-key-ideas-and-details', title: 'Key Ideas and Details', questions: 15, percentOfScored: 10 },
              { id: 'teas-reading-craft-and-structure', title: 'Craft and Structure', questions: 9, percentOfScored: 6 },
              { id: 'teas-reading-integration-of-knowledge-and-ideas', title: 'Integration of Knowledge and Ideas', questions: 15, percentOfScored: 10 }
            ] },
          { id: 'teas-math', title: 'Math', questions: 38, scoredQuestions: 34, unscoredQuestions: 4, minutes: 57, percentOfScored: 23,
            subcategories: [
              { id: 'teas-math-numbers-and-algebra', title: 'Numbers and Algebra', questions: 18, percentOfScored: 12 },
              { id: 'teas-math-measurement-and-data', title: 'Measurement and Data', questions: 16, percentOfScored: 11 }
            ] },
          { id: 'teas-science', title: 'Science', questions: 50, scoredQuestions: 44, unscoredQuestions: 6, minutes: 60, percentOfScored: 29,
            subcategories: [
              { id: 'teas-science-human-anatomy-and-physiology', title: 'Human Anatomy and Physiology', questions: 18, percentOfScored: 12 },
              { id: 'teas-science-biology', title: 'Biology', questions: 9, percentOfScored: 6 },
              { id: 'teas-science-chemistry', title: 'Chemistry', questions: 8, percentOfScored: 5 },
              { id: 'teas-science-scientific-reasoning', title: 'Scientific Reasoning', questions: 9, percentOfScored: 6 }
            ] },
          { id: 'teas-english-and-language-usage', title: 'English and Language Usage', questions: 37, scoredQuestions: 33, unscoredQuestions: 4, minutes: 37, percentOfScored: 22,
            subcategories: [
              { id: 'teas-english-conventions-of-standard-english', title: 'Conventions of Standard English', questions: 12, percentOfScored: 8 },
              { id: 'teas-english-knowledge-of-language', title: 'Knowledge of Language', questions: 11, percentOfScored: 7 },
              { id: 'teas-english-using-language-and-vocabulary', title: 'Using Language and Vocabulary to Express Ideas in Writing', questions: 10, percentOfScored: 7,
                note: 'ATI Version 7 content outline table also labels this row Vocabulary Acquisition; its objectives and current exam-details page use the longer name above.' }
            ] }
        ]
      },
      HESI: {
        id: 'hesi',
        title: 'Elsevier HESI Admission Assessment (A2)',
        totalQuestions: null, totalMinutes: null,
        countsPublishedInSourcesChecked: false,
        note: 'Subject areas below are the chapters Elsevier lists for its Admission Assessment Exam Review, 6th edition. Per-section counts, timing, and official subcategories were not in the text of the Elsevier public pages retrieved Dec 11, 2026, so they are null or empty here. Elsevier says HESI delivery can be set up to meet program requirements, in person or with live remote proctoring, with customizable administration times, dates, and types. Get the exact section list, counts, timing, calculator rule, and score rule from the program requiring the exam.',
        sections: [
          { id: 'hesi-mathematics', title: 'Mathematics', questions: null, minutes: null, subcategories: [], subcategoriesPublishedInSourcesChecked: false },
          { id: 'hesi-reading-comprehension', title: 'Reading Comprehension', questions: null, minutes: null, subcategories: [], subcategoriesPublishedInSourcesChecked: false },
          { id: 'hesi-vocabulary', title: 'Vocabulary', questions: null, minutes: null, subcategories: [], subcategoriesPublishedInSourcesChecked: false },
          { id: 'hesi-grammar', title: 'Grammar', questions: null, minutes: null, subcategories: [], subcategoriesPublishedInSourcesChecked: false },
          { id: 'hesi-biology', title: 'Biology', questions: null, minutes: null, subcategories: [], subcategoriesPublishedInSourcesChecked: false },
          { id: 'hesi-chemistry', title: 'Chemistry', questions: null, minutes: null, subcategories: [], subcategoriesPublishedInSourcesChecked: false },
          { id: 'hesi-anatomy-and-physiology', title: 'Anatomy and Physiology', questions: null, minutes: null, subcategories: [], subcategoriesPublishedInSourcesChecked: false }
        ],
        unverifiedFromElsevier: [
          'Learning Style section: existence, item count, timing, and whether it is scored were not verified on the Elsevier pages retrieved.',
          'Personality Profile section: existence, item count, timing, and whether it is scored were not verified on the Elsevier pages retrieved.',
          'Critical Thinking and Physics sections, pilot or unscored items, composite-score formula, score bands, calculator policy, retakes, and score validity were not verified on the Elsevier pages retrieved.'
        ]
      }
    },
    reference: [
      { id: 'comparison', title: 'TEAS vs HESI A2, and which one matters here', groups: [
        { title: 'The short version', items: [
          '**St. Philip\'s Generic nursing AAS asks for the ATI TEAS Nursing exam, not HESI**, on the official program page checked Dec 11, 2026. Study TEAS first. Use HESI mode only if another program on your list requires it.',
          '**TEAS is one fixed exam:** 170 questions, 209 minutes, four separately timed sections in a set order.',
          '**HESI A2 is program shaped:** Elsevier describes delivery set up to meet program requirements. The exact sections and timing for a given applicant must come from that program.',
          '**Overlap is real:** reading, math, grammar and vocabulary, biology, chemistry, and anatomy and physiology help on both. TEAS folds the sciences into one Science section and adds Scientific Reasoning; Elsevier\'s review book treats Biology, Chemistry, and Anatomy and Physiology as separate subject areas.',
          '**University of the Incarnate Word is TEAS too, not HESI**, on both its Traditional and Accelerated BSN pages checked Dec 11, 2026. HESI mode stays full size here anyway, for any other school on your list that does ask for it.',
          'Requirements change. **Confirm with the program** before you pay for either exam.'
        ] },
        { title: 'Scoring, without the myths', items: [
          '**TEAS:** 150 scored questions plus 20 unscored pretest questions you cannot identify. Each question is right or wrong, with no partial credit and no guessing penalty, so never leave one blank.',
          '**TEAS has no universal passing score.** ATI says each school sets its own minimum and may weigh GPA and other factors. ATI also reports Academic Preparedness Levels; the level cutoffs were in an image, not text, on the page retrieved, so this site does not print cutoff numbers.',
          '**HESI:** no composite formula, score band, or passing score was verified from the Elsevier public text retrieved. Do not trust a single national HESI cutoff quoted by a prep site; ask the program.',
          'A practice percent on this site is a study signal, not a predicted official score.'
        ] }
      ] },
      { id: 'teas-taxonomy', title: 'ATI TEAS Version 7: exact sections and subcategories', groups: [
        { title: 'Reading: 45 questions, 55 minutes (39 scored, 6 unscored, 26%)', items: [
          '**Key Ideas and Details: 15 scored, 10%.** Summaries, inferences, written directions, finding specific information, charts and graphs, and sequence.',
          '**Craft and Structure: 9 scored, 6%.** Fact versus opinion and bias, word meaning from context, author purpose, and point of view.',
          '**Integration of Knowledge and Ideas: 15 scored, 10%.** Evidence based predictions and conclusions, comparing themes, judging an argument, and combining data from more than one source or format.',
          'Pace: about **1.2 minutes per question**, passages included. Read the question stem with purpose; do not reread a whole passage for a detail you can locate.'
        ] },
        { title: 'Math: 38 questions, 57 minutes (34 scored, 4 unscored, 23%)', items: [
          '**Numbers and Algebra: 18 scored, 12%.** Fractions, decimals and percents, rational number arithmetic and ordering, one variable equations, multi step and percent problems, estimation and rounding, proportions, ratios and rates, expressions, equations and inequalities.',
          '**Measurement and Data: 16 scored, 11%.** Tables, charts and graphs, basic statistics, relationships between two variables, geometric quantities, and standard and metric conversions.',
          'Pace: about **1.5 minutes per question**, the most generous section. **No formula sheet** is provided, so geometry and conversion formulas have to be in memory.',
          '**Calculator:** a basic on-screen calculator is built into every section. Personal, phone, and watch calculators are not allowed. It is not scientific or graphing.'
        ] },
        { title: 'Science: 50 questions, 60 minutes (44 scored, 6 unscored, 29%)', items: [
          '**Human Anatomy and Physiology: 18 scored, 12%.** General orientation plus respiratory, cardiovascular, digestive, nervous, muscular, reproductive, integumentary, endocrine, urinary, immune, and skeletal systems. This is the single biggest subcategory on the exam, tied with Numbers and Algebra.',
          '**Biology: 9 scored, 6%.** Cells, genetic material and proteins, Mendelian inheritance, macromolecules, and microorganisms in disease.',
          '**Chemistry: 8 scored, 5%.** Atomic structure, properties and changes of matter, reactions and what affects them, solutions, and acids and bases. A periodic table is supplied with questions that need one.',
          '**Scientific Reasoning: 9 scored, 6%.** Measurement and tools, logic and evidence, predicting relationships, and interpreting an investigation.',
          'Pace: about **1.2 minutes per question**. Most items reward fast recall plus one reasoning step, not long calculation.'
        ] },
        { title: 'English and Language Usage: 37 questions, 37 minutes (33 scored, 4 unscored, 22%)', items: [
          '**Conventions of Standard English: 12 scored, 8%.** Spelling, punctuation, and correct sentence structure.',
          '**Knowledge of Language: 11 scored, 7%.** Grammar for clarity, language that fits an audience and purpose, and organized paragraphs.',
          '**Using Language and Vocabulary to Express Ideas in Writing: 10 scored, 7%.** The writing process and word meaning from word parts. ATI\'s outline table also calls this row Vocabulary Acquisition.',
          'Pace: **1 minute per question**, the tightest section. Decide, mark, move.'
        ] },
        { title: 'Format', items: [
          'Question types include **multiple choice, multiple select, fill in the blank, ordered response, and hot spot**. This quiz is multiple choice, so also look at ATI\'s own practice material to see the other formats before test day.',
          'One optional **10-minute break after Math**. English only, per ATI.',
          'ATI recommends allowing **at least 6 weeks** to prepare.'
        ] }
      ] },
      { id: 'hesi-taxonomy', title: 'Elsevier HESI Admission Assessment (A2): what is verified, what is not', groups: [
        { title: 'Verified from Elsevier, Dec 11, 2026', items: [
          'Elsevier\'s Admission Assessment Exam Review, 6th edition, covers **Mathematics, Reading Comprehension, Vocabulary, Grammar, Biology, Chemistry, and Anatomy and Physiology**, in that chapter order.',
          'Elsevier presents the Admission Assessment as a way for programs to judge applicants\' existing knowledge in areas important to the program.',
          'Elsevier says HESI assessments can be delivered **in person or with live remote proctoring**, set up to meet program requirements, with customizable administration times, dates, and types. That is why one school\'s HESI day may not match another\'s.',
          'The 5th edition review book also listed Physics; the 6th edition contents retrieved do not. If a program lists Physics, ask it exactly what it requires.'
        ] },
        { title: 'Not verified from Elsevier public text retrieved', items: [
          '**Per-section question counts and minutes:** not printed here, because the Elsevier pages retrieved did not expose them in text. Prep sites disagree with each other, so borrowing their numbers would be guessing.',
          '**Official subcategories:** none were published on the Elsevier pages retrieved. Topic drills on this site are study topics, not an official Elsevier blueprint.',
          '**Learning Style and Personality Profile:** often mentioned elsewhere, but their existence, length, and scoring were not verified from Elsevier here. If your program includes profile sections, ask whether they count toward admission before spending study time on them.',
          '**Calculator:** no fixed Elsevier rule was verified here, and college pages show it is school set. Scottsdale Community College says for its HESI A2 Math Skills module that when allowed, an on-screen calculator is available in the test program, and personal calculators are not allowed. That is why HESI mode here shows the calculator in Mathematics only, with a warning to practise without it too.',
          '**Critical thinking section, pilot items, composite formula, retakes, and score validity:** unverified from Elsevier here. Get all of it in writing from the requiring program.'
        ] },
        { title: 'How to use HESI mode honestly', items: [
          'Drill the seven verified subject areas, timed at roughly a minute a question as a **study pace you choose**, not as an official limit.',
          'Once a program gives you its section list and timing, study only those sections and rebuild your timed sets to match.'
        ] }
      ] },
      { id: 'st-philips', title: 'St. Philip\'s College Generic nursing AAS', groups: [
        { title: 'Verified on the official Generic program page, Dec 11, 2026', items: [
          '**Exam:** ATI TEAS Nursing assessment. **Overall composite 70%** is required to be considered.',
          '**Age of score:** testing must not be older than **1 year from the application deadline**. **In person testing required**, per the Generic page.',
          '**Application windows as printed:** Fall regular admission **Mar. 2 to June 30**; Spring regular admission **Aug. 3 to Oct. 31**. The page does not attach years to those windows.',
          'Admission runs **twice each academic year**, with starts in Fall or Spring. The generic track is for non-licensed students and runs four semesters after prerequisites.',
          '**Overall GPA 3.0** is listed. Prerequisites must be complete before applying, with no exceptions stated: BIOL 2401, BIOL 2402, BIOL 2420 or 2421, PSYC 2301, PSYC 2314, PHIL 2306, and ENGL 1301, each C or higher. The science courses carry a 5-year expiration, 7 years if completed at St. Philip\'s.',
          'Selection is **competitive and ranked** by a multicriteria system including GPA, TEAS score, and prerequisite courses. Meeting 70% makes you eligible for consideration; it does not guarantee a seat.',
          'At least 18 at admission, fully enrolled at St. Philip\'s, official transcripts from all colleges attended, plus clinical items such as immunizations and American Heart Association Basic Life Support CPR.'
        ] },
        { title: 'Conflicts and gaps: confirm with the program', items: [
          '**Remote versus in person conflict:** the college TEAS page describes remote testing through ATI and a $112 plus tax price that may change, while the Generic nursing page says in person testing required. Follow the nursing program, and confirm before registering.',
          '**Deadline conflict:** the nursing landing page says the deadline to apply is Oct. 30, while the Generic page prints a Spring window ending Oct. 31. Confirm the exact date and year for your cycle.',
          '**Retakes not stated** on the Generic page: no attempt limit, waiting period, or rule for which score counts. ATI itself sets no attempt limit or waiting period but warns your school might.',
          '**Section minimums not stated:** only the 70% overall composite appears. Do not assume a low Science score is safe, because TEAS score also feeds ranking.',
          'Exact multicriteria points, admitted-student averages, and whether a TEAS taken elsewhere is accepted for this track were not stated on the Generic page retrieved.',
          'Requirements change. **Confirm with the program** for your cycle; this page was checked Dec 11, 2026.'
        ] }
      ] },
      { id: 'uiw', title: 'University of the Incarnate Word (UIW) BSN: TEAS, not HESI', groups: [
        { title: 'Verified on UIW official pages, Dec 11, 2026', items: [
          '**Exam: the ATI TEAS on both tracks.** The Traditional BSN admissions page says all applicants are required to take the ATI TEAS, and the Accelerated BSN (ABSN) requirements page requires the TEAS as well. **HESI is not the UIW exam**; HESI mode on this site is for other schools that ask for it.',
          '**Minimum overall: Proficient or higher**, stated the same way on both tracks.',
          '**Section targets, both tracks: Reading 75, Math 64, Science 60, English 60.** Targets, not printed hard floors: the total and the individual sections are both evaluated, and missing a section target may mean supplemental academic success support assignments before the program starts.',
          '**Traditional page rules:** scores dated **within twelve months** before application submission; **up to two attempts per application cycle**, at least **three weeks apart**; both attempts submitted, the highest composite used, with priority noted for high scores on the first attempt; TEAS completed before the application.',
          '**Traditional deadlines as printed: July 1 for spring entry, Feb. 1 for fall entry.** No years attached, so confirm your cycle.',
          'The ABSN requirements page prints the same Proficient minimum and the same four section targets, but not the attempt limit, score age or deadlines, so do not carry the Traditional rules over without asking ABSN admissions.'
        ] },
        { title: 'Conflicts on the page itself: confirm with UIW', items: [
          '**75 percent heading conflict:** the Traditional page heads the section with a score of **75% or higher on the Pre-Entry Assessment**, then directly below sets the minimum total at **Proficient or higher**, and its not-considered list also says proficient or higher. Those are not the same bar. Ask UIW BSN admissions which one governs before you plan around either.',
          '**Deadline conflict:** the top of the page says Feb. 1 for fall entry, while a later note about applying to the university first prints July 1 or **Feb. 6**. Confirm the exact date for your cycle.',
          'UIW also says all test score requirements are subject to change. **Confirm with the program**; this was checked Dec 11, 2026.'
        ] }
      ] },
      { id: 'study-plan-8-week', title: '8-week TEAS plan for a busy prerequisite student', groups: [
        { title: 'The weekly shape', items: [
          'Built for classes, ROTC, and a part-time job: **four 45 to 60 minute weekday sessions plus one longer weekend block**, roughly 5 to 6 hours a week. Protect sleep and PT; a missed day moves, it does not double.',
          'Every session: 10 minutes of flashcards from past misses, 30 minutes of new timed questions, then review every miss and write why the wrong choice was wrong.',
          'Weight time by the blueprint: Science and Reading first, Math next, English in short frequent sets. Anatomy and physiology deserves the most science time.',
          'Keep one error log by subcategory. Study the subcategory that is costing points, not the one that feels good.'
        ] },
        { title: 'Weeks 1 to 8', items: [
          '**Week 1:** one timed set per section to get a baseline. Learn the section order, pacing, and on-screen calculator limits. Start the error log.',
          '**Week 2:** Human Anatomy and Physiology systems, part one, plus Numbers and Algebra drills.',
          '**Week 3:** Anatomy and physiology, part two, plus Reading key ideas and integration. One full Reading section timed.',
          '**Week 4:** Biology and Chemistry, plus Measurement and Data, conversions, and geometry formulas from memory.',
          '**Week 5:** Scientific Reasoning and English conventions. One full Science section timed; fix the top two error-log categories.',
          '**Week 6:** Reading craft and structure, Knowledge of Language, and vocabulary word parts. One full Math section timed.',
          '**Week 7:** one full timed practice exam in real order with the 10-minute break after Math, ideally on a non-PT morning. Spend the rest of the week only on its misses.',
          '**Week 8:** light mixed sets, flashcards, formula and conversion recall, and test-day logistics. No new heavy content in the last two days.'
        ] }
      ] },
      { id: 'study-plan-2-week', title: '2-week cram, if the date is already set', groups: [
        { title: 'Rules for a cram that still works', items: [
          'About **90 minutes on class or work days, one half day each weekend**. ATI recommends at least 6 weeks, so a cram is triage, not a plan to choose on purpose.',
          '**Days 1 to 2:** baseline timed sets in all four sections and an error log. Cut anything you already score well on.',
          '**Days 3 to 6:** anatomy and physiology, then biology, chemistry, and scientific reasoning, with 20 minutes of math daily.',
          '**Days 7 to 9:** math formulas, conversions, percents, ratios and data, plus one timed Reading section.',
          '**Days 10 to 11:** English rules and word parts in fast sets, plus Reading argument and evidence questions.',
          '**Day 12:** full timed practice in real order. **Day 13:** only its misses and flashcards. **Day 14:** light review, ID and route ready, early night.',
          'If practice composites sit well below your program minimum, moving the test date may beat burning an attempt. Check the program retake rule first, because St. Philip\'s page does not state one.'
        ] }
      ] },
      { id: 'exam-tools', title: 'Calculator and periodic table: what the real exams give you', groups: [
        { title: 'TEAS, per ATI (checked Dec 11, 2026)', items: [
          '**Basic on-screen calculator on every question in every section**, opened from the icon next to the timer, not just in Math. Keys per ATI: addition, subtraction, multiplication, division, percent, square root, decimal point, backspace, and memory keys **m+, m-, mrc, mc**. It is not scientific or graphing, which is exactly the key set built into this site (plus plain clear keys).',
          '**No personal calculator:** personal, phone, and calculator-watch calculators are not allowed for any TEAS, at home or in person. Paper version: the proctor hands one out. Practise with the on-screen one here so the keys are familiar under a clock.',
          '**Periodic table provided with the questions that need one; no formula sheet.** Formulas and conversions have to be in memory. The table here shows on chemistry questions and in Study, with atomic numbers, symbols, names, and PubChem atomic weights.',
          'Basic-calculator habits worth drilling: it works left to right with no order of operations, percent after plus or minus means a percent of the first number, and M+ then MRC parks an intermediate answer instead of retyping it.'
        ] },
        { title: 'HESI A2: school configurable, confirm yours', items: [
          'Elsevier public pages checked did not state one fixed calculator rule, and colleges differ. **Scottsdale Community College** (Maricopa) lists its HESI A2 Math Skills module with an on-screen calculator when allowed, personal calculators not allowed, scratch paper provided. Treat that as one college example, not a national rule.',
          'So HESI mode here offers the calculator in **Mathematics only**, never claims a periodic table, and you should confirm sections, timing, calculator, and score rules with the program requiring the exam.'
        ] },
        { title: 'What this bank was checked against', items: [
          'Structure and topics: **ATI TEAS Version 7** official details and content outline, **Elsevier** Admission Assessment subject areas, and the **St. Philip\'s / Alamo Colleges** nursing pages below. Reputable college testing pages were used only where labelled, for school-set HESI details.',
          'Your own local study material was audited for alignment, not copied: BIOL-2401 anatomy and physiology chapter summaries and final review (chapters 1 to 16: orientation, atoms and molecules, cell, tissue, integumentary, skeletal, muscle, nervous and senses) and the healthcare core facts list (vitals, organ systems, blood and acid-base, fluids and kidneys, terminology). The anatomy questions already cover every ATI system plus those chapters, so no questions were padded in; all questions here stay fresh and original, with no textbook, paid, or real exam text.',
          'Element data: **PubChem periodic table** (U.S. National Library of Medicine). Atomic weights for elements with no stable isotope are the isotope values PubChem lists; the exam table may round differently, so read the tile you are given on the day.'
        ] }
      ] },
      { id: 'test-day', title: 'Test-day strategy', groups: [
        { title: 'Pacing', items: [
          '**Reading 45 in 55, Math 38 in 57, Science 50 in 60, English 37 in 37.** Check the clock at the halfway question of each section, not after every item.',
          'Two-pass method inside a section: answer what you know, flag the rest, return with leftover time. You can move within a section, never back into a finished one.',
          '**No guessing penalty and no partial credit:** fill every question, including a best guess on multiple select and fill in the blank.',
          'Use the **10-minute break after Math** even if you feel fine. Water and a reset beat rereading notes you cannot bring in anyway.'
        ] },
        { title: 'Logistics, per ATI', items: [
          'Bring a **physical, current, government-issued photo ID** whose first and last name match your ATI account, plus your ATI login.',
          'One blank sheet of scratch paper or a small whiteboard and two writing instruments. No phone, smartwatch, notes, personal calculator, drinks, or snacks at the desk.',
          'In-person exams start together with no grace period, per ATI, so arrive early. Confirm your site rules when you register.',
          'For St. Philip\'s, confirm **in person** registration and that the score will still be within 1 year of the application deadline before you pay.'
        ] }
      ] }
    ],
    sources: [
      { label: 'ATI, TEAS Exam Details', url: 'https://www.atitesting.com/teas/exam-details' },
      { label: 'ATI Help, What Is the ATI TEAS Exam (content specifications table)', url: 'https://help.atitesting.com/what-is-the-ati-teas-exam/' },
      { label: 'ATI, TEAS Version 7 Content Outline (2022 PDF)', url: 'https://atitesting.com/docs/default-source/teas-resources/prior-teas-versions-(old)/assessments---ati-teas/ati_teas7_content_outline.pdf' },
      { label: 'ATI Help, TEAS Exam FAQs', url: 'https://help.atitesting.com/what-is-the-ati-teas-exam-and-other-faqs/' },
      { label: 'ATI Help, Can I Use a Calculator on the ATI TEAS', url: 'https://help.atitesting.com/do-i-need-to-bring-a-calculator/' },
      { label: 'ATI Help, What TEAS Score Do I Need', url: 'https://help.atitesting.com/what-score-do-i-need-to-get-on-the-ati-teas-exam/' },
      { label: 'ATI Help, TEAS Content Areas and Question Counts', url: 'https://help.atitesting.com/what-are-the-specific-content-and-sub-content-areas-of-the-ati-teas-version-7-exam/' },
      { label: 'Elsevier, HESI Exam Solutions for Nursing', url: 'https://www.elsevier.com/en-in/products/hesi/hesi-exam-solutions-nursing' },
      { label: 'Elsevier, Admission Assessment Exam Review, 6th edition', url: 'https://www.us.elsevierhealth.com/admission-assessment-exam-review-9780443114090.html' },
      { label: 'Elsevier Evolve, Admission Assessment Exam Review, 5th edition (listed Physics)', url: 'https://evolve.elsevier.com/cs/product/9780323640121?role=faculty' },
      { label: 'Elsevier, 2022 Scientific Evidence for the HESI Admission Assessment (A2), landing page', url: 'https://www.elsevier.com/resources/2022-scientific-evidence-for-the-hesi-admission-assessment-a2-for-nursing-and-healthcare-education-programs' },
      { label: "St. Philip's College, Nursing Generic (Alamo Colleges)", url: 'https://www.alamo.edu/spc/academics/programs/nursing-education/nursing-generic/' },
      { label: "St. Philip's College, Nursing Education (Alamo Colleges)", url: 'https://www.alamo.edu/spc/nursing/' },
      { label: "St. Philip's College, TEAS Test page (Alamo Colleges)", url: 'https://www.alamo.edu/spc/teas/' },
      { label: 'ATI Help, What to Bring to an In-Person TEAS Exam (calculator in every section)', url: 'https://help.atitesting.com/what-to-bring-for-an-ati-teas-in-person-exam/' },
      { label: 'Scottsdale Community College Testing Center, HESI A2 (on-screen calculator when allowed; one college example)', url: 'https://www.scottsdalecc.edu/students/testing-center' },
      { label: 'University of the Incarnate Word, Bachelor of Science in Nursing tracks and admission requirements', url: 'https://nursing-and-health-professions.uiw.edu/admissions/undergraduate-programs/nursing.html' },
      { label: 'University of the Incarnate Word, ABSN Admission Requirements', url: 'https://absn.uiw.edu/admissions/requirements/' },
      { label: 'PubChem, Periodic Table of Elements: Atomic Weight (U.S. National Library of Medicine)', url: 'https://pubchem.ncbi.nlm.nih.gov/periodic-table/atomic-mass/' },
      { label: 'OpenStax, free peer-reviewed textbooks (Anatomy and Physiology, Biology, Chemistry, Elementary Algebra used as fact references)', url: 'https://openstax.org/blog/k12-science-collection' },
      { label: 'Purdue OWL, Grammar (grammar and punctuation rules)', url: 'https://owl.purdue.edu/owl/general_writing/grammar' },
      { label: 'Susan Mac Leod, Human Physiology: A Student\'s Open Path to Understanding the Body, LibreTexts (Creative Commons Attribution 4.0; standard physiology facts changed and restated as original practice)', url: 'https://bio.libretexts.org/Workbench/Human_Physiology%3A_A_Students_Open_Path_to_Understanding_the_Body/00%3A_Front_Matter/04%3A_Licensing' }
    ]
  };
})(typeof window !== 'undefined' ? window : globalThis);

'use strict';
/* Engine + data-contract tests. Run: node test-engine.js
   Loads whatever content files exist and reports missing ones
   instead of pretending; engine tests run on synthetic data either
   way, contract tests run on the real bank when it is present. */
const fs = require('fs');
const path = require('path');
globalThis.window = globalThis;
let passed = 0, failed = 0;
function ok(cond, name) {
  if (cond) { passed++; } else { failed++; console.log('FAIL', name); }
}
function eq(a, b, name) { ok(JSON.stringify(a) === JSON.stringify(b), name + ' (got ' + JSON.stringify(a) + ')'); }
const FILES = ['content-verbal.js', 'content-math.js', 'content-science.js', 'reference.js', 'visuals.js', 'formulas.js', 'solutions.js'];
const missing = [];
for (const f of FILES) {
  const p = path.join(__dirname, f);
  if (fs.existsSync(p)) eval(fs.readFileSync(p, 'utf8')); else missing.push(f);
}
eval(fs.readFileSync(path.join(__dirname, 'data.js'), 'utf8'));
const C = require('./app.js');
const DATA = C.normalizeData(globalThis.QUIZ_DATA);
if (missing.length) console.log('MISSING (contract tests for these skipped):', missing.join(', '));

/* ---- save, levels, economy ---- */
ok(C.SAVE_KEY === 'teas-hesi-quiz-save-v1', 'save key');
let s = C.defaultSave();
ok(s.lifetimeXP === 0 && C.levelInfo(0).level === 1, 'fresh save');
ok(C.levelInfo(100).level === 2 && C.levelInfo(99).level === 1, 'level thresholds');
let r = C.applyAnswer(s, true, 'q1', '2026-12-11');
ok(r.xp === 10 && r.coins === 5 && s.streak === 1, 'correct pays 10 XP 5 coins');
C.applyAnswer(s, false, 'q2', '2026-12-11');
ok(s.missed.includes('q2') && s.streak === 0, 'wrong records missed');
C.applyAnswer(s, true, 'q2', '2026-12-12');
ok(!s.missed.includes('q2') && s.dailyStreak === 2, 'retry clears missed, daily streak');
const beforeLevel = C.levelInfo(s.lifetimeXP).level;
C.exchangeXP(s, 'all');
ok(C.levelInfo(s.lifetimeXP).level === beforeLevel, 'spending never lowers level');
s.coins = 1000;
ok(C.buyItem(s, 'top-sky').ok && s.equipped.top === 'top-sky', 'buy and wear');
ok(!C.buyItem(s, 'top-sky').ok, 'no double buy');
ok(C.SHOP_ITEMS.length >= 60 && C.POWER_UPS.length === 8, 'shop size');
ok(C.SHOP_ITEMS.every(i => !/gold/i.test(i.name)), 'no gold cosmetics');
ok(C.decodeBackup(C.encodeBackup(s)).coins === s.coins, 'backup round trip');
ok(C.decodeBackup('nonsense') === null, 'bad backup rejected');
ok(C.sanitizeSave({ coins: 'x', appearance: { skin: 'nope', build: 999 } }).appearance.build === 100,
   'sanitize clamps sliders');

/* ---- power-ups: Second Chance and eliminations never leak ---- */
s = C.defaultSave();
ok(C.activatePowerUp(s, 'second-chance').ok && s.activeEffects.secondChance, 'arm second chance');
ok(C.useElimination(s, 'fifty-fifty', 4, 2, [], () => 0.5).removed.every(i => i !== 2),
   'elimination never removes correct');
s = C.defaultSave();
ok(C.useElimination(s, 'fifty-fifty', 4, 2, [0]).removed.length === 1,
   'elimination leaves a wrong choice standing after a crossed-out attempt');

/* ---- free customization ---- */
s = C.defaultSave(); const coins = s.coins;
for (const [k, v] of [['skin', 'tone-1'], ['hairStyle', 'hijab'], ['body', 'feminine'],
                      ['bodyShape', 100], ['build', 100], ['height', 0], ['facialHair', 'full-beard']])
  ok(C.setAppearance(s, k, v).ok, 'free ' + k);
ok(s.coins === coins, 'customization costs nothing');
for (const style of ['short', 'curly', 'long', 'braids', 'bald', 'hijab']) {
  C.setAppearance(s, 'hairStyle', style);
  const svg = C.characterSVG(s.equipped, { uid: 't' + style, appearance: s.appearance });
  ok(svg.startsWith('<svg') && !/NaN|undefined/.test(svg), 'character renders: ' + style);
}
for (const body of ['masculine', 'neutral', 'feminine'])
  for (const build of [0, 40, 100]) for (const height of [0, 90, 100]) {
    const g = C.appearanceGeometry({ body, build, height, bodyShape: 100 });
    ok(g.measures.arms * g.height <= 175, `figure stays in frame ${body} ${build} ${height}`);
  }
ok(C.APPEARANCE_OPTIONS.skin.length === 8 && C.APPEARANCE_OPTIONS.facialHair.length === 6,
   'skin and facial hair options');
for (const item of C.SHOP_ITEMS) {
  const eqp = Object.assign({}, C.DEFAULT_EQUIPPED); eqp[item.slot] = item.id;
  ok(!/NaN|undefined/.test(C.characterSVG(eqp, { uid: 'i' + item.id.replace(/-/g, '') })),
     'shop art clean: ' + item.id);
}

/* ---- exam timing: official scaled, HESI never invented ---- */
eq(C.sectionTiming({ questions: 37, minutes: 37 }, 35), { questions: 35, official: true,
  seconds: 2100, officialQuestions: 37, officialMinutes: 37 }, 'TEAS English 35 of 37 scales to 35 min');
ok(C.sectionTiming({ questions: 38, minutes: 57 }, 52).questions === 38, 'timed section caps at official count');
ok(C.sectionTiming({ questions: 38, minutes: 57 }, 52).seconds === 3420, 'full section keeps official clock');
const hesiT = C.sectionTiming({ questions: null, minutes: null }, 40, 25);
ok(hesiT.official === false && hesiT.officialQuestions === null && hesiT.seconds === 1500,
   'HESI suggested pace, no invented official numbers');
ok(C.formatClock(3300) === '55:00' && C.formatClock(65) === '1:05' && C.formatClock(-5) === '0:00', 'clock');

/* ---- leak guard + why-wrong ---- */
const gloss = [{ id: 'mitosis', term: 'mitosis', aliases: [], def: 'Cell division making two identical cells.' },
               { id: 'osmosis', term: 'osmosis', aliases: [], def: 'Water moving across a membrane.' }];
const idx = C.buildTermIndex(gloss), m = C.termMatcher(idx);
const q = { id: 'x', q: 'What does mitosis produce?', choices: ['Two identical cells', 'Four cells', 'Osmosis', 'None'],
            answer: 0, wrong: [null, 'That is meiosis.', 'That is water movement.', 'It produces cells.'] };
const guard = C.questionLeakGuard(q, idx, m);
ok(guard.linkChoices === false, 'no choice links when any choice holds a term');
ok(!/data-term/.test(C.linkTerms(q.q, idx, m, guard.suppressedStemIds)), 'definition stem suppressed');
ok(C.wrongReasonFor(q, 1) === 'That is meiosis.' && C.wrongReasonFor(q, 0) === '', 'why-wrong by original index');
ok(C.visualFor({ visual: 'cell' }, false).labeled === false &&
   C.visualFor({ visual: 'cell' }, true).labeled === true && C.visualFor({}, true) === null,
   'visual from item field, blank until revealed');

/* ---- synthetic pools ---- */
const syn = C.normalizeData({
  categories: [{ id: 'math', title: 'Math' }, { id: 'reading', title: 'Reading' }],
  questions: Array.from({ length: 20 }, (_, i) => ({
    id: 's' + i, category: i % 2 ? 'math' : 'reading', level: 'basics', exam: i < 10 ? ['TEAS'] : ['HESI'],
    q: 'Q' + i, choices: ['a', 'b', 'c', 'd'], answer: 0, why: 'w', wrong: [null, 'x', 'y', 'z'] })),
  flashcards: [], glossary: [], reference: [], sources: [], exams: [] });
ok(C.poolForMode(syn, 'full', null, [], 'all', 'TEAS').length === 10, 'exam filter');
ok(C.diagnosticPool(syn, 'both', 10, () => 0.4).length === 10, 'diagnostic size');
ok(C.breakdown([{ category: 'math', correct: true }, { category: 'math', correct: false }],
               a => a.category)[0].total === 2, 'breakdown');

/* ---- real bank contract ---- */
if (DATA.questions.length) {
  const ids = new Set();
  for (const x of DATA.questions) {
    ok(!ids.has(x.id), 'unique id ' + x.id); ids.add(x.id);
    ok(x.choices.length === 4 && x.answer >= 0 && x.answer < 4, '4 choices ' + x.id);
    ok(Array.isArray(x.wrong) && x.wrong[x.answer] == null &&
       x.wrong.every((w, i) => i === x.answer || (typeof w === 'string' && w.trim())),
       'why-wrong complete ' + x.id);
    ok(!!x.why && x.exam.length >= 1, 'why and exam tags ' + x.id);
  }
  const diagrams = (globalThis.QUIZ_VISUALS || {}).diagrams || {};
  for (const x of DATA.questions.concat(DATA.flashcards))
    if (x.visual) ok(!!diagrams[x.visual], 'diagram exists for ' + x.id + ': ' + x.visual);
  for (const [id, d] of Object.entries(diagrams)) {
    ok(typeof d.svg === 'function', 'diagram function ' + id);
    ok(!/<text/.test(d.svg(false)), 'blank diagram has no text ' + id);
    ok(/<text/.test(d.svg(true)), 'labelled diagram has text ' + id);
  }
  ok(new Set(DATA.glossary.map(g => g.term.toLowerCase())).size === DATA.glossary.length,
     'glossary deduped by term');
  console.log('bank:', DATA.questions.length, 'questions,', DATA.flashcards.length, 'cards,',
              DATA.glossary.length, 'glossary,', Object.keys(diagrams).length, 'diagrams');
}
const teas = C.examOf(DATA, 'TEAS'), hesi = C.examOf(DATA, 'HESI');
if (teas) {
  eq([teas.questions, teas.minutes, teas.sections.map(x => x.title)],
     [170, 209, ['Reading', 'Math', 'Science', 'English and Language Usage']], 'TEAS exact structure');
  eq(teas.sections.map(x => [x.questions, x.minutes]), [[45, 55], [38, 57], [50, 60], [37, 37]],
     'TEAS official counts and clocks');
  ok(teas.sections.reduce((n, x) => n + x.subcategories.length, 0) === 12, 'TEAS 12 official subcategories');
  for (const x of DATA.questions.filter(y => y.exam.includes('TEAS')))
    ok(!!(x.examMap.TEAS && x.examMap.TEAS.subcategoryId), 'TEAS question mapped to subcategory ' + x.id);
  const sim = C.simulationPlan(DATA, 'TEAS', () => 0.5);
  ok(sim.sections.every(x => x.official && x.items.length <= x.officialQuestions),
     'TEAS simulation never exceeds official counts');
  console.log('TEAS simulation practice:', sim.questions, 'of 170 questions,',
              Math.round(sim.seconds / 60), 'of 209 minutes of clocks; missing:', sim.missing.join(', ') || 'none');
}
if (hesi) {
  eq(hesi.sections.map(x => x.title),
     ['Mathematics', 'Reading Comprehension', 'Vocabulary', 'Grammar', 'Biology', 'Chemistry', 'Anatomy and Physiology'],
     'HESI seven verified sections');
  ok(hesi.questions === null && hesi.minutes === null, 'HESI totals stay null');
  ok(hesi.sections.every(x => x.questions === null && x.minutes === null && x.subcategories.length === 0),
     'HESI no invented counts, timing or subcategories');
  ok(hesi.sections.some(x => (x.studyTopics || []).length), 'HESI study topics kept separate');
  const unmapped = DATA.questions.filter(y => y.exam.includes('HESI') && !y.examMap.HESI);
  ok(unmapped.every(y => y.category === 'physics'),
     'only physics sits outside HESI sections (' + unmapped.map(y => y.id).join(',') + ')');
  const sim = C.simulationPlan(DATA, 'HESI', () => 0.5);
  ok(sim.sections.every(x => !x.official), 'HESI simulation clocks are suggested, never official');
  console.log('HESI simulation practice:', sim.questions, 'questions at a suggested pace; physics drill:',
              unmapped.length);
}
/* Screens must carry the honesty labels, not just the data. */
const app = fs.readFileSync(path.join(__dirname, 'app.js'), 'utf8');
const html = fs.readFileSync(path.join(__dirname, 'index.html'), 'utf8');
for (const needle of ['70 percent overall', 'not an official Elsevier blueprint', 'Suggested pace',
                      'scaled to', 'cannot be reopened', 'not a predicted'])
  ok(app.includes(needle), 'honesty label: ' + needle);
ok(html.includes('not affiliated with, endorsed by, or connected to ATI or Elsevier'), 'footer disclaimer');
ok((html.match(/data-screen="(home|reference|cards|shop|profile)"/g) || []).join() ===
   'data-screen="home",data-screen="reference",data-screen="cards",data-screen="shop",data-screen="profile"',
   'bottom bar Practice Study Cards Shop Progress');

/* ---- exam tools: calculator, periodic table, visibility ---- */
const T = require('./exam-tools.js');
const calc = (...keys) => T.pressAll(T.newCalculator(), keys.flatMap(k =>
  typeof k === 'string' && /^[0-9.+\-*/=%]+$/.test(k) && k.length > 1 ? k.split('') : [k])).display;
ok(calc('12+7=') === '19' && calc('12-20=') === '-8' && calc('6*7=') === '42' && calc('84/4=') === '21', 'calc four functions');
ok(calc('2+3*4=') === '20', 'calc chains left to right, no order of operations');
ok(calc('0.1+0.2=') === '0.3' && calc('1..5+1=') === '2.5', 'calc decimals clean, one point');
ok(calc('200+10%=') === '220' && calc('200-10%=') === '180' && calc('200*10%=') === '20' && calc('50%') === '0.5', 'calc percent semantics');
ok(calc('144', 'sqrt') === '12' && calc('2', 'sqrt').startsWith('1.41421356237'), 'calc square root');
ok(calc('0-9=', 'sqrt') === 'Error' && calc('5/0=') === 'Error' && calc('5/0=', '9') === 'Error' && calc('5/0=', 'C', '9') === '9', 'calc errors latch until clear');
ok(calc('123', 'back') === '12' && calc('1', 'back') === '0' && calc('12+34', 'CE', '5=') === '17' && calc('12+34', 'C', '5') === '5', 'calc backspace, CE keeps the sum, C drops it');
ok(calc('5', 'm+', 'C', 'mrc') === '5' && calc('10', 'm+', '3', 'm-', 'C', 'mrc') === '7', 'calc memory add subtract recall');
ok(calc('5', 'm+', 'mc', 'mrc') === '0' && calc('5', 'm+', 'mrc', 'mrc', 'C', 'mrc') === '0', 'calc MC and second MRC clear memory');
ok(calc('2+3==') === '8' && calc('4+*3=') === '12' && calc('1234567890123') === '123456789012', 'calc repeated equals, operator swap, digit cap');
eq(T.KEYS.map(k => k[0]).filter(k => /^(m|sqrt|%|back)/.test(k)), ['mc', 'mrc', 'm-', 'm+', 'back', '%', 'sqrt'], 'ATI key set, no scientific extras');
ok(!T.KEYS.some(k => /sin|cos|tan|log|\^|\(|pi/i.test(k[0] + k[1])), 'no scientific keys');

ok(T.ELEMENTS.length === 118 && T.ELEMENTS.every((e, i) => e.z === i + 1 && e.symbol && e.name && Number(e.mass) > 0), 'periodic 118 complete');
ok(new Set(T.ELEMENTS.map(e => e.symbol)).size === 118 && new Set(T.ELEMENTS.map(e => e.name)).size === 118, 'periodic symbols and names unique');
for (const [z, sym, mass] of [[1,'H','1.0080'],[6,'C','12.011'],[8,'O','15.999'],[11,'Na','22.9897693'],[17,'Cl','35.45'],[20,'Ca','40.08'],[26,'Fe','55.84'],[79,'Au','196.96657'],[92,'U','238.0289'],[118,'Og','295.216']])
  ok(T.ELEMENTS[z - 1].symbol === sym && T.ELEMENTS[z - 1].mass === mass, 'PubChem spot check ' + sym);
const placed = T.LAYOUT.flat().filter(z => typeof z === 'number' && z > 0);
ok(placed.length === 118 && new Set(placed).size === 118 && T.LAYOUT.every(r => r.length === 18), 'every element placed once, 18 columns');
eq([T.elementPosition(1), T.elementPosition(2), T.elementPosition(8), T.elementPosition(17), T.elementPosition(26)].map(x => [x.period, x.group]),
   [[1,1],[1,18],[2,16],[3,17],[4,8]], 'periodic periods and groups');
ok(T.elementPosition(57).period === 6 && T.elementPosition(92).period === 7 && T.elementPosition(72).group === 4, 'f-block periods, hafnium group 4');
ok(/Hydrogen, symbol H, atomic number 1/.test(T.periodicHTML()) && !/data-action="answer"/.test(T.periodicHTML()), 'periodic accessible labels, no answer hooks');

ok(T.toolAccess({ examId: 'TEAS', section: 'Reading', category: 'reading' }).calculator, 'TEAS calculator even in Reading');
ok(T.toolAccess({ examId: 'TEAS', section: 'Science', category: 'chemistry' }).periodic &&
   !T.toolAccess({ examId: 'TEAS', section: 'Science', category: 'ap' }).periodic, 'TEAS periodic table chemistry only');
ok(T.toolAccess({ examId: 'HESI', section: 'Mathematics', category: 'math' }).calculator &&
   /set by the school/.test(T.toolAccess({ examId: 'HESI', section: 'Mathematics' }).note), 'HESI math calculator, school note');
ok(!T.toolAccess({ examId: 'HESI', section: 'Grammar', category: 'grammar' }).calculator &&
   !T.toolAccess({ examId: 'HESI', section: 'Chemistry', category: 'chemistry' }).periodic, 'HESI no calculator elsewhere, no claimed periodic table');
ok(T.toolAccess({ category: 'chemistry' }).calculator && T.toolAccess({ category: 'chemistry' }).periodic &&
   /Practice tools/.test(T.toolAccess({}).note), 'shared rounds labelled practice');
ok(T.toolAccess({ study: true }).periodic && /no formula sheet/.test(T.toolAccess({ study: true }).note), 'Study tools, no formula sheet');
ok(/Personal, phone and watch calculators are not allowed/.test(T.toolAccess({ examId: 'TEAS' }).note), 'personal calculator ban note');
ok(app.includes('EXAM_TOOLS.toolbarHTML') && html.includes('exam-tools.js') &&
   fs.readFileSync(path.join(__dirname, 'sw.js'), 'utf8').includes('exam-tools.js'), 'tools wired, precached');
for (const url of ['https://help.atitesting.com/do-i-need-to-bring-a-calculator/',
                   'https://www.scottsdalecc.edu/students/testing-center',
                   'https://pubchem.ncbi.nlm.nih.gov/periodic-table/atomic-mass/'])
  ok((DATA.sources || []).some(s => s.url === url), 'source cited verbatim: ' + url);


/* ---- formulas: every math problem, no numbers plugged in ---- */
{
  const math = DATA.questions.filter(x => x.category === 'math');
  const covered = math.filter(x => C.formulaFor(DATA, x));
  ok(math.length === 55 && covered.length === 55,
     'math formula coverage ' + covered.length + '/' + math.length);
  const calcScience = ['chemistry-10','chemistry-16','chemistry-21','chemistry-24',
                       'reasoning-03','physics-01','physics-02','physics-08',
                       'physics-11','biology-17'];
  for (const id of calcScience) {
    const x = DATA.questions.find(y => y.id === id);
    ok(!!(x && C.formulaFor(DATA, x)), 'calculation formula: ' + id);
  }
  const mapped = DATA.questions.filter(x => x.formulaId);
  ok(mapped.length === 65, '65 questions carry a formula, got ' + mapped.length);
  ok(mapped.every(x => C.formulaFor(DATA, x)), 'every formulaId resolves');
  ok(DATA.formulas.every(f => mapped.some(x => x.formulaId === f.id)),
     'no orphan formula in the sheet');
  ok(DATA.formulas.every(f => f.group && f.name && f.formula && f.vars),
     'every formula grouped, named, variables defined');
  for (const x of mapped) {
    const f = C.formulaFor(DATA, x);
    const text = (f.name + ' ' + f.formula + ' ' + f.vars).toLowerCase();
    ok(!text.includes(x.choices[x.answer].toLowerCase()),
       'formula card never contains the correct choice: ' + x.id);
  }
  ok(C.defaultSave().showFormulas === true, 'formulas default ON');
  ok(C.sanitizeSave({ coins: 5 }).showFormulas === true, 'older save gains formulas ON');
  ok(C.sanitizeSave({ showFormulas: false }).showFormulas === false, 'explicit hide survives');
  const hidden = C.defaultSave(); hidden.showFormulas = false;
  ok(C.decodeBackup(C.encodeBackup(hidden)).showFormulas === false, 'toggle travels in backup');
  const cards = DATA.flashcards.filter(c => c.category === 'formulas');
  ok(cards.length === DATA.formulas.length &&
     cards.every(c => c.id === 'formula-card-' + c.id.slice('formula-card-'.length) &&
                      DATA.formulas.some(f => 'formula-card-' + f.id === c.id)),
     'one stable flashcard per formula');
  ok(DATA.flashcards.filter(c => c.category !== 'formulas').length === 150,
     'original 150 cards untouched');
  ok(new Set(DATA.flashcards.map(c => c.id)).size === DATA.flashcards.length, 'card ids unique');
  for (const needle of ['Formula you need', 'the real TEAS has no formula sheet',
                        'exam-realistic practice', 'Formula sheet', 'toggle-formulas',
                        'formulaCard(item, entry.guard, quiz.answered)'])
    ok(app.includes(needle), 'formula screen wiring: ' + needle);
  ok(app.indexOf('formulaCard(item') < app.indexOf("html += '<div class=\"choices\">'"),
     'formula card renders before the choices');
  ok(html.includes('formulas.js') &&
     fs.readFileSync(path.join(__dirname, 'sw.js'), 'utf8').includes('formulas.js'),
     'formulas wired, precached');
  console.log('formulas:', DATA.formulas.length, 'entries,', covered.length + '/' + math.length,
              'math,', mapped.length, 'questions mapped,', cards.length, 'formula cards,',
              DATA.flashcards.length, 'cards in all');
}

/* ---- UIW: TEAS not HESI, conflicts kept, HESI mode untouched ---- */
{
  const ref = JSON.stringify(DATA.reference);
  for (const needle of ['University of the Incarnate Word (UIW) BSN: TEAS, not HESI',
                        'Reading 75, Math 64, Science 60, English 60',
                        'Proficient or higher', 'within twelve months',
                        'up to two attempts per application cycle', 'three weeks apart',
                        'July 1 for spring entry, Feb. 1 for fall entry',
                        '75% or higher on the Pre-Entry Assessment', 'Feb. 6',
                        'HESI mode on this site is for other schools'])
    ok(ref.includes(needle), 'UIW study note: ' + needle);
  for (const url of ['https://nursing-and-health-professions.uiw.edu/admissions/undergraduate-programs/nursing.html',
                     'https://absn.uiw.edu/admissions/requirements/'])
    ok((DATA.sources || []).some(s => s.url === url), 'UIW source cited verbatim: ' + url);
  ok(!!C.examOf(DATA, 'HESI') && DATA.questions.filter(x => x.exam.includes('HESI')).length === 241,
     'full HESI mode kept');
}


/* ---- worked solutions: every calculation, arithmetic verified ---- */
{
  const math = DATA.questions.filter(x => x.category === 'math');
  ok(math.length === 55 && math.every(x => x.solution),
     'math worked-solution coverage ' + math.filter(x => x.solution).length + '/' + math.length);
  const mapped = DATA.questions.filter(x => x.formulaId);
  ok(mapped.length === 65 && mapped.every(x => x.solution),
     'all 65 formula questions carry a worked solution');
  ok(DATA.questions.filter(x => x.solution).length === 65,
     'no solution on a non-calculation question');
  let pairs = 0, steps = 0;
  const SAFE = /^[0-9.+\-*/() ]+$|Math\.sqrt/;
  for (const x of mapped) {
    const v = x.solution;
    ok(v.ask && v.setup && v.check && v.remember, 'solution fields complete: ' + x.id);
    ok(v.steps.length >= 4 && v.steps.length <= 8 && v.steps.every(t => t.trim()),
       'solution steps 4-8, none empty: ' + x.id);
    steps += v.steps.length;
    ok((v.steps[v.steps.length - 1] + ' ' + v.setup).toLowerCase()
         .includes(x.choices[x.answer].toLowerCase()),
       'solution lands on the correct choice: ' + x.id);
    /* Traps come from the question itself: one per wrong choice. */
    ok(x.choices.every((c, i) => i === x.answer || !!C.wrongReasonFor(x, i)),
       'trap for every wrong choice: ' + x.id);
    for (const [expr, want] of v.verify) {
      pairs++;
      const clean = t => /^[0-9.+\-*/() ]*$/.test(String(t).replace(/Math\.sqrt/g, ''));
      ok(clean(expr) && clean(want), 'verify is pure arithmetic: ' + x.id + ' ' + expr);
      ok(Math.abs(eval(expr) - eval(want)) < 1e-9,
         'arithmetic verified: ' + x.id + ' ' + expr + ' = ' + want);
    }
  }
  ok(mapped.filter(x => !x.solution.verify.length).map(x => x.id).join() === 'math-46',
     'only the numberless scatterplot has no arithmetic to verify');
  for (const needle of ['What the question is really asking', "Plug in this problem’s numbers",
                        'Work it one step at a time', 'The trap behind each wrong choice',
                        'Quick check:', 'Full worked solution, step by step',
                        'See the full worked solution', 'the one you picked'])
    ok(app.includes(needle), 'worked solution screen: ' + needle);
  /* Second Chance leaks nothing: teaching renders only on quiz.answered,
     and the caught-attempt branch returns before setting it. */
  ok(app.includes('if (quiz.answered) {\n      html += answerTeaching(entry)'),
     'teaching only after a final answer');
  ok(app.indexOf('Second Chance caught that attempt') <
     app.indexOf('quiz.answered = true', app.indexOf('function answerChoice')),
     'second chance returns before answered is set');
  ok((app.match(/workedSolution\(entry\)/g) || []).length === 3,
     'worked solution called only from answerTeaching (wrong open, right expandable)');
  ok(html.includes('solutions.js') &&
     fs.readFileSync(path.join(__dirname, 'sw.js'), 'utf8').includes('solutions.js'),
     'solutions wired, precached');
  console.log('worked solutions:', mapped.length, 'questions,', steps, 'steps,',
              pairs, 'arithmetic pairs verified');
}

console.log(passed + ' passed, ' + failed + ' failed');
process.exit(failed ? 1 : 0);

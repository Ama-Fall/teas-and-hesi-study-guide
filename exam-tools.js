'use strict';
/* Exam tools: basic on-screen calculator + periodic table.
   Verified Dec 11, 2026 (see reference.js sources):
   - ATI says the TEAS basic calculator is on every question in every
     section: add, subtract, multiply, divide, percent, square root,
     decimal point, backspace, memory keys m+, m-, mrc, mc. Not
     scientific or graphing. Personal/phone/watch calculators banned.
     (So this has MRC, not a separate MR key, and no scientific extras.
     C and CE are the plain clear keys a basic calculator needs.)
   - ATI: a periodic table is provided with the questions that need
     one; there is no formula sheet.
   - HESI calculator is school-configurable, not a fixed Elsevier rule
     in the sources checked: Scottsdale Community College says for its
     HESI A2 Math Skills module "when allowed, an on-screen calculator
     is available in the test program" and personal calculators are not
     allowed. So HESI mode shows it in Mathematics only, with that note.
   Element symbols, names and atomic weights are PubChem's periodic
   table values (U.S. National Library of Medicine), checked Dec 11,
   2026; layout and rendering here are original. Weights for elements
   with no stable isotope are the isotope values PubChem lists.
   Pure logic is exported for Node tests; DOM code only runs in a browser.
   Panels dock in the page flow (never fixed over the choices), so on a
   phone they push answers down instead of covering them. */
(function (root) {

  /* ---------------- calculator (pure) ---------------- */
  function newCalculator() {
    return { display: '0', acc: null, op: null, waiting: false, memory: 0,
             error: false, lastOp: null, lastVal: null, mrcArmed: false };
  }
  function fmt(n) {
    if (!isFinite(n)) return 'Error';
    if (n === 0) return '0';
    var s = String(Number(n.toPrecision(12)));
    return s;
  }
  function fail(c) { c.error = true; c.display = 'Error'; c.acc = null; c.op = null; c.waiting = true; return c; }
  function compute(a, op, b) {
    if (op === '+') return a + b;
    if (op === '-') return a - b;
    if (op === '*') return a * b;
    if (op === '/') return b === 0 ? NaN : a / b;
    return b;
  }
  function press(c, key) {
    if (key !== 'mrc') c.mrcArmed = false;
    if (c.error && key !== 'C' && key !== 'CE') return c;
    var val = Number(c.display);
    if (/^[0-9]$/.test(key)) {
      if (c.waiting) { c.display = key; c.waiting = false; }
      else if (c.display.replace(/[^0-9]/g, '').length < 12)
        c.display = c.display === '0' ? key : c.display + key;
    } else if (key === '.') {
      if (c.waiting) { c.display = '0.'; c.waiting = false; }
      else if (c.display.indexOf('.') < 0) c.display += '.';
    } else if (key === 'C') {
      var mem = c.memory; Object.assign(c, newCalculator()); c.memory = mem;
    } else if (key === 'CE') {
      c.error = false; c.display = '0'; c.waiting = false;
    } else if (key === 'back') {
      if (!c.waiting) {
        c.display = c.display.slice(0, -1);
        if (!c.display || c.display === '-') c.display = '0';
      }
    } else if ('+-*/'.indexOf(key) >= 0 && key.length === 1) {
      if (c.op && !c.waiting) {           /* chain, left to right, like a basic calculator */
        var r = compute(c.acc, c.op, val);
        if (!isFinite(r)) return fail(c);
        c.acc = r; c.display = fmt(r);
      } else if (!c.op) c.acc = val;
      c.op = key; c.waiting = true; c.lastOp = null;
    } else if (key === '=') {
      if (c.op) {
        var res = compute(c.acc, c.op, val);
        if (!isFinite(res)) return fail(c);
        c.lastOp = c.op; c.lastVal = val; c.display = fmt(res);
        c.acc = null; c.op = null; c.waiting = true;
      } else if (c.lastOp) {              /* repeated equals repeats the last step */
        var res2 = compute(val, c.lastOp, c.lastVal);
        if (!isFinite(res2)) return fail(c);
        c.display = fmt(res2); c.waiting = true;
      }
    } else if (key === '%') {
      /* Basic-calculator percent: 200 + 10% means 10 percent of 200;
         with multiply, divide or no operator, 10% is just 0.1. */
      c.display = fmt((c.op === '+' || c.op === '-') && c.acc !== null
        ? c.acc * val / 100 : val / 100);
      c.waiting = false;
    } else if (key === 'sqrt') {
      if (val < 0) return fail(c);
      c.display = fmt(Math.sqrt(val)); c.waiting = false;
    } else if (key === 'mc') c.memory = 0;
    else if (key === 'm+') { c.memory += val; c.waiting = true; }
    else if (key === 'm-') { c.memory -= val; c.waiting = true; }
    else if (key === 'mrc') {
      if (c.mrcArmed) { c.memory = 0; c.mrcArmed = false; }  /* second press clears */
      else { c.display = fmt(c.memory); c.waiting = true; c.mrcArmed = true; }
    }
    return c;
  }
  function pressAll(c, keys) { keys.forEach(function (k) { press(c, k); }); return c; }

  /* ---------------- who gets which tool ----------------
     ctx: { examId: 'TEAS'|'HESI'|'', section: title, category, subcategory } */
  function toolAccess(ctx) {
    ctx = ctx || {};
    var chem = ctx.category === 'chemistry' || /chemistry/i.test(ctx.subcategory || '');
    if (ctx.study) return { calculator: true, periodic: true,
      note: 'Study reference. On the real TEAS the basic calculator is in every section and a periodic table comes with the questions that need one; there is no formula sheet.' };
    if (ctx.examId === 'TEAS') return { calculator: true, periodic: chem,
      note: 'Like the real TEAS: basic calculator in every section' + (chem ? ', periodic table with chemistry questions' : '') + '. Personal, phone and watch calculators are not allowed on test day, so practise with this one.' };
    if (ctx.examId === 'HESI') {
      var math = /math/i.test(ctx.section || '') || ctx.category === 'math';
      return { calculator: math, periodic: false,
        note: math ? 'HESI calculator access is set by the school: some colleges enable an on-screen calculator for Math, and personal calculators are not allowed. Confirm with your program; practise some sets without it too.' : '' };
    }
    return { calculator: true, periodic: chem,
      note: 'Practice tools, labelled as such: the real TEAS allows its basic calculator in every section and gives a periodic table with questions that need one; HESI calculator access depends on the school. No personal calculator on either test day.' };
  }

  /* ---------------- periodic table data (PubChem) ---------------- */
  /* [symbol, name, atomic weight as PubChem lists it], atomic number = index+1 */
  var ELEMENTS = [
    ['H','Hydrogen','1.0080'],['He','Helium','4.00260'],['Li','Lithium','7.0'],['Be','Beryllium','9.012183'],
    ['B','Boron','10.81'],['C','Carbon','12.011'],['N','Nitrogen','14.007'],['O','Oxygen','15.999'],
    ['F','Fluorine','18.99840316'],['Ne','Neon','20.180'],['Na','Sodium','22.9897693'],['Mg','Magnesium','24.305'],
    ['Al','Aluminum','26.981538'],['Si','Silicon','28.085'],['P','Phosphorus','30.97376200'],['S','Sulfur','32.07'],
    ['Cl','Chlorine','35.45'],['Ar','Argon','39.9'],['K','Potassium','39.0983'],['Ca','Calcium','40.08'],
    ['Sc','Scandium','44.95591'],['Ti','Titanium','47.867'],['V','Vanadium','50.9415'],['Cr','Chromium','51.996'],
    ['Mn','Manganese','54.93804'],['Fe','Iron','55.84'],['Co','Cobalt','58.93319'],['Ni','Nickel','58.693'],
    ['Cu','Copper','63.55'],['Zn','Zinc','65.4'],['Ga','Gallium','69.723'],['Ge','Germanium','72.63'],
    ['As','Arsenic','74.92159'],['Se','Selenium','78.97'],['Br','Bromine','79.90'],['Kr','Krypton','83.80'],
    ['Rb','Rubidium','85.468'],['Sr','Strontium','87.62'],['Y','Yttrium','88.90584'],['Zr','Zirconium','91.22'],
    ['Nb','Niobium','92.90637'],['Mo','Molybdenum','95.95'],['Tc','Technetium','96.90636'],['Ru','Ruthenium','101.1'],
    ['Rh','Rhodium','102.9055'],['Pd','Palladium','106.42'],['Ag','Silver','107.868'],['Cd','Cadmium','112.41'],
    ['In','Indium','114.818'],['Sn','Tin','118.71'],['Sb','Antimony','121.760'],['Te','Tellurium','127.6'],
    ['I','Iodine','126.9045'],['Xe','Xenon','131.29'],['Cs','Cesium','132.9054520'],['Ba','Barium','137.33'],
    ['La','Lanthanum','138.9055'],['Ce','Cerium','140.116'],['Pr','Praseodymium','140.90766'],['Nd','Neodymium','144.24'],
    ['Pm','Promethium','144.91276'],['Sm','Samarium','150.4'],['Eu','Europium','151.964'],['Gd','Gadolinium','157.25'],
    ['Tb','Terbium','158.92535'],['Dy','Dysprosium','162.500'],['Ho','Holmium','164.93033'],['Er','Erbium','167.26'],
    ['Tm','Thulium','168.93422'],['Yb','Ytterbium','173.05'],['Lu','Lutetium','174.9667'],['Hf','Hafnium','178.49'],
    ['Ta','Tantalum','180.9479'],['W','Tungsten','183.84'],['Re','Rhenium','186.207'],['Os','Osmium','190.2'],
    ['Ir','Iridium','192.22'],['Pt','Platinum','195.08'],['Au','Gold','196.96657'],['Hg','Mercury','200.59'],
    ['Tl','Thallium','204.383'],['Pb','Lead','207'],['Bi','Bismuth','208.98040'],['Po','Polonium','208.98243'],
    ['At','Astatine','209.98715'],['Rn','Radon','222.01758'],['Fr','Francium','223.01973'],['Ra','Radium','226.02541'],
    ['Ac','Actinium','227.02775'],['Th','Thorium','232.038'],['Pa','Protactinium','231.03588'],['U','Uranium','238.0289'],
    ['Np','Neptunium','237.048172'],['Pu','Plutonium','244.06420'],['Am','Americium','243.061380'],['Cm','Curium','247.07035'],
    ['Bk','Berkelium','247.07031'],['Cf','Californium','251.07959'],['Es','Einsteinium','252.0830'],['Fm','Fermium','257.09511'],
    ['Md','Mendelevium','258.09843'],['No','Nobelium','259.10100'],['Lr','Lawrencium','266.120'],['Rf','Rutherfordium','267.122'],
    ['Db','Dubnium','268.126'],['Sg','Seaborgium','269.128'],['Bh','Bohrium','270.133'],['Hs','Hassium','269.1336'],
    ['Mt','Meitnerium','277.154'],['Ds','Darmstadtium','282.166'],['Rg','Roentgenium','282.169'],['Cn','Copernicium','286.179'],
    ['Nh','Nihonium','286.182'],['Fl','Flerovium','290.192'],['Mc','Moscovium','290.196'],['Lv','Livermorium','293.205'],
    ['Ts','Tennessine','294.211'],['Og','Oganesson','295.216']
  ].map(function (e, i) { return { z: i + 1, symbol: e[0], name: e[1], mass: e[2] }; });

  /* Standard 18-column layout. 0 = gap, 'f6'/'f7' = the f-block placeholders. */
  function range(a, b) { var r = []; for (var i = a; i <= b; i++) r.push(i); return r; }
  function gaps(n) { return Array(n).fill(0); }
  var LAYOUT = [
    [1].concat(gaps(16), [2]),
    [3, 4].concat(gaps(10), range(5, 10)),
    [11, 12].concat(gaps(10), range(13, 18)),
    range(19, 36),
    range(37, 54),
    [55, 56, 'f6'].concat(range(72, 86)),
    [87, 88, 'f7'].concat(range(104, 118)),
    gaps(2).concat(range(57, 71), [0]),
    gaps(2).concat(range(89, 103), [0])
  ];
  function elementPosition(z) {
    for (var r = 0; r < LAYOUT.length; r++) {
      var c = LAYOUT[r].indexOf(z);
      if (c >= 0) return { row: r + 1, group: r < 7 ? c + 1 : null, column: c + 1,
                           period: r < 7 ? r + 1 : r - 1 }; /* f rows belong to periods 6 and 7 */
    }
    return null;
  }

  /* ---------------- browser UI ---------------- */
  var calc = newCalculator(), open = { calculator: false, periodic: false }, lastAccess = null;
  function esc(s) { return String(s).replace(/[&<>"']/g, function (m) {
    return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]; }); }
  var KEYS = [
    ['mc','MC','Memory clear'],['mrc','MRC','Memory recall; press twice to clear memory'],
    ['m-','M−','Subtract from memory'],['m+','M+','Add to memory'],
    ['CE','CE','Clear entry'],['C','C','Clear all'],['back','⌫','Backspace'],['/','÷','Divide'],
    ['7','7'],['8','8'],['9','9'],['*','×','Multiply'],
    ['4','4'],['5','5'],['6','6'],['-','−','Subtract'],
    ['1','1'],['2','2'],['3','3'],['+','+','Add'],
    ['0','0'],['.','.','Decimal point'],['%','%','Percent'],['sqrt','√','Square root'],
    ['=','=','Equals']
  ];
  function calculatorHTML() {
    return '<div class="calc" role="group" aria-label="Basic calculator">' +
      '<p class="calc-display" aria-live="polite" aria-label="Calculator display">' +
      (calc.memory ? '<span class="calc-mem" aria-label="Memory set">M</span>' : '') +
      '<span>' + esc(calc.display) + '</span></p><div class="calc-keys">' +
      KEYS.map(function (k) {
        return '<button type="button" class="calc-key' + (k[0] === '=' ? ' calc-eq' : '') +
          '" data-tool-key="' + k[0] + '" aria-label="' + esc(k[2] || k[1]) + '">' + k[1] + '</button>';
      }).join('') + '</div>' +
      '<p class="small muted">Basic only, like the exam: four functions, percent, square root, ' +
      'backspace and memory (MC, MRC, M−, M+). No scientific keys, no formula sheet. ' +
      'Keyboard works while this is open.</p></div>';
  }
  function periodicHTML() {
    var cells = '';
    LAYOUT.forEach(function (row, r) {
      row.forEach(function (z) {
        if (!z) { cells += '<span class="pt-gap" aria-hidden="true"></span>'; return; }
        if (z === 'f6' || z === 'f7') {
          cells += '<span class="pt-cell pt-fmark" aria-label="' +
            (z === 'f6' ? 'Lanthanides, 57 to 71, shown below' : 'Actinides, 89 to 103, shown below') +
            '"><span class="pt-z">' + (z === 'f6' ? '57–71' : '89–103') + '</span></span>'; return;
        }
        var e = ELEMENTS[z - 1];
        cells += '<span class="pt-cell' + (r >= 7 ? ' pt-f' : '') + '" role="cell" aria-label="' +
          esc(e.name + ', symbol ' + e.symbol + ', atomic number ' + e.z + ', atomic weight ' + e.mass) +
          '"><span class="pt-z">' + e.z + '</span><span class="pt-sym">' + e.symbol +
          '</span><span class="pt-mass">' + e.mass + '</span><span class="pt-name">' + e.name + '</span></span>';
      });
    });
    return '<div class="pt-wrap"><p class="small muted">Atomic number top, symbol, atomic weight ' +
      'below (PubChem, U.S. National Library of Medicine). Columns are groups, rows are periods; ' +
      'the two bottom rows are the lanthanides and actinides. Scroll sideways on a phone. ' +
      'This is the same kind of reference the exam gives with questions that need one; it holds ' +
      'no answers to these questions.</p>' +
      '<div class="pt-scroll" tabindex="0" aria-label="Periodic table, scrollable">' +
      '<div class="pt-grid" role="table" aria-label="Periodic table of the elements">' + cells + '</div></div></div>';
  }
  function toolbarHTML(access) {
    lastAccess = access;
    if (!access || (!access.calculator && !access.periodic)) return '';
    var h = '<div class="exam-tools"><div class="tool-row">';
    if (access.calculator) h += '<button type="button" class="btn btn-ghost tool-btn" data-tool="calculator" aria-expanded="' +
      !!open.calculator + '">' + (open.calculator ? 'Close calculator' : 'Calculator') + '</button>';
    if (access.periodic) h += '<button type="button" class="btn btn-ghost tool-btn" data-tool="periodic" aria-expanded="' +
      !!open.periodic + '">' + (open.periodic ? 'Close periodic table' : 'Periodic table') + '</button>';
    h += '</div>';
    if (access.note) h += '<p class="small muted tool-note">' + esc(access.note) + '</p>';
    if (access.calculator && open.calculator) h += calculatorHTML();
    if (access.periodic && open.periodic) h += periodicHTML();
    return h + '</div>';
  }
  function refresh(box, focusSel) {
    if (!box) return;
    var tmp = document.createElement('div');
    tmp.innerHTML = toolbarHTML(lastAccess);
    if (tmp.firstChild) box.replaceWith(tmp.firstChild);
    if (focusSel) { var f = document.querySelector(focusSel); if (f) f.focus({ preventScroll: true }); }
  }
  if (typeof document !== 'undefined') {
    document.addEventListener('click', function (e) {
      var t = e.target.closest && e.target.closest('[data-tool],[data-tool-key]');
      if (!t) return;
      var box = t.closest('.exam-tools');
      if (t.dataset.tool) {
        open[t.dataset.tool] = !open[t.dataset.tool];
        refresh(box, '[data-tool="' + t.dataset.tool + '"]');
      } else {
        press(calc, t.dataset.toolKey);
        refresh(box, '[data-tool-key="' + t.dataset.toolKey + '"]');
      }
    });
    document.addEventListener('keydown', function (e) {
      /* Only while the tools are actually on screen: an open calculator
         keeps its display across tab switches, and keys typed on
         Flashcards or the Shop must never type into it unseen. */
      if (!open.calculator || !lastAccess || !lastAccess.calculator ||
          !document.querySelector('.exam-tools')) return;
      var tag = (e.target && e.target.tagName) || '';
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || e.metaKey || e.ctrlKey || e.altKey) return;
      var map = { Enter: '=', '=': '=', Backspace: 'back', Escape: 'C', '%': '%', '.': '.',
                  '+': '+', '-': '-', '*': '*', x: '*', '/': '/' };
      var key = /^[0-9]$/.test(e.key) ? e.key : map[e.key];
      if (!key || (e.key === 'Enter' && tag === 'BUTTON')) return;
      e.preventDefault(); press(calc, key);
      refresh(document.querySelector('.exam-tools'));
    });
  }

  var api = { newCalculator: newCalculator, press: press, pressAll: pressAll,
              toolAccess: toolAccess, ELEMENTS: ELEMENTS, LAYOUT: LAYOUT,
              elementPosition: elementPosition, toolbarHTML: toolbarHTML,
              calculatorHTML: calculatorHTML, periodicHTML: periodicHTML, KEYS: KEYS };
  root.EXAM_TOOLS = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);

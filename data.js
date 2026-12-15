'use strict';
/* TEAS + HESI quiz — data assembler.
   Content workers own content-verbal.js, content-math.js,
   content-science.js, reference.js and visuals.js. This file only
   merges them into one clean, reusable window.QUIZ_DATA (the same
   shape a Muse Space or another page can consume), deduplicates the
   glossary, canonicalises the official exam taxonomy from
   reference.js, and maps every question onto its TEAS and/or HESI
   section and subcategory.

   Mapping is deliberately tolerant, because content and research
   files are written independently:
     - explicit fields win: teasSection / hesiSection,
       teasSubcategory / hesiSubcategory, sections{}, examMap{};
     - then the question's subcategory (id, title or a known synonym);
     - then its category (reading, math, ap, biology, chemistry,
       reasoning, english, vocab, grammar, physics), matched against
       whatever section and subcategory titles the taxonomy actually
       uses (so TEAS Science can hold Anatomy and Physiology, Life
       and Physical Sciences and Scientific Reasoning, while HESI
       keeps Biology, Chemistry, Anatomy and Physiology and Physics
       as separate sections, with no section list hard-coded here).
   Official counts and minutes come only from reference.js. If that
   file has not landed yet, exams is [] and the site says so instead
   of inventing an official structure.
   Stable ids are never rewritten: saves key on them. */
(function (root) {
  function arr(v) { return Array.isArray(v) ? v : []; }
  function str(v) { return v == null ? '' : String(v).trim(); }
  function slug(v) {
    return str(v).toLowerCase().replace(/&/g, ' and ')
      .replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
  }
  function num(v) {
    if (typeof v === 'number' && isFinite(v)) return v;
    var s = str(v); if (!s) return 0;
    var h = s.match(/(\d+(?:\.\d+)?)\s*(?:h|hr|hour)/i);
    var m = s.match(/(\d+(?:\.\d+)?)\s*(?:m|min)/i);
    if (h || m) return (h ? parseFloat(h[1]) * 60 : 0) + (m ? parseFloat(m[1]) : 0);
    var n = parseFloat(s.replace(/[^0-9.]/g, ''));
    return isFinite(n) ? n : 0;
  }
  function pick(o, keys) {
    o = o || {};
    for (var i = 0; i < keys.length; i++)
      if (o[keys[i]] !== undefined && o[keys[i]] !== null && o[keys[i]] !== '') return o[keys[i]];
    return undefined;
  }
  function dedupeById(list) {
    var seen = {};
    return list.filter(function (x) {
      if (!x || !x.id || seen[x.id]) return false; seen[x.id] = 1; return true;
    });
  }

  var CATEGORIES = [
    { id: 'reading', title: 'Reading comprehension', blurb: 'Key ideas, inference, text structure and evidence.' },
    { id: 'math', title: 'Mathematics', blurb: 'Numbers, algebra, measurement, data and word problems.' },
    { id: 'ap', title: 'Anatomy and physiology', blurb: 'Body systems, organs and how they work together.' },
    { id: 'biology', title: 'Biology', blurb: 'Cells, genetics, microbes and life processes.' },
    { id: 'chemistry', title: 'Chemistry', blurb: 'Atoms, bonds, reactions, acids and bases.' },
    { id: 'reasoning', title: 'Scientific reasoning', blurb: 'Experiments, variables, graphs and evidence.' },
    { id: 'english', title: 'English and language usage', blurb: 'Conventions, sentence structure and clear writing.' },
    { id: 'vocab', title: 'Vocabulary', blurb: 'Word meanings, roots, prefixes and context.' },
    { id: 'grammar', title: 'Grammar', blurb: 'Parts of speech, punctuation and correct sentences.' },
    { id: 'physics', title: 'Physics', blurb: 'Motion, forces, energy, waves and electricity.' },
    /* Flashcards only: no questions, so no quiz round is offered for it. */
    { id: 'formulas', title: 'Formulas', blurb: 'Every formula, rule and conversion the math problems use.' }
  ];

  /* ---------- official taxonomy, canonicalised ---------- */
  function examCode(v) {
    var s = slug(v);
    if (/teas/.test(s)) return 'TEAS';
    if (/hesi/.test(s)) return 'HESI';
    return '';
  }
  function canonSub(raw, i) {
    raw = (raw && typeof raw === 'object') ? raw : { title: raw };
    var title = str(pick(raw, ['title', 'name', 'label', 'subcategory', 'topic'])) || ('Subcategory ' + (i + 1));
    return {
      id: str(raw.id) || slug(title), title: title,
      questions: num(pick(raw, ['questions', 'questionCount', 'count', 'totalQuestions',
                                 'scoredQuestions', 'scored', 'items'])) || null,
      scoredQuestions: num(pick(raw, ['scoredQuestions', 'scored'])) || null,
      percentOfScored: num(raw.percentOfScored) || null,
      blurb: str(pick(raw, ['blurb', 'description', 'desc', 'notes', 'note'])),
      aliases: arr(raw.aliases).map(str)
    };
  }
  function canonSection(raw, i) {
    raw = raw || {};
    var title = str(pick(raw, ['title', 'name', 'label', 'section'])) || ('Section ' + (i + 1));
    var subs = pick(raw, ['subcategories', 'subCategories', 'subsections', 'topics', 'areas', 'domains', 'contentAreas']);
    if (subs && !Array.isArray(subs) && typeof subs === 'object')
      subs = Object.keys(subs).map(function (k) {
        var v = subs[k]; return (v && typeof v === 'object') ? Object.assign({ id: k }, v) : { id: k, title: k, questions: v };
      });
    var scored = num(pick(raw, ['scoredQuestions', 'scored']));
    var pretest = num(pick(raw, ['pretestQuestions', 'pretest', 'unscoredQuestions', 'unscored']));
    return {
      id: str(raw.id) || slug(title), title: title,
      questions: num(pick(raw, ['totalQuestions', 'questions', 'questionCount', 'count', 'items'])) ||
                 (scored + pretest) || scored || null,
      scoredQuestions: scored || null, pretestQuestions: pretest || null,
      percentOfScored: num(raw.percentOfScored) || null,
      subcategoriesPublished: raw.subcategoriesPublishedInSourcesChecked !== false,
      minutes: num(pick(raw, ['minutes', 'timeMinutes', 'durationMinutes', 'timeLimitMinutes',
                              'timeLimit', 'duration', 'time'])) || null,
      blurb: str(pick(raw, ['blurb', 'description', 'desc', 'notes', 'note'])),
      aliases: arr(raw.aliases).map(str),
      subcategories: dedupeById(arr(subs).map(canonSub))
    };
  }
  function canonExams(raw) {
    var list = [];
    if (Array.isArray(raw)) list = raw;
    else if (raw && typeof raw === 'object')
      list = Object.keys(raw).map(function (k) {
        var v = raw[k] || {};
        return (v && typeof v === 'object') ? Object.assign({ id: k }, v) : { id: k };
      });
    var out = [];
    list.forEach(function (e) {
      e = e || {};
      var code = examCode(pick(e, ['code', 'id', 'exam', 'name', 'title']));
      if (!code || out.some(function (x) { return x.id === code; })) return;
      var sections = pick(e, ['sections', 'contentAreas', 'areas', 'subjects', 'tests']);
      if (sections && !Array.isArray(sections) && typeof sections === 'object')
        sections = Object.keys(sections).map(function (k) {
          var v = sections[k]; return (v && typeof v === 'object') ? Object.assign({ id: k }, v) : { id: k };
        });
      sections = dedupeById(arr(sections).map(canonSection));
      out.push({
        id: code,
        title: str(pick(e, ['title', 'name', 'label'])) || (code === 'TEAS' ? 'ATI TEAS' : 'HESI A2'),
        blurb: str(pick(e, ['blurb', 'description', 'desc', 'notes', 'note'])),
        /* Only sum sections when every section count is published:
           a partial sum would invent a total Elsevier never gave. */
        questions: num(pick(e, ['totalQuestions', 'questions', 'questionCount', 'count'])) ||
                   (sections.length && sections.every(function (s) { return s.questions; })
                     ? sections.reduce(function (n, s) { return n + s.questions; }, 0) : null),
        scoredQuestions: num(e.scoredQuestions) || null,
        unscoredQuestions: num(e.unscoredQuestions) || null,
        minutes: num(pick(e, ['totalMinutes', 'minutes', 'timeMinutes', 'durationMinutes', 'timeLimit', 'duration', 'time'])) ||
                 (sections.length && sections.every(function (s) { return s.minutes; })
                   ? sections.reduce(function (n, s) { return n + s.minutes; }, 0) : null),
        breakMinutes: num(e.breakMinutes) || null,
        breakNote: str(e.breakNote), orderNote: str(e.orderNote), note: str(e.note),
        countsPublished: e.countsPublishedInSourcesChecked !== false,
        unverified: arr(e.unverifiedFromElsevier).map(str),
        sections: sections
      });
    });
    return out.sort(function (a, b) { return a.id === 'TEAS' ? -1 : b.id === 'TEAS' ? 1 : 0; });
  }

  /* ---------- question to section / subcategory mapping ---------- */
  /* What a title is about, in priority order: anatomy before science,
     vocabulary and grammar before English. */
  function topicOf(text) {
    var s = ' ' + slug(text).replace(/-/g, ' ') + ' ';
    if (/anatomy|physiology/.test(s)) return 'ap';
    if (/vocab/.test(s)) return 'vocab';
    if (/grammar/.test(s)) return 'grammar';
    if (/biolog/.test(s)) return 'biology';
    if (/chem/.test(s)) return 'chemistry';
    if (/physics|physical science/.test(s) && !/life/.test(s)) return 'physics';
    if (/reading/.test(s)) return 'reading';
    if (/math|algebra|arithmetic/.test(s)) return 'math';
    if (/reasoning/.test(s)) return 'reasoning';
    if (/english|language|writing|conventions/.test(s)) return 'english';
    if (/science/.test(s)) return 'science';
    return '';
  }
  /* Category to the section topic that holds it, per exam. TEAS folds
     the sciences into Science and vocabulary/grammar into English;
     HESI keeps its sciences, vocabulary and grammar separate. */
  var SECTION_TOPIC = {
    TEAS: { reading: 'reading', math: 'math', ap: 'science', biology: 'science',
            chemistry: 'science', reasoning: 'science', physics: 'science',
            english: 'english', vocab: 'english', grammar: 'english' },
    HESI: { reading: 'reading', math: 'math', ap: 'ap', biology: 'biology',
            chemistry: 'chemistry', physics: 'physics', vocab: 'vocab',
            grammar: 'grammar', english: 'grammar', reasoning: '' }
  };
  var SYNONYMS = {
    'key-ideas': 'key-ideas-and-details', 'main-idea': 'key-ideas-and-details',
    'craft-and-structure': 'craft-and-structure', 'craft-structure': 'craft-and-structure',
    'integration': 'integration-of-knowledge-and-ideas',
    'integration-of-knowledge': 'integration-of-knowledge-and-ideas',
    'numbers-algebra': 'numbers-and-algebra', 'number-and-algebra': 'numbers-and-algebra',
    'measurement-data': 'measurement-and-data',
    'anatomy-and-physiology': 'human-anatomy-and-physiology', 'ap': 'human-anatomy-and-physiology',
    'life-physical-sciences': 'life-and-physical-sciences',
    'conventions-of-standard-english': 'conventions-of-standard-english',
    'knowledge-language': 'knowledge-of-language',
    'vocabulary-acquisition': 'using-language-and-vocabulary-to-express-ideas-in-writing'
  };
  function namesOf(x) {
    return [x.id, x.title].concat(x.aliases || []).map(slug).filter(Boolean);
  }
  function matchByName(list, value) {
    var want = slug(value); if (!want) return null;
    var tries = [want, SYNONYMS[want]].filter(Boolean);
    var i, j;
    for (i = 0; i < list.length; i++)
      if (namesOf(list[i]).some(function (n) { return tries.indexOf(n) >= 0; })) return list[i];
    /* Loose containment, longest name first so "science" never beats
       "life and physical sciences" by accident of order. */
    var ranked = list.slice().sort(function (a, b) { return slug(b.title).length - slug(a.title).length; });
    for (i = 0; i < ranked.length; i++) {
      var names = namesOf(ranked[i]);
      for (j = 0; j < names.length; j++)
        if (names[j].length >= 4 && (want.indexOf(names[j]) >= 0 || names[j].indexOf(want) >= 0))
          return ranked[i];
    }
    return null;
  }
  function sectionFor(exam, q) {
    var lower = exam.id.toLowerCase();
    var explicit = pick(q, [lower + 'Section', lower + '_section', exam.id + 'Section']) ||
      (q.sections && (q.sections[exam.id] || q.sections[lower])) ||
      (q.examMap && q.examMap[exam.id] && (q.examMap[exam.id].sectionId || q.examMap[exam.id].section)) ||
      (arr(q.exam).length === 1 ? q.section : undefined);
    var hit = explicit && matchByName(exam.sections, explicit);
    if (hit) return hit;
    /* A subcategory that only one section owns also names the section. */
    var sub = subValue(q, exam);
    if (sub) {
      var owners = exam.sections.filter(function (s) { return matchByName(s.subcategories, sub); });
      if (owners.length === 1) return owners[0];
    }
    var topic = (SECTION_TOPIC[exam.id] || {})[q.category];
    if (!topic) return null;
    return exam.sections.filter(function (s) {
      return topicOf(s.title) === topic || topicOf(s.id) === topic;
    })[0] || null;
  }
  function subValue(q, exam) {
    var lower = exam.id.toLowerCase();
    return pick(q, [lower + 'Subcategory', lower + '_subcategory', exam.id + 'Subcategory']) ||
      (q.examMap && q.examMap[exam.id] && (q.examMap[exam.id].subcategoryId || q.examMap[exam.id].subcategory)) ||
      pick(q, ['subcategory', 'subCategory', 'sub', 'topic', 'area']);
  }
  /* Category words that point at an official subcategory when the
     question's own subcategory is a finer topic than the taxonomy. */
  var CATEGORY_SUB_WORDS = {
    ap: ['anatomy', 'physiology'], biology: ['biolog', 'life'],
    chemistry: ['chem', 'physical', 'life'], physics: ['physics', 'physical'],
    reasoning: ['reasoning', 'scientific'], vocab: ['vocab'],
    grammar: ['conventions', 'grammar'], english: ['language', 'conventions'],
    reading: [], math: []
  };
  function subcategoryFor(section, q, exam) {
    if (!section || !section.subcategories.length) return null;
    var hit = matchByName(section.subcategories, subValue(q, exam));
    if (hit) return hit;
    var words = CATEGORY_SUB_WORDS[q.category] || [];
    for (var i = 0; i < words.length; i++) {
      var found = section.subcategories.filter(function (s) {
        return slug(s.title).indexOf(words[i]) >= 0 || slug(s.id).indexOf(words[i]) >= 0;
      })[0];
      if (found) return found;
    }
    return null;
  }
  function examTags(q) {
    var raw = q.exam !== undefined ? q.exam : (q.exams !== undefined ? q.exams : q.examTags);
    var list = Array.isArray(raw) ? raw : (raw ? [raw] : []);
    var out = [];
    list.forEach(function (v) {
      if (/both|all|shared/i.test(str(v))) out = out.concat(['TEAS', 'HESI']);
      else { var c = examCode(v); if (c) out.push(c); }
    });
    if (!out.length) {
      if (q.teasSection) out.push('TEAS');
      if (q.hesiSection) out.push('HESI');
    }
    if (!out.length) out = ['TEAS', 'HESI'];
    return Array.from(new Set(out));
  }

  /* ---------- merge ---------- */
  var ref = root.TEAS_REFERENCE || {};
  var formulaData = root.QUIZ_FORMULAS || {};
  var formulas = dedupeById(arr(formulaData.formulas));
  var formulaByQuestion = formulaData.byQuestion || {};
  var solutionByQuestion = root.QUIZ_SOLUTIONS || {};
  var exams = canonExams(ref.exams || ref.taxonomy || ref.examTaxonomy);
  var parts = [root.TEAS_CONTENT_VERBAL, root.TEAS_CONTENT_MATH, root.TEAS_CONTENT_SCIENCE, root.TEAS_CONTENT_EXPANSION, root.TEAS_CONTENT_FREE_GUIDES]
    .filter(function (p) { return p && typeof p === 'object'; });

  var questions = dedupeById(parts.reduce(function (all, p) { return all.concat(arr(p.questions)); }, []))
    .map(function (q) {
      var out = Object.assign({}, q);
      out.category = str(q.category) || 'reading';
      out.exam = examTags(q);
      out.subcategory = str(pick(q, ['subcategory', 'subCategory', 'sub', 'topic']));
      out.visual = str(q.visual) || undefined;
      out.formulaId = str(formulaByQuestion[out.id]) || str(q.formulaId) || undefined;
      /* Worked solution, shown only after a final answer (solutions.js). */
      out.solution = solutionByQuestion[out.id] || undefined;
      out.examMap = {};
      exams.forEach(function (exam) {
        if (out.exam.indexOf(exam.id) < 0) return;
        var section = sectionFor(exam, q);
        if (!section) return;
        var sub = subcategoryFor(section, q, exam);
        out.examMap[exam.id] = { sectionId: section.id, section: section.title,
                                subcategoryId: sub ? sub.id : '', subcategory: sub ? sub.title : '',
                                studyTopic: str(q[exam.id.toLowerCase() + 'Topic']) || str(q.topic) || out.subcategory };
      });
      return out;
    });

  /* Study topics from our own bank, for sections whose publisher
     gives no official subcategories (HESI). Kept in a separate field
     so nothing can mistake them for an official blueprint. */
  exams.forEach(function (exam) {
    exam.sections.forEach(function (section) {
      var seen = {}; section.studyTopics = [];
      if (section.subcategories.length) return;
      questions.forEach(function (q) {
        var m = q.examMap[exam.id];
        if (!m || m.sectionId !== section.id || !m.studyTopic) return;
        var id = slug(m.studyTopic);
        if (!seen[id]) { seen[id] = 1; section.studyTopics.push({ id: id, title: m.studyTopic }); }
      });
    });
  });

  var flashcards = dedupeById(parts.reduce(function (all, p) { return all.concat(arr(p.flashcards)); }, []))
    .map(function (c) {
      var out = Object.assign({}, c);
      if (c.exam !== undefined || c.exams !== undefined) out.exam = examTags(c);
      out.subcategory = str(pick(c, ['subcategory', 'subCategory', 'sub', 'topic']));
      out.visual = str(c.visual) || undefined;
      return out;
    });

  /* One card per formula, appended after the original deck so every
     existing card keeps its id, place and marking. Exam tags are the
     union of the questions that actually use the formula. */
  formulas.forEach(function (f) {
    var exams = [];
    questions.forEach(function (q) {
      if (q.formulaId === f.id) q.exam.forEach(function (e) {
        if (exams.indexOf(e) < 0) exams.push(e);
      });
    });
    flashcards.push({ id: 'formula-card-' + f.id, category: 'formulas', level: 'basics',
      front: 'Formula to memorize: ' + f.name + '. What is it, and what do the parts mean?',
      back: f.formula + ' ' + f.vars, tag: f.group, subcategory: f.group, exam: exams });
  });

  var glossaryByTerm = {}, glossary = [];
  parts.reduce(function (all, p) { return all.concat(arr(p.glossary)); }, [])
    .concat(arr(ref.glossary))
    .forEach(function (g) {
      if (!g || !g.term || !g.def) return;
      var key = slug(g.term), seen = glossaryByTerm[key];
      if (seen) {
        seen.aliases = Array.from(new Set(seen.aliases.concat(arr(g.aliases).map(str))));
        return;
      }
      var entry = { id: str(g.id) || key, term: str(g.term), aliases: arr(g.aliases).map(str),
                    full: str(g.full), def: str(g.def), example: str(g.example) };
      glossaryByTerm[key] = entry; glossary.push(entry);
    });

  var reference = ref.reference || ref.sections || [];
  if (reference && !Array.isArray(reference) && typeof reference === 'object')
    reference = Object.keys(reference).map(function (k) {
      var v = reference[k];
      return (v && typeof v === 'object' && !Array.isArray(v))
        ? Object.assign({ id: k, title: k }, v) : { id: k, title: k, groups: [{ title: '', items: arr(v) }] };
    });

  root.QUIZ_DATA = {
    version: 1,
    categories: CATEGORIES,
    exams: exams,
    questions: questions,
    formulas: formulas,
    flashcards: flashcards,
    glossary: glossary,
    reference: arr(reference),
    comparison: ref.comparison || ref.examComparison || null,
    sources: arr(ref.sources)
  };
  /* Exposed for tests and for reusing the same clean mapping elsewhere. */
  root.TEAS_DATA_TOOLS = { canonExams: canonExams, slug: slug, examTags: examTags,
                           sectionFor: sectionFor, subcategoryFor: subcategoryFor };
})(typeof window !== 'undefined' ? window : globalThis);
